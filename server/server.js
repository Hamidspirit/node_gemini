import express from 'express'
import path from 'path';
import { fileURLToPath } from 'url';
import { handleUserQuery } from '../ai/ai.js';
import { getAllCategories } from '../utils.js';
import { printUserAndModelMessages } from '../test-utils.js';
import { connectToDatabase, closeDB } from './db.js';
import { FAQModel, DocumentModel, VideoModel, CategoryModel, ChatSessionModel } from './models.js';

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

    const response = await handleUserQuery(sessionId, message);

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

app.post('/api/clear', async (req, res) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({
        error: 'SessionId is required'
      });
    }

    await ChatSessionModel.clearHistory(sessionId);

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

app.get('/api/categories', async (req, res) => {
  try {
    const categories = await CategoryModel.getAll();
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

// Admin endpoints for managing content
app.post('/api/admin/faq', async (req, res) => {
  try {
    const faq = await FAQModel.create(req.body);
    res.json({ success: true, faq });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/document', async (req, res) => {
  try {
    const document = await DocumentModel.create(req.body);
    res.json({ success: true, document });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/video', async (req, res) => {
  try {
    const video = await VideoModel.create(req.body);
    res.json({ success: true, video });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/admin/faqs', async (req, res) => {
  try {
    const faqs = await FAQModel.getAll();
    res.json({ success: true, faqs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/admin/documents', async (req, res) => {
  try {
    const documents = await DocumentModel.getAll();
    res.json({ success: true, documents });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/admin/videos', async (req, res) => {
  try {
    const videos = await VideoModel.getAll();
    res.json({ success: true, videos });
  } catch (error) {
    res.status(500).json({ error: error.message });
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