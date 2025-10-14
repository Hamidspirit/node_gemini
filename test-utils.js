const printContentsForHandleQuery = (contents) => {
    console.log("Contents sent to model:", contents);

    for(let i=0; i<contents.length; i++){
      console.log("Messages inside Content",contents[i].parts);
    }
};

const printUserAndModelMessages = (msg, res) => {
    console.log("User Message:", msg);
    console.log("Model Response:", res);
}

const printSessionHistory = (history) => {
    console.log("\n📜 Conversation History:");
    console.log("========================");
    history.forEach((msg, idx) => {
      if (msg.role === 'user') {
        if (msg.parts[0].text) {
          console.log(`User: ${msg.parts[0].text}`);
        } else if (msg.parts[0].functionResponse) {
          console.log(`Function Response (${msg.parts[0].functionResponse.name}): ${JSON.stringify(msg.parts[0].functionResponse.response.content)}`);
        }
      } else if (msg.role === 'model') {
        if (msg.parts[0].text) {
          console.log(`Model: ${msg.parts[0].text}`);
        } else if (msg.parts[0].functionCall) {
          console.log(`Function Call (${msg.parts[0].functionCall.name}): ${JSON.stringify(msg.parts[0].functionCall.args)}`);
        }
      }
    });
    console.log("========================\n");
};

export { printContentsForHandleQuery, printSessionHistory, printUserAndModelMessages };