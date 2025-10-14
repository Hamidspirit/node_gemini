// Generate unique session ID
const sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
let isProcessing = false;

// Auto-resize textarea
const chatInput = document.getElementById('chatInput');
chatInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

function sendSuggestion(text) {
    chatInput.value = text;
    sendMessage();
}

async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message || isProcessing) return;

    isProcessing = true;
    document.getElementById('sendBtn').disabled = true;

    // Hide welcome message
    const welcomeMessage = document.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.style.display = 'none';
    }

    // Add user message
    addMessage(message, 'user');
    chatInput.value = '';
    chatInput.style.height = 'auto';

    // Show typing indicator
    showTypingIndicator();

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message, sessionId })
        });

        const data = await response.json();

        hideTypingIndicator();

        if (data.success) {
            addMessage(data.response, 'bot');
        } else {
            showError(data.error || 'خطایی رخ داد');
        }
    } catch (error) {
        console.error('Error:', error);
        hideTypingIndicator();
        showError('خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.');
    }

    isProcessing = false;
    document.getElementById('sendBtn').disabled = false;
    chatInput.focus();
}

function addMessage(text, type) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = type === 'user' ? '👤' : '🤖';

    const contentWrapper = document.createElement('div');
    const content = document.createElement('div');
    content.className = 'message-content';
    // Parse markdown and render as HTML
    content.innerHTML = marked.parse(text);

    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = new Date().toLocaleTimeString('fa-IR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });

    contentWrapper.appendChild(content);
    contentWrapper.appendChild(time);

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentWrapper);

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    document.getElementById('typingIndicator').classList.add('active');
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    document.getElementById('typingIndicator').classList.remove('active');
}

function showError(message) {
    const messagesContainer = document.getElementById('chatMessages');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    messagesContainer.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

async function clearChat() {
    if (!confirm('آیا مطمئن هستید که می‌خواهید تاریخچه گفتگو را پاک کنید؟')) {
        return;
    }

    try {
        const response = await fetch('/api/clear', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ sessionId })
        });

        const data = await response.json();

        if (data.success) {
            const messagesContainer = document.getElementById('chatMessages');
            messagesContainer.innerHTML = `
                <div class="welcome-message">
                    <h2>👋 سلام! خوش آمدید</h2>
                    <p>من اینجا هستم تا به سوالات شما در مورد سیستم پاسخ دهم. لطفاً سوال خود را بپرسید یا یکی از پیشنهادات زیر را انتخاب کنید:</p>
                    <div class="suggested-questions">
                        <button class="suggestion-btn" onclick="sendSuggestion('چطور می‌تونم شروع کنم؟')">چطور می‌تونم شروع کنم؟</button>
                        <button class="suggestion-btn" onclick="sendSuggestion('رمز عبورم رو فراموش کردم')">رمز عبورم رو فراموش کردم</button>
                        <button class="suggestion-btn" onclick="sendSuggestion('چطور پیامک ارسال کنم؟')">چطور پیامک ارسال کنم؟</button>
                        <button class="suggestion-btn" onclick="sendSuggestion('اطلاعات من امن است؟')">اطلاعات من امن است؟</button>
                    </div>
                </div>
                <div class="message bot" style="display: none;">
                    <div class="message-avatar">🤖</div>
                    <div>
                        <div class="typing-indicator" id="typingIndicator">
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                        </div>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error clearing chat:', error);
        showError('خطا در پاک کردن تاریخچه');
    }
}

// Focus input on load
window.addEventListener('load', () => {
    chatInput.focus();
});