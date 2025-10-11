# FAQ Chatbot with Gemini Function Calling

A smart FAQ chatbot powered by Google's Gemini AI that uses function calling to intelligently retrieve relevant FAQ categories and provide contextual responses with full conversation history support.

## Features

- 🤖 **Intelligent Category Detection**: Gemini automatically identifies the relevant FAQ category based on user queries
- 💬 **Conversation History**: Maintains full chat context for natural follow-up questions
- 🔧 **Function Calling**: Uses Google's function calling API to fetch specific FAQ data only when needed
- 🌐 **Persian Language Support**: Optimized for Persian (Farsi) conversations
- 📚 **Dynamic Category Loading**: FAQ categories are loaded dynamically from JSON data
- 🔄 **Session Management**: Built-in chat session class for managing conversation state

## How It Works

1. User asks a question
2. Gemini analyzes the query and identifies the relevant FAQ category
3. The system retrieves FAQ data for that specific category from the database
4. Gemini generates a natural, contextual response based on the FAQ information
5. Conversation history is maintained for seamless follow-up questions

## Prerequisites

- Node.js (v18 or higher)
- Google Gemini API key

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Hamidspirit/node_gemini.git
cd node_gemini
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

4. Prepare your `faq.json` file with the following structure:
```json
{
  "categories": [
    {
      "category": "شروع کار با زیباکس",
      "faqs": [
        {
          "question": "چطور ثبت‌نام کنم؟",
          "answer": "برای ثبت‌نام..."
        }
      ]
    },
    {
      "category": "مدیریت حساب کاربری",
      "faqs": [...]
    }
  ]
}
```

## Usage

### Basic Usage

```javascript
import { ChatSession, handleUserQuery } from './index.js';

// Create a new chat session
const session = new ChatSession();

// Handle user queries
await handleUserQuery(session, "چطور می‌تونم با زیباکس شروع کنم؟");
await handleUserQuery(session, "بیشتر توضیح بده");
```

### Running the Example

```bash
node index.js
```

### API Reference

#### `ChatSession` Class

```javascript
const session = new ChatSession();

// Add messages to history
session.addUserMessage(text);
session.addModelMessage(text);
session.addFunctionCall(functionCall);
session.addFunctionResponse(functionName, responseData);

// Get history
session.getHistory();
session.getHistoryWithNewMessage(userMessage);

// Manage history
session.clearHistory();
session.displayHistory();
```

#### `handleUserQuery(chatSession, userQuery)`

Main function to process user queries with conversation history.

**Parameters:**
- `chatSession`: Instance of ChatSession
- `userQuery`: User's question (string)

**Returns:** Promise that resolves to the bot's response text

#### `getFaqByCategory(categoryName)`

Retrieves FAQ data for a specific category.

**Parameters:**
- `categoryName`: Name of the FAQ category (string)

**Returns:** Category object or null if not found

#### `getAllCategories()`

Returns array of all available FAQ category names.

## Production Implementation

### In-Memory Session Storage (Simple)

```javascript
const userSessions = new Map();

function getUserSession(userId) {
  if (!userSessions.has(userId)) {
    userSessions.set(userId, new ChatSession());
  }
  return userSessions.get(userId);
}

// Usage
const session = getUserSession(userId);
await handleUserQuery(session, userMessage);
```

### Database Persistence (Recommended)

```javascript
// Save session to database
async function saveSession(userId, session) {
  await db.collection('chat_sessions').updateOne(
    { userId },
    { $set: { history: session.getHistory(), updatedAt: new Date() } },
    { upsert: true }
  );
}

// Load session from database
async function loadSession(userId) {
  const data = await db.collection('chat_sessions').findOne({ userId });
  const session = new ChatSession();
  if (data && data.history) {
    session.history = data.history;
  }
  return session;
}
```

### Redis Session Storage (Web Apps)

```javascript
import Redis from 'ioredis';
const redis = new Redis();

async function saveSession(sessionId, session) {
  await redis.setex(
    `chat:${sessionId}`,
    3600, // 1 hour TTL
    JSON.stringify(session.getHistory())
  );
}

async function loadSession(sessionId) {
  const data = await redis.get(`chat:${sessionId}`);
  const session = new ChatSession();
  if (data) {
    session.history = JSON.parse(data);
  }
  return session;
}
```

## Configuration

### Customizing the Model

You can change the Gemini model in the code:

```javascript
const response = await ai.models.generateContent({
  model: 'gemini-2.5-flash', // or 'gemini-pro', 'gemini-1.5-flash', etc.
  // ...
});
```

### Adding More Function Declarations

You can extend the functionality by adding more function declarations:

```javascript
const additionalFunctionDeclaration = {
  name: "search_faq",
  description: "Search across all FAQs",
  parameters: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description: "Search query"
      }
    },
    required: ["query"]
  }
};
```

## FAQ Categories Example

The system supports any FAQ categories you define. Example categories:

- شروع کار با زیباکس (Getting Started)
- مدیریت حساب کاربری (Account Management)
- پیامک‌ها و اطلاع‌رسانی‌ها (SMS & Notifications)
- امنیت و حریم خصوصی (Security & Privacy)
- پرداخت و صورتحساب (Payment & Billing)
- ویژگی‌ها و عملکردها (Features & Functions)
- مشکلات فنی (Technical Issues)
- بازخورد و پیشنهادات (Feedback & Suggestions)
- سیاست‌ها و مقررات (Policies & Regulations)

## Dependencies

- `@google/genai`: Google Generative AI SDK
- `dotenv`: Environment variable management
- `fs`: File system operations (built-in)

## Limitations

- FAQ data must be in JSON format
- Requires active internet connection for Gemini API calls
- API rate limits apply based on your Gemini API tier

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this in your projects!

## Author

Hamid Reza - [@hamidspirit](https://twitter.com/hamidspirit)

## Acknowledgments

- Google Gemini AI for the powerful language model
- Function calling documentation: https://ai.google.dev/gemini-api/docs/function-calling

---

**Note**: Make sure to never commit your `.env` file or expose your Gemini API key publicly!