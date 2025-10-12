import { GoogleGenAI, Type, FunctionCallingConfigMode, mcpToTool } from "@google/genai";
import 'dotenv/config'
import { getAllCategories, getFaqByCategory, faq_categories } from "./utils.js";
import  ChatSession  from "./chatSession.js"

// Configure the client
const GEN_API = process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: GEN_API });

// In-memory session storage (use Redis/Database in production)
const sessions = new Map();

// Define the function declaration for Gemini
const getFaqCategoryFunctionDeclaration = {
  name: "get_faq_category",
  description: "Retrieves FAQ information for a specific category. Use this when the user asks a question that relates to one of the available FAQ categories. The function will return all FAQs within that category.",
  parameters: {
    type: "object",
    properties: {
      category: {
        type: "string",
        description: "The FAQ category name to retrieve information from",
        enum: getAllCategories() // Dynamically populated from your data
      }
    },
    required: ["category"]
  }
};

// Get or create session
function getSession(sessionId) {
  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, new ChatSession());
  }
  return sessions.get(sessionId);
}

// Main chat handler
async function handleUserQuery(chatSession, userQuery) {
  try {
    const contents = chatSession.getHistoryWithNewMessage(userQuery);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        tools: [{
          functionDeclarations: [getFaqCategoryFunctionDeclaration]
        }]
      }
    });

    chatSession.addUserMessage(userQuery);

    if (response.functionCalls && response.functionCalls.length > 0) {
      const functionCall = response.functionCalls[0];
      chatSession.addFunctionCall(functionCall);
      
      const categoryData = getFaqByCategory(functionCall.args.category);
      
      if (categoryData) {
        chatSession.addFunctionResponse(functionCall.name, categoryData);
        
        const finalResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: chatSession.getHistory()
        });
        
        chatSession.addModelMessage(finalResponse.text);
        return finalResponse.text;
      } else {
        const errorMessage = "متأسفانه اطلاعاتی در این مورد پیدا نکردم.";
        chatSession.addModelMessage(errorMessage);
        return errorMessage;
      }
    } else {
      chatSession.addModelMessage(response.text);
      return response.text;
    }
  } catch (error) {
    console.error('Error in handleUserQuery:', error);
    throw error;
  }
}

// // Main function to handle user queries with history
// async function handleUserQuery(chatSession, userQuery) {
//   console.log(`\n📝 User Query: ${userQuery}\n`);
  
//   // Get history with new user message
//   const contents = chatSession.getHistoryWithNewMessage(userQuery);
  
//   // First request: Ask Gemini to identify the category
//   const response = await ai.models.generateContent({
//     model: 'gemini-2.5-flash',
//     contents: contents,
//     config: {
//       tools: [{
//         functionDeclarations: [getFaqCategoryFunctionDeclaration]
//       }]
//     }
//   });

//   // Add user message to history
//   chatSession.addUserMessage(userQuery);

//   // Check for function calls in response
//   if (response.functionCalls && response.functionCalls.length > 0) {
//     const functionCall = response.functionCalls[0];
//     console.log(`🔧 Function called: ${functionCall.name}`);
//     console.log(`📊 Arguments: ${JSON.stringify(functionCall.args, null, 2)}\n`);
    
//     // Add function call to history
//     chatSession.addFunctionCall(functionCall);
    
//     // Execute the function to get FAQ data
//     const categoryData = getFaqByCategory(functionCall.args.category);
    
//     if (categoryData) {
//       console.log(`✅ Found category: ${categoryData.category}`);
//       console.log(`📚 Number of FAQs: ${categoryData.faqs.length}\n`);
      
//       // Add function response to history
//       chatSession.addFunctionResponse(functionCall.name, categoryData);
      
//       // Second request: Ask Gemini to generate response based on FAQ data
//       const finalResponse = await ai.models.generateContent({
//         model: 'gemini-2.5-flash',
//         contents: chatSession.getHistory()
//       });
      
//       console.log("🤖 AI Response:");
//       console.log(finalResponse.text);
      
//       // Add model's final response to history
//       chatSession.addModelMessage(finalResponse.text);
      
//       return finalResponse.text;
      
//     } else {
//       console.log("❌ Category not found in database");
//       const errorMessage = "متأسفانه اطلاعاتی در این مورد پیدا نکردم.";
//       chatSession.addModelMessage(errorMessage);
//       return errorMessage;
//     }
    
//   } else {
//     // No function call - Gemini responded directly
//     console.log("ℹ️ No function call needed");
//     console.log("🤖 Direct Response:");
//     console.log(response.text);
    
//     // Add model's response to history
//     chatSession.addModelMessage(response.text);
    
//     return response.text;
//   }
// }

// Example usage with conversation history
(async () => {
  // Create a new chat session
  const session = new ChatSession();
  
  console.log("🚀 Starting conversation with chat history...\n");
  
  // First query
  await handleUserQuery(session, "چطور می‌تونم با زیباکس شروع کنم؟");
  
  // Follow-up query (should have context from previous message)
  await handleUserQuery(session, "بیشتر توضیح بده");
  
  // Another follow-up
  await handleUserQuery(session, "رمز عبور من چطور باید باشه؟");
  
  // Display complete history
  session.displayHistory();
  
  // To start a new conversation:
  // session.clearHistory();
})();

// Export functions for use in other modules
export { 
  handleUserQuery, 
  getFaqByCategory, 
  getAllCategories,
  getFaqCategoryFunctionDeclaration,
  getSession,
};


// // check for function calls in response
// if (response.functionCalls && response.functionCalls.length > 0) {
//   const functionCall = response.functionCalls[0];// Assuming one function call
//   console.log(`Function to call: ${functionCall}`);
//   console.log(`Argument: ${JSON.stringify(functionCall.args)}`);
//   // In a real app, you would call your actual function here:
//   // const result = await scheduleMeeting(functionCall.args);
// } else {
//   console.log("No function call found in response");
//   console.log(response.text);
// }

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