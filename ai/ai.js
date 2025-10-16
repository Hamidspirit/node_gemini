import { GoogleGenAI, Type, FunctionCallingConfigMode, mcpToTool } from "@google/genai";
import 'dotenv/config'
import { getAllCategories, getFaqByCategory, faq_categories } from "../utils.js";
import  ChatSession  from "../chatSession.js"
import { printContentsForHandleQuery, printSessionHistory } from "../test-utils.js";
import { FAQModel, DocumentModel, VideoModel, CategoryModel, ChatSessionModel } from './models.js';

// Configure the client
const GEN_API = process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: GEN_API });
const systemPrompt = process.env.SYSTEM_PROMPT || "You are a helpful assistant.";

// In-memory session storage (use Redis/Database in production)
const sessions = new Map();

// Function declarations for Gemini
const functionDeclarations = [
  {
    name: "get_faq_by_category",
    description: "Retrieves FAQ information for a specific category.",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search query for finding relevant documents"
        }
      },
      required: ["query"]
    }
  },
  {
    name: "search_videos",
    description: "Search for training videos based on user query or topic.",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search query for finding relevant videos"
        }
      },
      required: ["query"]
    }
  },
  {
    name: "get_all_categories",
    description: "Get list of all available categories for FAQs, documents, and videos.",
    parameters: {
      type: "object",
      properties: {}
    }
  }
];

// Get or create session
function getSession(sessionId) {
  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, new ChatSession());
  }
  return sessions.get(sessionId);
}

// Helper function to handle user queries with database
async function handleUserQuery(sessionId, userQuery) {
  try {
    // Get or create session from database
    let session = await ChatSessionModel.get(sessionId);
    if (!session) {
      session = await ChatSessionModel.createOrGet(sessionId);
    }

    const history = session.history || [];
    const contents = [
      ...history,
      {
        role: 'user',
        parts: [{ text: userQuery }]
      }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${systemPrompt} \n ${contents}`,
      config: {
        tools: [{
          functionDeclarations: functionDeclarations
        }]
      }
    });

    // Add user message to history
    history.push({
      role: 'user',
      parts: [{ text: userQuery }]
    });

    // Handle function calls
    if (response.functionCalls && response.functionCalls.length > 0) {
      const functionCall = response.functionCalls[0];
      let functionResult;

      // Add function call to history
      history.push({
        role: 'model',
        parts: [{
          functionCall: {
            name: functionCall.name,
            args: functionCall.args
          }
        }]
      });

      // Execute the appropriate function
      switch (functionCall.name) {
        case 'get_faq_by_category':
          functionResult = await FAQModel.getByCategory(functionCall.args.category);
          break;

        case 'search_documents':
          functionResult = await DocumentModel.search(functionCall.args.query);
          break;

        case 'search_videos':
          functionResult = await VideoModel.search(functionCall.args.query);
          break;

        case 'get_all_categories':
          functionResult = await CategoryModel.getAll();
          break;

        default:
          functionResult = { error: 'Unknown function' };
      }

      // Add function response to history
      history.push({
        role: 'user',
        parts: [{
          functionResponse: {
            name: functionCall.name,
            response: {
              content: functionResult
            }
          }
        }]
      });

      // Get final response from Gemini
      const finalResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: history
      });

      // Add model response to history
      history.push({
        role: 'model',
        parts: [{ text: finalResponse.text }]
      });

      // Save history to database
      await ChatSessionModel.updateHistory(sessionId, history);

      return finalResponse.text;

    } else {
      // No function call - direct response
      history.push({
        role: 'model',
        parts: [{ text: response.text }]
      });

      // Save history to database
      await ChatSessionModel.updateHistory(sessionId, history);

      return response.text;
    }

  } catch (error) {
    console.error('Error in handleUserQuery:', error);
    throw error;
  }
}

// // Example usage with conversation history
// (async () => {
//   // Create a new chat session
//   const session = new ChatSession();
  
//   console.log("🚀 Starting conversation with chat history...\n");
  
//   // First query
//   await handleUserQuery(session, "چطور می‌تونم با زیباکس شروع کنم؟");
  
//   // Follow-up query (should have context from previous message)
//   await handleUserQuery(session, "بیشتر توضیح بده");
  
//   // Another follow-up
//   await handleUserQuery(session, "رمز عبور من چطور باید باشه؟");
  
//   // Display complete history
//   session.displayHistory();
  
//   // To start a new conversation:
//   // session.clearHistory();
// })();

// Export functions for use in other modules
export { 
  handleUserQuery, 
  getFaqByCategory, 
  getAllCategories,
  getFaqCategoryFunctionDeclaration,
  getSession,
};

// NOTE: This is a way that we can integrate gemini with MCP

// // Create server parameters for stdio connection
// const serverParams = new StdioClientTransport({
//   command: "npx", // Executable
//   args: ["-y", "@philschmid/weather-mcp"] // MCP Server
// });
//
// const client = new Client(
//   {
//     name: "example-client",
//     version: "1.0.0"
//   }
// );
//
//
// // Initialize the connection between client and server
// await client.connect(serverParams);
//
// // Send request to the model with MCP tools
// const response = await ai.models.generateContent({
//   model: "gemini-2.5-flash",
//   contents: `What is the weather in London in ${new Date().toLocaleDateString(), console.log(new Date().toLocaleDateString())}?`,
//   config: {
//     tools: [mcpToTool(client)],  // uses the session, will automatically call the tool
//     // Uncomment if you **don't** want the sdk to automatically call the tool
//     // automaticFunctionCalling: {
//     //   disable: true,
//     // },
//   },
// });
// console.log(response.text)
//
// // Close the connection
// await client.close();