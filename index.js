import { GoogleGenAI, Type, FunctionCallingConfigMode, mcpToTool } from "@google/genai";
import { Client } from "@modelcontextprotocol/sdk/client";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import 'dotenv/config'
import { getAllCategories, getFaqByCategory, faq_categories } from "./utils.js";

// Configure the client
const GEN_API = process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: GEN_API });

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

// Main function to handle user queries
async function handleUserQuery(userQuery) {
  console.log(`\n📝 User Query: ${userQuery}\n`);
  
  // First request: Ask Gemini to identify the category
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash-exp',
    contents: userQuery,
    config: {
      tools: [{
        functionDeclarations: [getFaqCategoryFunctionDeclaration]
      }]
    }
  });

    // Check for function calls in response
  if (response.functionCalls && response.functionCalls.length > 0) {
    const functionCall = response.functionCalls[0];
    console.log(`🔧 Function called: ${functionCall.name}`);
    console.log(`📊 Arguments: ${JSON.stringify(functionCall.args, null, 2)}\n`);
    
    // Execute the function to get FAQ data
    const categoryData = getFaqByCategory(functionCall.args.category);
    
    if (categoryData) {
      console.log(`✅ Found category: ${categoryData.category}`);
      console.log(`📚 Number of FAQs: ${categoryData.faqs.length}\n`);
      
      // Second request: Ask Gemini to generate response based on FAQ data
      const finalResponse = await ai.models.generateContent({
        model: 'gemini-2.0-flash-exp',
        contents: [
          {
            role: 'user',
            parts: [{ text: userQuery }]
          },
          {
            role: 'model',
            parts: [{
              functionCall: {
                name: functionCall.name,
                args: functionCall.args
              }
            }]
          },
          {
            role: 'user',
            parts: [{
              functionResponse: {
                name: functionCall.name,
                response: {
                  content: categoryData
                }
              }
            }]
          }
        ]
      });
      
      console.log("🤖 AI Response:");
      console.log(finalResponse.text);
      return finalResponse.text;
      
    } else {
      console.log("❌ Category not found in database");
      return null;
    }
    
  } else {
    // No function call - Gemini responded directly
    console.log("ℹ️ No function call needed");
    console.log("🤖 Direct Response:");
    console.log(response.text);
    return response.text;
  }
}

// Example usage
(async () => {
  // Test with different user queries
  await handleUserQuery("چطور می‌تونم با زیباکس شروع کنم؟");
  
  // Uncomment to test other queries:
  // await handleUserQuery("رمز عبورم رو فراموش کردم");
  // await handleUserQuery("چطور پیامک ارسال کنم؟");
  // await handleUserQuery("آیا اطلاعات من امن است؟");
})();

// Export functions for use in other modules
export { 
  handleUserQuery, 
  getFaqByCategory, 
  getAllCategories,
  getFaqCategoryFunctionDeclaration 
};

// // Define the function declaration for model
// const scheduleMeetingFunctionDeclaration = {
//   name: 'schedule_meeting',
//   description: 'Schedules a meeting with specified attendees at a given time and date.',
//   parameters: {
//     type: Type.OBJECT,
//     properties: {
//       attendees: {
//         type: Type.ARRAY,
//         items: { type: Type.STRING },
//         description: 'List of people attending the meeting'
//       },
//       date: {
//         type: Type.STRING,
//         description: 'Date of the meeting (e.g., "2025-07-16")',
//       },
//       time: {
//         type: Type.STRING,
//         description: 'Time of the meeting (e.g., "15:00")',
//       },
//       topic: {
//         type: Type.STRING,
//         description: 'The subject ot topic of the meeting'
//       },
//     },
//     required: ['attendees', 'date', 'time', 'topic'],
//   }
// }

// // Send request with function declaration
// const response = await ai.models.generateContent({
//   model: 'gemini-2.5-flash',
//   contents: 'Schedule a meeting with Bob and Alice for 03/27/2025 at 10:00 AM about the Q3 planning.',
//   config: {
//     tools: [{
//       functionDeclarations: [scheduleMeetingFunctionDeclaration]
//     }]
//   }
// })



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
