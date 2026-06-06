async function sendMessage() {
    const input = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const message = input.value.trim();

    if (!message) return;

    // Show user message
    chatBox.innerHTML += `
        <div class="message user-message">
            <span>${message}</span>
        </div>`;

    input.value = '';

    // Show typing indicator
    chatBox.innerHTML += `
        <div class="message typing" id="typing">
            <span>🤖 Typing...</span>
        </div>`;

    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();

        // Remove typing indicator
        document.getElementById('typing').remove();

        // Show bot reply
        chatBox.innerHTML += `
            <div class="message bot-message">
                <span>${data.reply}</span>
            </div>`;

    } catch (error) {
        document.getElementById('typing').remove();
        chatBox.innerHTML += `
            <div class="message bot-message">
                <span>❌ Error connecting to server. Please try again.</span>
            </div>`;
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}

function handleKeyPress(event) {
    if (event.key === 'Enter') sendMessage();
}