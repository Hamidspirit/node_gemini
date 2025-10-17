import { connectToDatabase, closeDB } from './db.js';
import { FAQModel, DocumentModel, VideoModel, CategoryModel } from './models.js';

async function seedDatabase() {
  console.log('🌱 Starting database seeding...\n');
  
  try {
    await connectToDatabase();
    
    // 1. Create Categories
    console.log('📁 Creating categories...');
    
    const categories = [
      { name: 'شروع کار با زیباکس', nameEn: 'Getting Started', icon: '🚀', type: 'all', order: 1 },
      { name: 'مدیریت حساب کاربری', nameEn: 'Account Management', icon: '👤', type: 'all', order: 2 },
      { name: 'پیامک‌ها و اطلاع‌رسانی‌ها', nameEn: 'SMS & Notifications', icon: '📱', type: 'all', order: 3 },
      { name: 'امنیت و حریم خصوصی', nameEn: 'Security & Privacy', icon: '🔒', type: 'all', order: 4 },
      { name: 'پرداخت و صورتحساب', nameEn: 'Payment & Billing', icon: '💳', type: 'all', order: 5 },
      { name: 'ویژگی‌ها و عملکردها', nameEn: 'Features', icon: '⚙️', type: 'all', order: 6 },
      { name: 'مشکلات فنی', nameEn: 'Technical Issues', icon: '🔧', type: 'all', order: 7 },
      { name: 'آموزش‌های تصویری', nameEn: 'Video Tutorials', icon: '🎥', type: 'video', order: 8 },
      { name: 'مستندات فنی', nameEn: 'Technical Docs', icon: '📚', type: 'document', order: 9 }
    ];
    
    for (const cat of categories) {
      await CategoryModel.create(cat);
      console.log(`  ✅ Created category: ${cat.name}`);
    }
    
    // 2. Seed FAQs
    console.log('\n❓ Creating FAQs...');
    
    const faqs = [
      {
        category: 'شروع کار با زیباکس',
        question: 'چطور ثبت‌نام کنم؟',
        answer: 'برای ثبت‌نام، به صفحه اصلی وب‌سایت رفته و روی دکمه "ثبت‌نام" کلیک کنید. سپس اطلاعات خواسته شده مانند ایمیل و رمز عبور را وارد کنید.',
        keywords: ['ثبت‌نام', 'اکانت', 'حساب کاربری', 'عضویت'],
        language: 'fa',
        priority: 10
      },
      {
        category: 'شروع کار با زیباکس',
        question: 'اولین قدم بعد از ثبت‌نام چیست؟',
        answer: 'بعد از ثبت‌نام، ایمیل تأیید به شما ارسال می‌شود. لینک تأیید را کلیک کنید و سپس وارد حساب کاربری خود شوید.',
        keywords: ['تأیید', 'ایمیل', 'فعال‌سازی'],
        language: 'fa',
        priority: 9
      },
      {
        category: 'مدیریت حساب کاربری',
        question: 'چطور رمز عبورم را تغییر دهم؟',
        answer: 'برای تغییر رمز عبور، به بخش تنظیمات حساب کاربری بروید و گزینه "تغییر رمز عبور" را انتخاب کنید. رمز عبور فعلی و رمز عبور جدید را وارد کنید.',
        keywords: ['رمز عبور', 'تغییر', 'پسورد', 'امنیت'],
        language: 'fa',
        priority: 10
      },
      {
        category: 'مدیریت حساب کاربری',
        question: 'رمز عبورم را فراموش کردم چکار کنم؟',
        answer: 'روی گزینه "فراموشی رمز عبور" در صفحه ورود کلیک کنید. ایمیل خود را وارد کنید و لینک بازیابی به ایمیل شما ارسال خواهد شد.',
        keywords: ['فراموشی', 'بازیابی', 'reset', 'رمز عبور'],
        language: 'fa',
        priority: 10
      },
      {
        category: 'پیامک‌ها و اطلاع‌رسانی‌ها',
        question: 'چطور پیامک ارسال کنم؟',
        answer: 'از منوی اصلی، بخش "ارسال پیامک" را انتخاب کنید. شماره‌های مقصد و متن پیام را وارد کنید و روی دکمه "ارسال" کلیک کنید.',
        keywords: ['ارسال', 'پیامک', 'SMS', 'message'],
        language: 'fa',
        priority: 10
      },
      {
        category: 'پیامک‌ها و اطلاع‌رسانی‌ها',
        question: 'آیا می‌توانم پیامک انبوه ارسال کنم؟',
        answer: 'بله، می‌توانید از طریق بارگذاری فایل اکسل یا وارد کردن دستی چندین شماره، پیامک انبوه ارسال کنید. همچنین می‌توانید از گروه‌های مخاطبین استفاده کنید.',
        keywords: ['انبوه', 'bulk', 'گروهی', 'multiple'],
        language: 'fa',
        priority: 8
      },
      {
        category: 'امنیت و حریم خصوصی',
        question: 'اطلاعات من امن است؟',
        answer: 'بله، تمام اطلاعات شما با استفاده از رمزنگاری پیشرفته SSL/TLS محافظت می‌شوند و هیچ‌گاه به اشخاص ثالث داده نمی‌شود. ما از استانداردهای امنیتی بین‌المللی پیروی می‌کنیم.',
        keywords: ['امنیت', 'security', 'privacy', 'حریم خصوصی'],
        language: 'fa',
        priority: 10
      },
      {
        category: 'پرداخت و صورتحساب',
        question: 'روش‌های پرداخت چیست؟',
        answer: 'می‌توانید از طریق کارت‌های بانکی، درگاه اینترنتی و کیف پول الکترونیکی پرداخت کنید. همچنین امکان پرداخت اعتباری برای کسب‌وکارها وجود دارد.',
        keywords: ['پرداخت', 'payment', 'درگاه', 'بانک'],
        language: 'fa',
        priority: 9
      }
    ];
    
    for (const faq of faqs) {
      await FAQModel.create(faq);
      console.log(`  ✅ Created FAQ: ${faq.question.substring(0, 40)}...`);
    }
    
    // 3. Seed Documents
    console.log('\n📄 Creating documents...');
    
    const documents = [
      {
        title: 'راهنمای کامل API',
        content: `# راهنمای API زیباکس

## مقدمه
این مستند شامل تمام اطلاعات لازم برای استفاده از API زیباکس است.

## Authentication
برای احراز هویت، از API Key استفاده کنید:
\`\`\`
Authorization: Bearer YOUR_API_KEY
\`\`\`

## Endpoints

### ارسال پیامک
\`\`\`
POST /api/v1/sms/send
{
  "to": "09123456789",
  "message": "متن پیام شما"
}
\`\`\`

### دریافت لیست پیام‌ها
\`\`\`
GET /api/v1/sms/list
\`\`\``,
        category: 'مستندات فنی',
        fileType: 'markdown',
        tags: ['API', 'Documentation', 'Developer'],
        summary: 'مستندات کامل API برای توسعه‌دهندگان',
        language: 'fa',
        author: 'تیم فنی زیباکس'
      },
      {
        title: 'راهنمای امنیت و بهترین روش‌ها',
        content: `# امنیت در زیباکس

## رمز عبور قوی
- حداقل 8 کاراکتر
- ترکیب حروف بزرگ و کوچک
- استفاده از اعداد و نمادها

## احراز هویت دو مرحله‌ای
فعال کردن 2FA امنیت حساب شما را چندین برابر افزایش می‌دهد.

## محافظت از API Key
- هرگز API Key را در کد عمومی قرار ندهید
- از متغیرهای محیطی استفاده کنید
- به طور منظم API Key را تغییر دهید`,
        category: 'امنیت و حریم خصوصی',
        fileType: 'markdown',
        tags: ['Security', 'Best Practices', 'Guidelines'],
        summary: 'راهنمای امنیتی و بهترین روش‌های استفاده',
        language: 'fa',
        author: 'تیم امنیت'
      }
    ];
    
    for (const doc of documents) {
      await DocumentModel.create(doc);
      console.log(`  ✅ Created document: ${doc.title}`);
    }
    
    // 4. Seed Videos
    console.log('\n🎥 Creating videos...');
    
    const videos = [
      {
        title: 'آموزش ثبت‌نام و شروع کار',
        description: 'در این ویدیو نحوه ثبت‌نام در زیباکس و اولین قدم‌های کار با سیستم را یاد می‌گیرید.',
        url: 'https://www.aparat.com/watch?v=example1',
        thumbnailUrl: 'https://img.aparat.com/vi/example1/maxresdefault.jpg',
        category: 'آموزش‌های تصویری',
        duration: 420, // 7 minutes
        tags: ['ثبت‌نام', 'شروع کار', 'مبتدی'],
        platform: 'aparat',
        language: 'fa',
        instructor: 'محمد احمدی',
        level: 'beginner'
      },
      {
        title: 'نحوه ارسال پیامک انبوه',
        description: 'آموزش کامل ارسال پیامک به تعداد زیاد و استفاده از فایل اکسل',
        url: 'https://www.aparat.com/watch?v=example2',
        thumbnailUrl: 'https://img.aparat.com/vi/example2/maxresdefault.jpg',
        category: 'آموزش‌های تصویری',
        duration: 600, // 10 minutes
        tags: ['پیامک', 'bulk', 'ارسال انبوه'],
        platform: 'aparat',
        language: 'fa',
        instructor: 'سارا کریمی',
        level: 'intermediate'
      },
      {
        title: 'استفاده از API برای توسعه‌دهندگان',
        description: 'آموزش کار با API زیباکس و ساخت اپلیکیشن‌های شخصی',
        url: 'https://www.aparat.com/watch?v=example3',
        thumbnailUrl: 'https://img.aparat.com/vi/example3/maxresdefault.jpg',
        category: 'آموزش‌های تصویری',
        duration: 1200, // 20 minutes
        tags: ['API', 'Developer', 'Programming'],
        platform: 'aparat',
        language: 'fa',
        instructor: 'علی رضایی',
        level: 'advanced'
      }
    ];
    
    for (const video of videos) {
      await VideoModel.create(video);
      console.log(`  ✅ Created video: ${video.title}`);
    }
    
    console.log('\n✅ Database seeding completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`  - Categories: ${categories.length}`);
    console.log(`  - FAQs: ${faqs.length}`);
    console.log(`  - Documents: ${documents.length}`);
    console.log(`  - Videos: ${videos.length}`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await closeDB();
  }
}

// Run seeding
seedDatabase();