# FAQ Chatbot with Gemini AI & Express

A modern, intelligent FAQ chatbot powered by Google's Gemini AI with function calling capabilities. Features a beautiful, responsive chat interface with full Persian language support and conversation history management.

![Chatbot Demo](https://img.shields.io/badge/status-ready-brightgreen) ![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

- 🤖 **Smart AI Responses** - Gemini AI automatically identifies relevant FAQ categories
- 💬 **Conversation Memory** - Full context awareness for natural follow-up questions
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 🌐 **Persian Support** - Full RTL (Right-to-Left) language support
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Real-time Chat** - Instant responses with typing indicators
- 🔧 **Function Calling** - Efficient FAQ retrieval using Gemini's function calling API
- 🎯 **Suggested Questions** - Quick-start buttons for common queries
- 🔄 **Session Management** - Maintains chat history throughout the conversation
- 🛡️ **Error Handling** - Graceful error messages and recovery

## 📸 Screenshots

The chatbot features:
- Gradient purple header with status indicator
- Clean message bubbles with avatars
- Animated typing indicators
- Suggested question buttons
- Mobile-friendly responsive design

![screenshot](chat.png)

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or higher
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone or download the repository**
```bash
git clone https://github.com/Hamidspirit/node_gemini.git
cd node_gemini
```

2. **Install dependencies**
```bash
npm install
```

3. **Create `.env` file in the root directory**
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

4. **Prepare your FAQ data**

Create a `faq.json` file in the root directory (see example below)

5. **Run the server**
```bash
npm start
```

6. **Open your browser**
```
http://localhost:3000
```

## 📁 Project Structure

```
faq-chatbot/
|── index.js           # Entry point
|── models.js          # Database layer
|── utils.js            # Some utility to engage with data
|── ai.js               # AI integration (currently gemini-flash2.5)
|── chatSession.js      # Class for managing user sessions in memmory
├── server.js           # Express server with Gemini AI integration
├── package.json        # Dependencies and scripts
├── .env               # Environment variables (API keys)
├── faq.json           # FAQ database (JSON format)
├── public/
│   └── index.html     # Chat interface (HTML/CSS/JS)
└── README.md          # This file
```

## 🗄️ FAQ Data Format

Create a `faq.json` file with this structure:

```json
{
  "categories": [
    {
      "category": "شروع کار با زیباکس",
      "faqs": [
        {
          "question": "چطور ثبت‌نام کنم؟",
          "answer": "برای ثبت‌نام، به صفحه اصلی وب‌سایت رفته و روی دکمه 'ثبت‌نام' کلیک کنید."
        },
        {
          "question": "اولین قدم بعد از ثبت‌نام چیست؟",
          "answer": "بعد از ثبت‌نام، ایمیل تأیید به شما ارسال می‌شود."
        }
      ]
    },
    {
      "category": "مدیریت حساب کاربری",
      "faqs": [
        {
          "question": "چطور رمز عبورم را تغییر دهم؟",
          "answer": "به بخش تنظیمات حساب کاربری بروید و گزینه 'تغییر رمز عبور' را انتخاب کنید."
        }
      ]
    }
  ]
}
```

**Supported Categories** (customize as needed):
- شروع کار با زیباکس (Getting Started)
- مدیریت حساب کاربری (Account Management)
- پیامک‌ها و اطلاع‌رسانی‌ها (SMS & Notifications)
- امنیت و حریم خصوصی (Security & Privacy)
- پرداخت و صورتحساب (Payment & Billing)
- ویژگی‌ها و عملکردها (Features)
- مشکلات فنی (Technical Issues)
- بازخورد و پیشنهادات (Feedback)
- سیاست‌ها و مقررات (Policies)

## 🔌 API Endpoints

### `POST /api/chat`
Send a message and get AI response

**Request:**
```json
{
  "message": "چطور می‌تونم شروع کنم؟",
  "sessionId": "session_123456"
}
```

**Response:**
```json
{
  "response": "برای شروع کار با زیباکس...",
  "success": true
}
```

### `POST /api/clear`
Clear conversation history for a session

**Request:**
```json
{
  "sessionId": "session_123456"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Chat history cleared"
}
```

### `GET /api/categories`
Get all available FAQ categories

**Response:**
```json
{
  "categories": ["شروع کار با زیباکس", "مدیریت حساب کاربری", ...],
  "success": true
}
```

## 💻 Development

### Run in development mode with auto-restart:
```bash
npm run dev
```

### Testing the chatbot
Try these example questions:
- "چطور می‌تونم شروع کنم؟"
- "رمز عبورم رو فراموش کردم"
- "چطور پیامک ارسال کنم؟"
- "اطلاعات من امن است؟"
- "بیشتر توضیح بده" (follow-up question)

## 🏗️ How It Works

1. **User sends a message** → Frontend sends to `/api/chat`
2. **Gemini analyzes** → Identifies relevant FAQ category using function calling
3. **Category retrieval** → Server fetches specific FAQ data from JSON
4. **Response generation** → Gemini creates natural response based on FAQ content
5. **History maintained** → Full conversation context preserved for follow-ups

### Architecture

```
User Input
    ↓
Express Server (server.js)
    ↓
Gemini AI (Function Calling)
    ↓
FAQ Database (faq.json)
    ↓
Gemini AI (Response Generation)
    ↓
User Response + History Update
```

## 🎨 Customization

### Change the color scheme
Edit the gradient colors in `public/index.html`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Modify Gemini model
In `server.js`, change the model:
```javascript
model: 'gemini-2.5-flash'  // or 'gemini-pro', 'gemini-1.5-flash'
```

### Add new suggested questions
In `public/index.html`, add more buttons:
```html
<button class="suggestion-btn" onclick="sendSuggestion('your question')">
  Your Question Text
</button>
```

### Customize system behavior
Add system instructions in `server.js` when calling Gemini:
```javascript
systemInstruction: "You are a helpful FAQ assistant for..."
```

## 🚀 Production Deployment

### Environment Variables
Set these on your hosting platform:
```env
GEMINI_API_KEY=your_production_key
PORT=3000
```


### Production Checklist

- [ ] Use environment variables for sensitive data
- [ ] Add `.gitignore` for `.env` and `node_modules/`
- [ ] Implement rate limiting (optional)
- [ ] Set up SSL/HTTPS
- [ ] Use Redis or database for session persistence
- [ ] Add monitoring (PM2, New Relic, etc.)
- [ ] Configure CORS if needed

## 🔒 Security Best Practices

1. **Never commit `.env` file**
```bash
# Add to .gitignore
.env
node_modules/
.DS_Store
```

2. **Implement rate limiting**
```bash
npm install express-rate-limit
```

3. **Add CORS protection**
```bash
npm install cors
```

4. **Sanitize user input** (already implemented in the code)

5. **Use HTTPS in production**

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change port in .env
PORT=3001
```

### API Key errors
- Verify API key is correct in `.env`
- Check no quotes or spaces around the key
- Ensure API key is active at [Google AI Studio](https://makersuite.google.com/app/apikey)

### Cannot find module
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### FAQ data not loading
- Verify `faq.json` is in root directory
- Check JSON syntax with a validator
- Ensure file encoding is UTF-8

### Gemini API errors
- Check your API quota at Google AI Studio
- Verify model name is correct
- Ensure internet connection is stable

## 📦 Dependencies

- **express** (^4.18.2) - Web framework
- **@google/genai** (^0.3.0) - Gemini AI SDK
- **dotenv** (^16.3.1) - Environment variable management


## 👤 Author

Your Name - [@spirithamid](https://twitter.com/spirithamid)

Project Link: [https://github.com/Hamidspirit/node_gemini](https://github.com/Hamidspirit/node_gemini)

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) - Powerful language model
- [Express.js](https://expressjs.com/) - Web framework
- [Google AI Studio](https://makersuite.google.com/) - API access

*Last updated: October 2025*

## An example usage:

🚀 Starting conversation with chat history...


📝 User Query: چطور می‌تونم با زیباکس شروع کنم؟

🔧 Function called: get_faq_category
📊 Arguments: {
  "category": "شروع کار با زیباکس"
}

✅ Found category: شروع کار با زیباکس
📚 Number of FAQs: 5

🤖 AI Response:
برای شروع کار با زیباکس، مراحل زیر را دنبال کنید:

1.  **تکمیل پروفایل:** ابتدا پروفایل خود را تکمیل کنید.
2.  **ثبت خدمات:** خدماتی که ارائه می‌دهید را ثبت کنید.
3.  **افزودن پرسنل:** پرسنل خود را اضافه کنید.
4.  **مشخص کردن شیفت کاری:** شیفت‌های کاری پرسنل و مجموعه را مشخص کنید.
5.  **خرید شارژ پیامک:** از قسمت «خرید شارژ»، شارژ پیامک بخرید تا سیستم نوبت‌دهی فعال شود.

با انجام این مراحل، می‌توانید از زیباکس استفاده کنید.

📝 User Query: بیشتر توضیح بده

ℹ️ No function call needed
🤖 Direct Response:
there are non-text parts thoughtSignature in the response, returning concatenation of all text parts. Please refer to the non text parts for a full response from model.
برای شروع کار با زیباکس، باید این مراحل را به ترتیب طی کنید:

1.  **تکمیل پروفایل:** ابتدا اطلاعات کامل کسب‌وکار خود را در بخش پروفایل وارد کنید. این شامل جزئیاتی مانند نام مجموعه، آدرس، اطلاعات تماس و سایر مشخصات ضروری است.
2.  **ثبت خدمات:** سپس، تمام خدمات یا سرویس‌هایی که به مشتریان ارائه می‌دهید را در سیستم ثبت کنید. برای هر خدمت، می‌توانید جزئیاتی مانند مدت زمان لازم و هزینه را نیز مشخص نمایید.
3.  **افزودن پرسنل:** اطلاعات مربوط به پرسنل و کارکنان خود را وارد کنید. این کار به سیستم کمک می‌کند تا نوبت‌ها را به درستی به افراد مربوطه اختصاص دهد.
4.  **مشخص کردن شیفت کاری:** برای هر یک از پرسنل و همچنین برای کل مجموعه، شیفت‌ها و ساعات کاری را تعیین کنید. این برنامه‌ریزی برای تنظیم دقیق نوبت‌دهی اهمیت دارد.
5.  **خرید شارژ پیامک:** در نهایت، از قسمت «خرید شارژ»، اعتبار پیامکی تهیه کنید. خرید شارژ پیامک ضروری است تا سیستم بتواند پیامک‌های اطلاع‌رسانی نوبت‌ها و یادآوری‌ها را به مشتریان شما ارسال کند و سیستم نوبت‌دهی کاملاً فعال شود.

پس از انجام این مراحل، می‌توانید به طور کامل از امکانات زیباکس برای مدیریت کسب‌وکار خود استفاده کنید.


📝 User Query: رمز عبور من چطور باید باشه؟

🔧 Function called: get_faq_category
📊 Arguments: {
  "category": "حساب کاربری و پروفایل"
}

✅ Found category: حساب کاربری و پروفایل
📚 Number of FAQs: 4

🤖 AI Response:
متاسفانه در بخش سوالات متداول زیباکس، اطلاعات دقیقی در مورد شرایط و قواعد رمز عبور (مثل حداقل طول، شامل حروف بزرگ و کوچک یا اعداد و نمادها) ذکر نشده است.

اما به طور کلی، برای داشتن یک رمز عبور قوی و امن، توصیه می‌شود که رمز عبور شما:

*   **حداقل ۸ تا ۱۲ کاراکتر** باشد (هرچه بلندتر، بهتر).
*   شامل **ترکیبی از حروف کوچک و بزرگ** باشد.
*   شامل **اعداد** باشد.
*   شامل **نمادها و کاراکترهای خاص** (مانند !@#$%^&*) باشد.
*   از اطلاعات شخصی قابل حدس (مانند تاریخ تولد، نام، شماره تلفن) استفاده نکند.
*   با رمز عبور سایر حساب‌های کاربری شما یکسان نباشد.

هنگام ساخت رمز عبور در زیباکس، اگر سیستم پیام یا راهنمایی خاصی نمایش داد، حتماً آن را رعایت کنید.

📜 Conversation History:
========================

👤 User: چطور می‌تونم با زیباکس شروع کنم؟
🔧 Function Call: get_faq_category({"category":"شروع کار با زیباکس"})

🔧 Function Response: get_faq_category
🤖 Bot: برای شروع کار با زیباکس، مراحل زیر را دنبال کنید:

1.  **تکمیل پروفایل:** ابتدا پروفایل خود را تکمیل کنید.
2.  **ثبت خدمات:** خدماتی که ارائه می‌دهید را ثبت کنید.
3.  **افزودن پرسنل:** پرسنل خود را اضافه کنید.
4.  **مشخص کردن شیفت کاری:** شیفت‌های کاری پرسنل و مجموعه را مشخص کنید.
5.  **خرید شارژ پیامک:** از قسمت «خرید شارژ»، شارژ پیامک بخرید تا سیستم نوبت‌دهی فعال شود.

با انجام این مراحل، می‌توانید از زیباکس استفاده کنید.

👤 User: بیشتر توضیح بده
🤖 Bot: برای شروع کار با زیباکس، باید این مراحل را به ترتیب طی کنید:

1.  **تکمیل پروفایل:** ابتدا اطلاعات کامل کسب‌وکار خود را در بخش پروفایل وارد کنید. این شامل جزئیاتی مانند نام مجموعه، آدرس، اطلاعات تماس و سایر مشخصات ضروری است.
2.  **ثبت خدمات:** سپس، تمام خدمات یا سرویس‌هایی که به مشتریان ارائه می‌دهید را در سیستم ثبت کنید. برای هر خدمت، می‌توانید جزئیاتی مانند مدت زمان لازم و هزینه را نیز مشخص نمایید.
3.  **افزودن پرسنل:** اطلاعات مربوط به پرسنل و کارکنان خود را وارد کنید. این کار به سیستم کمک می‌کند تا نوبت‌ها را به درستی به افراد مربوطه اختصاص دهد.
4.  **مشخص کردن شیفت کاری:** برای هر یک از پرسنل و همچنین برای کل مجموعه، شیفت‌ها و ساعات کاری را تعیین کنید. این برنامه‌ریزی برای تنظیم دقیق نوبت‌دهی اهمیت دارد.
5.  **خرید شارژ پیامک:** در نهایت، از قسمت «خرید شارژ»، اعتبار پیامکی تهیه کنید. خرید شارژ پیامک ضروری است تا سیستم بتواند پیامک‌های اطلاع‌رسانی نوبت‌ها و یادآوری‌ها را به مشتریان شما ارسال کند و سیستم نوبت‌دهی کاملاً فعال شود.

پس از انجام این مراحل، می‌توانید به طور کامل از امکانات زیباکس برای مدیریت کسب‌وکار خود استفاده کنید.

👤 User: رمز عبور من چطور باید باشه؟
🔧 Function Call: get_faq_category({"category":"حساب کاربری و پروفایل"})

🔧 Function Response: get_faq_category
🤖 Bot: متاسفانه در بخش سوالات متداول زیباکس، اطلاعات دقیقی در مورد شرایط و قواعد رمز عبور (مثل حداقل طول، شامل حروف بزرگ و کوچک یا اعداد و نمادها) ذکر نشده است.

اما به طور کلی، برای داشتن یک رمز عبور قوی و امن، توصیه می‌شود که رمز عبور شما:

*   **حداقل ۸ تا ۱۲ کاراکتر** باشد (هرچه بلندتر، بهتر).
*   شامل **ترکیبی از حروف کوچک و بزرگ** باشد.
*   شامل **اعداد** باشد.
*   شامل **نمادها و کاراکترهای خاص** (مانند !@#$%^&*) باشد.
*   از اطلاعات شخصی قابل حدس (مانند تاریخ تولد، نام، شماره تلفن) استفاده نکند.
*   با رمز عبور سایر حساب‌های کاربری شما یکسان نباشد.

هنگام ساخت رمز عبور در زیباکس، اگر سیستم پیام یا راهنمایی خاصی نمایش داد، حتماً آن را رعایت کنید.


