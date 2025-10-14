import express from 'express'
import path from 'path';
import { fileURLToPath } from 'url';
import { getSession, handleUserQuery } from '../ai/ai.js';
import { getAllCategories } from '../utils.js';
import { printUserAndModelMessages } from '../test-utils.js';

const app = express()


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || !sessionId) {
      return res.status(400).json({ 
        error: 'Message and sessionId are required' 
      });
    }

    const session = getSession(sessionId);
    const response = await handleUserQuery(session, message);

    // NOTE: For debugging purposes only
    // printUserAndModelMessages(message, response);

    res.json({ 
      response,
      success: true 
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'خطایی در پردازش پیام رخ داد. لطفاً دوباره تلاش کنید.',
      success: false 
    });
  }
});

app.post('/api/clear', (req, res) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({ 
        error: 'SessionId is required' 
      });
    }

    const session = getSession(sessionId);
    session.clearHistory();

    res.json({ 
      success: true,
      message: 'Chat history cleared' 
    });
  } catch (error) {
    console.error('Clear error:', error);
    res.status(500).json({ 
      error: 'Error clearing chat',
      success: false 
    });
  }
});

app.get('/api/categories', (req, res) => {
  try {
    const categories = getAllCategories();
    res.json({ 
      categories,
      success: true 
    });
  } catch (error) {
    console.error('Categories error:', error);
    res.status(500).json({ 
      error: 'Error fetching categories',
      success: false 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    success: false 
  });
});

export default app;