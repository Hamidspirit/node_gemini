import app from "./server/server.js"
import { connectToDatabase, closeDB } from './database/db.js';

// import { getAllCategories } from "./utils.js" 
import dotenv from 'dotenv'
dotenv.config()

const PORT = process.env.PORT || 3000

// Start server function
async function startServer() {
  try {
    // IMPORTANT: Connect to database FIRST
    await connectToDatabase();
    console.log('✅ Database connected');

    // THEN start the Express server
    app.listen(PORT, () => {
      console.log(`✅ Server is running on http://localhost:${PORT}`);
      console.log(`🤖 Ready to chat!`);
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      console.log('\n🛑 Shutting down gracefully...');
      await closeDB();
      process.exit(0);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Call the async function
startServer();