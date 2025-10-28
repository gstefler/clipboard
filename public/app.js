// Initialize Socket.IO connection
const socket = io();

// DOM Elements
const clipboardText = document.getElementById('clipboardText');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');
const charCount = document.getElementById('charCount');
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const userCount = document.getElementById('userCount');
const notification = document.getElementById('notification');

// State
let isTyping = false;
let typingTimeout;
let connectedUsers = 0;

// Socket.IO Event Handlers
socket.on('connect', () => {
    updateStatus('connected', 'Connected');
    showNotification('Connected to clipboard server', 'success');
});

socket.on('disconnect', () => {
    updateStatus('disconnected', 'Disconnected');
    showNotification('Disconnected from server', 'error');
});

socket.on('clipboard-update', (data) => {
    if (!isTyping) {
        clipboardText.value = data;
        updateCharCount();
    }
});

// Update status indicator
function updateStatus(status, text) {
    statusDot.className = `status-dot ${status}`;
    statusText.textContent = text;
}

// Show notification
function showNotification(message, type = 'success') {
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Update character count
function updateCharCount() {
    const count = clipboardText.value.length;
    charCount.textContent = count.toLocaleString();
}

// Handle textarea input
clipboardText.addEventListener('input', () => {
    isTyping = true;
    updateCharCount();
    
    // Clear previous timeout
    clearTimeout(typingTimeout);
    
    // Set new timeout to emit change after user stops typing
    typingTimeout = setTimeout(() => {
        isTyping = false;
        socket.emit('clipboard-change', clipboardText.value);
    }, 500);
});

// Copy to clipboard
copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(clipboardText.value);
        showNotification('Copied to clipboard!', 'success');
        
        // Add visual feedback
        copyBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            copyBtn.style.transform = 'scale(1)';
        }, 100);
    } catch (err) {
        // Fallback for older browsers
        clipboardText.select();
        document.execCommand('copy');
        showNotification('Copied to clipboard!', 'success');
    }
});

// Clear clipboard
clearBtn.addEventListener('click', () => {
    clipboardText.value = '';
    updateCharCount();
    socket.emit('clipboard-change', '');
    showNotification('Clipboard cleared', 'success');
});

// Handle paste event
clipboardText.addEventListener('paste', (e) => {
    // Let the default paste happen, then trigger our logic
    setTimeout(() => {
        isTyping = true;
        updateCharCount();
        
        clearTimeout(typingTimeout);
        typingTimeout = setTimeout(() => {
            isTyping = false;
            socket.emit('clipboard-change', clipboardText.value);
        }, 500);
    }, 10);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to clear
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        clearBtn.click();
    }
});

// Initialize
updateCharCount();
