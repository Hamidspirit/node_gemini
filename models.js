import fs from 'fs';
import { collections } from './db';
import { auth } from '@modelcontextprotocol/sdk/client/auth.js';
import { platform } from 'os';


// FAQ MODEL

export const FAQModel = {
  // Create a new FAQ
  async create(faqData) {
    const faq = {
      question: faqData.question,
      answer: faqData.answer,
      category: faqData.category,
      keywords: faqData.keywords || [],
      metadata: {
        language: faqData.language || 'fa',
        priority: faqData.priority || 0,
        views: 0
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const result = await collections.faqs().insertOne(faq);
    return { ...faq, _id: result.insertedId  };
  },

  // Retrieve FAQ by category
  // NOTE: this function might be temporary
  async getFaqByCategory(category) {
    return await collections.faqs().find({ category }).toArray();
  },

  // Search FAQs by keywords
  // NOTE: this function might be temporary
  async searchFaqsByKeywords(keywords) {
    return await collections.faqs().find({ keywords: { $in: keywords } }).toArray();
  },

  // Get all FAQs
  async getAllFaqs() {
    return await collections.faqs().find({}).sort({ category:1, 'metadata.priority': -1}).toArray();
  },

  // Update FAQ by ID
  async updateFaq(id, updateData) {
    return await collections.faqs().updateOne(
      { _id: id },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
  },
  
  // Delete FAQ by ID
  async deleteFaq(id) {
    return await collections.faqs().deleteOne({ _id: id });
  },

  // Increment view count
  async incrementViewCount(id) {
    return await collections.faqs().updateOne(
      { _id: id },
      { $inc: { 'metadata.views': 1 } }
    );
  }
}

// Document MODEL

export const DocumentModel = {
  // Create a new Document
  async create(docData) {
    const document = {
      title: docData.title,
      content: docData.content,
      category: docData.category,
      fileUrl: docData.fileUrl || null,
      fileType: docData.fileType || 'text', // e.g., 'pdf', 'docx', 'text'
      tags: docData.tags || [],
      summary: docData.summary || '',
      metadata: {
        language: docData.language || 'fa',
        author: docData.author || 'admin',
        version: docData.version || '1.0',
        views: 0
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const result = await collections.documents().insertOne(document);
    return { ...document, _id: result.insertedId  };
  },

  // Retrieve Document by category
  async getDocumentsByCategory(category) {
    return await collections.documents().find({ category }).sort({ updatedAt: -1 }).toArray();
  },

  // Full-Text Search in Documents
  async searchDocument(query) {
    return await collections.documents()
      .find({
        $text: { $search: query }
      })
      .project({
        score: { $meta: 'textScore' }
      })
      .sort({ score: { $meta: 'textScore' } })
      .limit(10)
      .toArray();
  },

  // Get all Documents
  async getAllDocuments() {
    return await collections.documents().find({}).sort({ category:1, 'metadata.views': -1}).toArray();
  },

  // Get Document by ID
  async getDocumentById(id) {
    return await collections.documents().findOne({ _id: id });
  },

  // Updatae Document by ID
  async updateDocument(id, updateData) {
    return await collections.documents().updateOne(
      { _id: id },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
  },

  // Delete Document by ID
  async deleteDocument(id) {
    return await collections.documents().deleteOne({ _id: id });
  }
}

// Video MODEL

export const VideoModel = {
  // Create a new Video
  async create(videoData) {
    const video = {
      title: videoData.title,
      description: videoData.description || '',
      url: videoData.url,
      thumbnailUrl: videoData.thumbnailUrl || '',
      category: videoData.category,
      tags: videoData.tags || [],
      duration: videoData.duration || 0, // in seconds
      platform: videoData.platform || 'aparat', // e.g., 'YouTube', 'Vimeo'
      metadata: {
        language: videoData.language || 'fa',
        instructor: videoData.instructor || 'admin',
        views: 0
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const result = await collections.videos().insertOne(video);
    return { ...video, _id: result.insertedId  };
  },

  // Retrieve Videos by category
  async getVideosByCategory(category) {
    return await collections.videos().find({ category }).sort({ updatedAt: -1 }).toArray();
  },

  // search Videos 
    async searchVideos(query) {
    return await collections.documents()
      .find({
        $text: { $search: query }
      })
      .project({
        score: { $meta: 'textScore' }
      })
      .sort({ score: { $meta: 'textScore' } })
      .limit(10)
      .toArray();
  },

  // Get videos by ID
  async getVideoById(id) {
    return await collections.videos().findOne({ _id: id });
  },

  // Get all Videos
  async getAllVideos() {
    return await collections.videos().find({}).sort({ category:1, 'metadata.views': -1}).toArray();
  },

  // Update Video by ID
  async updateVideo(id, updateData) {
    return await collections.videos().updateOne(
      { _id: id },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
  },

  // Delete Video by ID
  async deleteVideo(id) {
    return await collections.videos().deleteOne({ _id: id });
  },
  
  // Increment view count
  async incrementViewCount(id) {
    return await collections.videos().updateOne(
      { _id: id },
      { $inc: { 'metadata.views': 1 } }
    );
  },

}

// Category MODEL

export const CategoryModel = {
  // Create a new Category
  async create(categoryData) {
    const category = {
      name: categoryData.name,
      nameEn: categoryData.nameEn || '',
      description: categoryData.description || '',
      icon: categoryData.icon || '',
      type: categoryData.type || 'general', // e.g., 'general', 'technical', 'video', 'document', 'all'
      order: categoryData.order || 0,
      metadata: {
        language: categoryData.language || 'fa',
        itemCount: 0,
        createdBy: categoryData.createdBy || 'admin',
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const result = await collections.categories().insertOne(category);
    return { ...category, _id: result.insertedId  };
  },

  // Get all Categories by type
  async getCategoriesByType(type) {
    return await collections.categories().find({ type }).sort({ order: 1 }).toArray();
  },

  // Get all Categories
  async getAllCategories() {
    return await collections.categories().find({}).sort({ order: 1 }).toArray();
  },

  // Update Category by ID
  async updateCategory(id, updateData) {
    return await collections.categories().updateOne(
      { _id: id },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
  },
  
  // Delete Category by ID
  async deleteCategory(id) {
    return await collections.categories().deleteOne({ _id: id });
  },
  
  // Increment item count
  async incrementItemCount(id, incrementBy = 1) {
    return await collections.categories().updateOne(
      { _id: id },
      { $inc: { 'metadata.itemCount': incrementBy } }
    );
  }
}

// Chat session model
export const ChatSessionModel = {
  // Create or get session
  async createOrGet(sessionId) {
    const existing = await collections.chatSessions().findOne({ sessionId });
    
    if (existing) {
      return existing;
    }
    
    const session = {
      sessionId,
      history: [],
      metadata: {
        userAgent: '',
        ipAddress: '',
        startedAt: new Date()
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    await collections.chatSessions().insertOne(session);
    return session;
  },

  // Get session
  async getSessionById(sessionId) {
    return await collections.chatSessions().findOne({ sessionId });
  },

  // Update session history
  async updateSessionHistory(sessionId, history) {
    return await collections.chatSessions().updateOne(
      { sessionId },
      { 
        $set: { 
          history, 
          updatedAt: new Date() 
        } 
      }
    );
  },

  // Clear session history
  async clearSessionHistory(sessionId) {
    return await collections.chatSessions().updateOne(
      { sessionId },
      { 
        $set: { 
          history: [], 
          updatedAt: new Date() 
        } 
      }
    );
  },

  // Delete session
  async deleteSession(sessionId) {
    return await collections.chatSessions().deleteOne({ sessionId });
  }
}

// Load FAQ data
let faq_data;
try {
  faq_data = JSON.parse(fs.readFileSync('faq.json', 'utf8'));
} catch (error) {
  console.error('Error loading FAQ data:', error);
  process.exit(1);
}

export { faq_data as data };
