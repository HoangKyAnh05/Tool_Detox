// ==========================================================================
// AuraMind AI Chatbot Conversation Engine
// ==========================================================================

const BOT_WELCOME = "Xin chào! Tôi là Aura, trợ lý sức khỏe tinh thần AI của bạn. Hôm nay tâm trạng của bạn thế nào? Hãy chia sẻ với tôi bất kỳ điều gì, từ áp lực công việc, chứng mất ngủ hay cảm giác lo âu nhé. Tôi luôn lắng nghe bạn.";

const BOT_RESPONSES = {
    stress: "Tôi hiểu bạn đang gặp nhiều áp lực. Khi căng thẳng tăng cao, cơ thể thường tiết ra lượng cortisol lớn gây mệt mỏi. Bạn hãy thử bài tập thở Hộp (Box Breathing) ở Tab 'Trị liệu & Bài tập' trong 3 phút, hoặc đi dạo nhẹ nhàng nhé. Tôi có thể đồng hành cùng bạn tập thở ngay tại đây nếu bạn muốn.",
    anxiety: "Cảm giác lo âu bồn chồn là một tín hiệu cho thấy hệ thần kinh của bạn đang phản ứng quá mức với những mối đe dọa vô hình. Hãy thử viết ra những suy nghĩ đó trong phần 'Nhật ký cảm xúc' và chọn lỗi 'Đọc suy nghĩ' hoặc 'Thảm kịch hóa' để xem chúng có thực sự nghiêm trọng như vậy không.",
    sleep: "Mất ngủ hoặc giấc ngủ chập chờn sẽ ảnh hưởng tiêu cực đến HRV và khả năng chịu đựng stress vào ngày hôm sau. Tối nay, trước khi ngủ 30 phút, hãy tắt điện thoại và thực hành thiền quét cơ thể (Body Scan) trong thư viện của chúng tôi để thả lỏng cơ bắp.",
    breathing: "Được chứ! Hãy cùng tôi hít thở sâu theo nhịp thở 4-4-4 nhé:\n\n1. Hít vào chậm rãi bằng mũi... 1... 2... 3... 4.\n2. Giữ hơi thở lại... 1... 2... 3... 4.\n3. Thở ra nhẹ nhàng bằng miệng... 1... 2... 3... 4.\n\nHãy lặp lại chu kỳ này 4 lần nhé. Bạn sẽ thấy nhịp tim chậm lại đáng kể.",
    crisis: "Tôi rất tiếc khi biết bạn đang trải qua giai đoạn đau khổ tột cùng này. Tuy nhiên, tôi chỉ là trợ lý AI và không thể thay thế điều trị y tế chuyên sâu. Xin bạn hãy liên hệ ngay với Đường dây nóng Hỗ trợ Khủng hoảng: 1900 9090 hoặc số Cấp cứu 115. Bạn cũng có thể mở tab 'Kết nối Chuyên gia' bên trái để nhận tư vấn trực tiếp từ các Bác sĩ chuyên khoa.",
    default: "Cảm ơn bạn đã chia sẻ với tôi. Tôi ghi nhận những gì bạn đang trải qua. Bạn có muốn chúng ta cùng thực hiện một kỹ thuật thư giãn đầu óc, hoặc bạn muốn viết nhật ký để AI phân tích sâu hơn không?"
};

document.addEventListener("DOMContentLoaded", () => {
    initChatbot();
});

function initChatbot() {
    const chatForm = document.getElementById("chat-input-form");
    const chatInput = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages-container");
    
    if (!chatForm) return;

    // Send initial bot welcome message
    appendChatBubble("bot", BOT_WELCOME);

    chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const text = chatInput.value.trim();
        if (text === "") return;
        
        // Append user message
        appendChatBubble("user", text);
        chatInput.value = "";
        
        // Show typing indicator
        const typingIndicator = appendTypingIndicator();
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Dynamic reply after delay
        setTimeout(() => {
            typingIndicator.remove();
            
            const reply = getAIResponse(text);
            appendChatBubble("bot", reply);
            
            // Gain XP for interacting with chatbot
            if (typeof gainXP === "function") {
                gainXP(15);
            }
            
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1200);
    });
}

function appendChatBubble(sender, text) {
    const chatMessages = document.getElementById("chat-messages-container");
    if (!chatMessages) return;
    
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerText = text;
    
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendTypingIndicator() {
    const chatMessages = document.getElementById("chat-messages-container");
    const indicator = document.createElement("div");
    indicator.className = "chat-bubble bot typing-indicator-bubble";
    indicator.innerHTML = `
        <div class="typing-dots">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatMessages.appendChild(indicator);
    
    // Add dot styles dynamically
    if (!document.getElementById("typing-indicator-style")) {
        const style = document.createElement("style");
        style.id = "typing-indicator-style";
        style.innerHTML = `
            .typing-dots {
                display: flex;
                align-items: center;
                gap: 4px;
                padding: 4px 0;
            }
            .typing-dots span {
                width: 6px;
                height: 6px;
                background-color: var(--text-secondary);
                border-radius: 50%;
                display: inline-block;
                animation: typingBounce 1.4s infinite ease-in-out both;
            }
            .typing-dots span:nth-child(1) { animation-delay: -0.32s; }
            .typing-dots span:nth-child(2) { animation-delay: -0.16s; }
            
            @keyframes typingBounce {
                0%, 80%, 100% { transform: scale(0); }
                40% { transform: scale(1.0); }
            }
        `;
        document.head.appendChild(style);
    }
    
    return indicator;
}

function getAIResponse(userText) {
    const text = userText.toLowerCase();
    
    // Keyword rules matching
    const crisisKeys = ["tự tử", "muốn chết", "bế tắc", "kiệt sức", "tự hại", "chết", "suicide", "uống thuốc"];
    const stressKeys = ["stress", "căng thẳng", "áp lực", "mệt mỏi", "quá tải", "vất vả", "công việc"];
    const anxietyKeys = ["lo âu", "lo lắng", "bồn chồn", "hồi hộp", "sợ", "hoảng loạn"];
    const sleepKeys = ["ngủ", "mất ngủ", "khó ngủ", "chập chờn", "thức giấc"];
    const breathingKeys = ["hít thở", "thở", "breathing", "nhịp thở", "hướng dẫn thở"];
    
    if (crisisKeys.some(k => text.includes(k))) {
        // Trigger emergency system alert as well
        if (typeof triggerCrisisAlert === "function") {
            triggerCrisisAlert();
        }
        return BOT_RESPONSES.crisis;
    }
    if (stressKeys.some(k => text.includes(k))) return BOT_RESPONSES.stress;
    if (anxietyKeys.some(k => text.includes(k))) return BOT_RESPONSES.anxiety;
    if (sleepKeys.some(k => text.includes(k))) return BOT_RESPONSES.sleep;
    if (breathingKeys.some(k => text.includes(k))) return BOT_RESPONSES.breathing;
    
    return BOT_RESPONSES.default;
}
