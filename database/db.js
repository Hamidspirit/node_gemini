import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/';
const dbName = process.env.DB_NAME || 'zibox_bot_db';

if (!uri) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

if (!dbName) {
  throw new Error("Please define the DB_NAME environment variable inside .env.local");
}


let cachedClient = null;
let cachedDb = null;

export async function connectToDatabase() {
    try {
        if (cachedClient && cachedDb) {
            return { client: cachedClient, db: cachedDb };
        }

        const client = new MongoClient(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        await client.connect();
        const db = client.db(dbName);

        // Create indexes for better performance
        console.log('✅ Connected to MongoDB');
        // Create indexes for better performance
        await createIndexes();

        cachedClient = client;
        cachedDb = db;

        return { client, db };
    } catch (error){
        console.error("❌ Mongo DB connection error:", error);
        process.exit(1);
    }
}

// Indexing for better performance
async function createIndexes() {
    try {
        // FAQ collection indexes
        await cachedDb.collection('faqs').createIndex({ category: 1 });
        await cachedDb.collection('faqs').createIndex({ keywords: 1 });
        await cachedDb.collection('faqs').createIndex({ 'metadata.language': 1 });
        
        // Documents collection indexes
        await cachedDb.collection('documents').createIndex({ title: 'text', content: 'text' });
        await cachedDb.collection('documents').createIndex({ category: 1 });
        await cachedDb.collection('documents').createIndex({ tags: 1 });
        
        // Videos collection indexes
        await cachedDb.collection('videos').createIndex({ title: 'text', description: 'text' });
        await cachedDb.collection('videos').createIndex({ category: 1 });
        await cachedDb.collection('videos').createIndex({ tags: 1 });
        
        // Chat sessions indexes
        await cachedDb.collection('chat_sessions').createIndex({ sessionId: 1 });
        await cachedDb.collection('chat_sessions').createIndex({ createdAt: 1 }, { expireAfterSeconds: 86400 }); // Auto-delete after 24h
        
        console.log('✅ Database indexes created');

    } catch (error) {
        console.error("Error creating indexes:", error)
    }
}

// Return DataBase instance
export function getDB(){
    if (!cachedDb) {
        throw new Error("Database not initialiazed. Call connectionToDatabase() first");
    }
    return cachedDb;
}

// Close Database connection
export async function closeDB() {
    if (cachedClient) {
        await cachedClient.close();
        console.log('MongoDB connection closed')
    }
}

export const collections = {
    faqs: () => getDB().collection('faqs'),
    documents: () => getDB().collection('documents'),
    videos: () => getDB().collection('videos'),
    categories: () => getDB().collection('categoreies'),
    chatSessions: () => getDB().collection('chat_sessins')
}