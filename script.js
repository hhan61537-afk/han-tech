const menuButton = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });

  const chatWidget = document.querySelector(".chat-widget");
  const chatFab = document.querySelector(".chat-fab");
  const chatClose = document.querySelector(".chat-close");
  const chatForm = document.querySelector(".chat-form");
  const chatInput = chatForm.querySelector("input");
  const chatMessages = document.querySelector(".chat-messages");

  const openChat = () => chatWidget.classList.add("open");
  chatFab.addEventListener("click", () => chatWidget.classList.toggle("open"));
  chatClose.addEventListener("click", () => chatWidget.classList.remove("open"));
  document.querySelector(".ai-open-chat").addEventListener("click", openChat);

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = text;
    chatMessages.appendChild(userMessage);
    chatInput.value = "";

    const reply = document.createElement("div");
    reply.className = "bot-message";
    const lowerText = text.toLower();
    if (lowerText.includes("سعر") || lowerText.includes("تكلف")) {
      reply.textContent = "سأرتب لك عرضًا تسعيريًا. ارسل نوع المنشأة ومساحة السطح والمتوسط الشهري للفاتورة عبر واتساب.";
    } else if (lowerText.includes("واتساب") || lowerText.includes("اتصال")) {
      reply.textContent = "يمكنك التواصل معنا مباشرة على واتساب عبر الرقم +967782310730.";
    } else if (lowerText.includes("بطاري")) {
      reply.textContent = "نوفر أنظمة بطاريات ليلية واستمرارية حسب استهلاكك؛ أرسل ساعات انقطاع الكهرباء المتوقعة.";
    } else {
      reply.textContent = "شكرًا لتواصلك. سأساعدك في تحديد نوع النظام المناسب، أو يمكنك التواصل المباشر مع مدير المبيعات عبر واتساب.";
    }
    window.setTimeout(() => {
      chatMessages.appendChild(reply);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 450);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  });
});
