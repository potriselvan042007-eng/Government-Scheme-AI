
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");

let selectedLanguage = "English";

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = type === "user" ? "user-message" : "bot-message";
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return message;
}

async function sendMessage() {
  const message = chatInput.value.trim();

  if (!message) return;

  addMessage(message, "user");
  chatInput.value = "";
  sendBtn.disabled = true;

  const loading = addMessage("Thinking...", "bot");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message,
        language: selectedLanguage
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Server error");
    }

    loading.textContent = data.answer;

    if (data.sources && data.sources.length > 0) {
      const sourceTitle = document.createElement("p");
      sourceTitle.textContent = "Sources:";
      loading.appendChild(sourceTitle);

      data.sources.forEach(source => {
        const link = document.createElement("a");
        link.href = source.url;
        link.textContent = source.name;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        loading.appendChild(link);
      });
    }

  } catch (error) {
    loading.textContent = "Error: " + error.message;
  } finally {
    sendBtn.disabled = false;
    chatInput.focus();
  }
}

sendBtn.addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    sendMessage();
  }
});

// Call this function from your existing language toggle.
window.setChatLanguage = function(language) {
  selectedLanguage = language === "Tamil" ? "Tamil" : "English";
};
