import { GoogleGenAI, Type, FunctionCallingConfigMode, mcpToTool } from "@google/genai";
import { Client } from "@modelcontextprotocol/sdk/client";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import 'dotenv/config'


// Configure the client
const GEN_API = process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: GEN_API });

// Define the function declaration for model
const scheduleMeetingFunctionDeclaration = {
  name: 'schedule_meeting',
  description: 'Schedules a meeting with specified attendees at a given time and date.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      attendees: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'List of people attending the meeting'
      },
      date: {
        type: Type.STRING,
        description: 'Date of the meeting (e.g., "2025-07-16")',
      },
      time: {
        type: Type.STRING,
        description: 'Time of the meeting (e.g., "15:00")',
      },
      topic: {
        type: Type.STRING,
        description: 'The subject ot topic of the meeting'
      },
    },
    required: ['attendees', 'date', 'time', 'topic'],
  }
}

// Send request with function declaration
const response = await ai.models.generateContent({
  model: 'gemini-2.5-flash',
  contents: 'Schedule a meeting with Bob and Alice for 03/27/2025 at 10:00 AM about the Q3 planning.',
  config: {
    tools: [{
      functionDeclarations: [scheduleMeetingFunctionDeclaration]
    }]
  }
})

// check for function calls in response
if (response.functionCalls && response.functionCalls.length > 0) {
  const functionCall = response.functionCalls[0];// Assuming one function call
  console.log(`Function to call: ${functionCall}`);
  console.log(`Argument: ${JSON.stringify(functionCall.args)}`);
  // In a real app, you would call your actual function here:
  // const result = await scheduleMeeting(functionCall.args);
} else {
  console.log("No function call found in response");
  console.log(response.text);
}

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
