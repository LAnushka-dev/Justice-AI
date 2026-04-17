// Function to send user input and get chatbot response
function sendMessage() {
    let userInput = document.getElementById('userInput').value;
    if (userInput.trim() !== '') {
        let chatbox = document.getElementById('chatbox');
        
        // Display user input in the chatbox
        chatbox.innerHTML += '<p><strong>You:</strong> ' + userInput + '</p>';
        
        // Simulate chatbot response after a delay
        setTimeout(function() {
            let botResponse = getBotResponse(userInput);
            chatbox.innerHTML += '<p><strong>Chatbot:</strong> ' + botResponse + '</p>';
            document.getElementById('userInput').value = ''; // Clear the input field
            chatbox.scrollTop = chatbox.scrollHeight; // Scroll to the bottom of the chatbox
        }, 1000);
    }
}

// Function to generate chatbot response based on user input
function getBotResponse(userMessage) {
    let message = userMessage.toLowerCase();
    
    // Responses based on keywords
    if (message.includes('case status')) {
        return "For case status, please visit our official Case Status page or contact your lawyer directly.";
    } else if (message.includes('divorce')) {
        return "In a divorce case, it is essential to consult a family lawyer to understand your rights and options.";
    } else if (message.includes('rights')) {
        return "Your rights depend on the country or state you're in. Please clarify your location, and I can provide further assistance.";
    } else if (message.includes('contract')) {
        return "If you're dealing with a contract issue, you may need to consult a lawyer to ensure it is legally binding and enforceable.";
    } else if (message.includes('help')) {
        return "I'm here to assist you! Please provide more details about your legal issue.";
    } else if (message.includes('lawyer')) {
        return "You can find qualified lawyers through your local bar association or online directories.";
    } else {
        return "I'm not sure about that. Could you please clarify your question?";
    }
}
