// Chat session class to manage conversation history and interactions
class ChatSession {
  constructor() {
    this.history = [];
  }

  // Add user message to history
  addUserMessage(text) {
    this.history.push({
      role: 'user',
      parts: [{ text }]
    });
  }

  // Add model message to history
  addModelMessage(text) {
    this.history.push({
      role: 'model',
      parts: [{ text }]
    });
  }

  // Add function call to history
  addFunctionCall(functionCall) {
    this.history.push({
      role: 'model',
      parts: [{
        functionCall: {
          name: functionCall.name,
          args: functionCall.args
        }
      }]
    });
  }

  // Add function response to history
  addFunctionResponse(functionName, responseData) {
    this.history.push({
      role: 'user',
      parts: [{
        functionResponse: {
          name: functionName,
          response: {
            content: responseData
          }
        }
      }]
    });
  }


  // Get the full chat history
  getHistory() {
    return this.history;
  }

 // Get history with new user message appended
  getHistoryWithNewMessage(userMessage) {
    return [
      ...this.history,
      {
        role: 'user',
        parts: [{ text: userMessage }]
      }
    ];
  }


    // Display history in readable format
  displayHistory() {
    console.log("\n📜 Conversation History:");
    console.log("========================");
    this.history.forEach((msg, idx) => {
      if (msg.role === 'user') {
        if (msg.parts[0].text) {
          console.log(`\n👤 User: ${msg.parts[0].text}`);
        } else if (msg.parts[0].functionResponse) {
          console.log(`\n🔧 Function Response: ${msg.parts[0].functionResponse.name}`);
        }
      } else if (msg.role === 'model') {
        if (msg.parts[0].text) {
          console.log(`🤖 Bot: ${msg.parts[0].text}`);
        } else if (msg.parts[0].functionCall) {
          console.log(`🔧 Function Call: ${msg.parts[0].functionCall.name}(${JSON.stringify(msg.parts[0].functionCall.args)})`);
        }
      }
    });
    console.log("========================\n");
  }

  // Clear the chat history
  clearHistory() {
    this.history = [];
  }
}

export default ChatSession;