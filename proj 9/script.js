const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");

function sendMessage() {
  const message = messageInput.value.trim();

  if (message === "") return;

  // User message
  const sentMessage = document.createElement("div");
  sentMessage.className = "message sent";
  sentMessage.innerText = message;
  chatBox.appendChild(sentMessage);

  messageInput.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Auto reply (basic bot)
  setTimeout(() => {
    const reply = document.createElement("div");
    reply.className = "message received";
    reply.innerText = "Got it 👍";
    chatBox.appendChild(reply);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 800);
}

// Send message on Enter key
messageInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});
