document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const chatWindow = document.getElementById("chatWindow");
  const chatError = document.getElementById("chatError");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const message = input.value.trim();
    if (!message) {
      chatError.hidden = false;
      return;
    }
    chatError.hidden = true;

    addBubble(message, "user");
    input.value = "";
    input.disabled = true;

    const typingBubble = addBubble("Mengetik...", "ai", true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const result = await res.json();

      typingBubble.remove();

      if (result.status === "success") {
        addBubble(result.data.reply, "ai");
      } else {
        addBubble(result.message || "Maaf, terjadi kesalahan.", "ai");
      }
    } catch (err) {
      typingBubble.remove();
      addBubble("Maaf, tidak bisa terhubung ke server. Coba lagi ya.", "ai");
      console.error("Gagal mengirim chat:", err);
    } finally {
      input.disabled = false;
      input.focus();
    }
  });

  function addBubble(text, sender, isTemp = false) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender === "user" ? "bubble-user" : "bubble-ai"}`;
    if (isTemp) bubble.dataset.temp = "true";
    const p = document.createElement("p");
    p.textContent = text;
    bubble.appendChild(p);
    chatWindow.appendChild(bubble);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    return bubble;
  }
});
