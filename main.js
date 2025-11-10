// Chatbot UI JavaScript

// Get DOM elements
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const chatMessages = document.getElementById('chatMessages');
const sendBtn = document.getElementById('sendBtn');
const clearChatBtn = document.getElementById('clearChat');
const attachBtn = document.getElementById('attachBtn');

// Auto-resize textarea
messageInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

// Handle Enter key (send) and Shift+Enter (new line)
messageInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        chatForm.dispatchEvent(new Event('submit'));
    }
});

// Format timestamp
function getTimestamp() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
}

// Scroll to bottom of chat
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Create user message element
function createUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'flex items-start space-x-3 justify-end animate-fade-in';
    messageDiv.innerHTML = `
        <div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl rounded-tr-none p-4 max-w-[80%]">
            <p>${escapeHtml(text)}</p>
            <span class="text-xs text-blue-100 mt-1 block">${getTimestamp()}</span>
        </div>
        <div class="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
            <svg class="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
        </div>
    `;
    return messageDiv;
}

// Create bot message element
function createBotMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'flex items-start space-x-3 animate-fade-in';
    messageDiv.innerHTML = `
        <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
        </div>
        <div class="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
            <p class="text-gray-800">${escapeHtml(text)}</p>
            <span class="text-xs text-gray-500 mt-1 block">${getTimestamp()}</span>
        </div>
    `;
    return messageDiv;
}

// Create typing indicator
function createTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typingIndicator';
    typingDiv.className = 'flex items-start space-x-3';
    typingDiv.innerHTML = `
        <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
        </div>
        <div class="bg-gray-200 rounded-2xl rounded-tl-none p-4">
            <div class="flex space-x-2">
                <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0s;"></div>
                <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.2s;"></div>
                <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.4s;"></div>
            </div>
        </div>
    `;
    return typingDiv;
}

// Remove typing indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Simulate bot response (Replace this with actual API call)
async function getBotResponse(userMessage) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    // Mock responses - Replace with actual chatbot API
    const responses = [
        "That's an interesting question! Let me help you with that.",
        "I understand what you're asking. Here's what I think...",
        "Great question! Based on what you've told me, I'd suggest...",
        "I'm here to help! Could you provide a bit more detail?",
        "Thank you for sharing that. Let me process this information...",
        "I see what you mean. Let me explain...",
        "That makes sense. Here's my response...",
        "I'm processing your request. One moment please..."
    ];

    return responses[Math.floor(Math.random() * responses.length)];
}

// Handle form submission
chatForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const message = messageInput.value.trim();

    if (message === '') return;

    // Disable input while processing
    messageInput.disabled = true;
    sendBtn.disabled = true;

    // Add user message
    const userMessageElement = createUserMessage(message);
    chatMessages.appendChild(userMessageElement);

    // Clear input and reset height
    messageInput.value = '';
    messageInput.style.height = 'auto';

    // Scroll to bottom
    scrollToBottom();

    // Show typing indicator
    const typingIndicator = createTypingIndicator();
    chatMessages.appendChild(typingIndicator);
    scrollToBottom();

    try {
        // Get bot response (replace with actual API call)
        const botResponse = await getBotResponse(message);

        // Remove typing indicator
        removeTypingIndicator();

        // Add bot message
        const botMessageElement = createBotMessage(botResponse);
        chatMessages.appendChild(botMessageElement);

        // Scroll to bottom
        scrollToBottom();
    } catch (error) {
        console.error('Error getting bot response:', error);
        removeTypingIndicator();

        const errorMessage = createBotMessage('Sorry, I encountered an error. Please try again.');
        chatMessages.appendChild(errorMessage);
        scrollToBottom();
    } finally {
        // Re-enable input
        messageInput.disabled = false;
        sendBtn.disabled = false;
        messageInput.focus();
    }
});

// Clear chat functionality
clearChatBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to clear the chat history?')) {
        // Remove all messages except the welcome message
        chatMessages.innerHTML = `
            <div class="flex items-start space-x-3 animate-fade-in">
                <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                </div>
                <div class="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                    <p class="text-gray-800">Hello! I'm your AI assistant. How can I help you today?</p>
                    <span class="text-xs text-gray-500 mt-1 block">Just now</span>
                </div>
            </div>
        `;
    }
});

// Attach button functionality (placeholder)
attachBtn.addEventListener('click', function() {
    alert('File attachment feature coming soon!');
});

// Focus on input when page loads
messageInput.focus();

// Add smooth scrolling animation
chatMessages.style.scrollBehavior = 'smooth';
