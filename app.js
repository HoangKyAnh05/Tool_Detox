// ==========================================================================
// AuraMind Core Application Logic
// ==========================================================================

// --- App State & Data Structures ---
let state = {
    user: {
        name: "Nguyễn Minh",
        level: 2,
        xp: 350,
        xpMax: 500,
        badges: ["inner_peace", "sync_master"]
    },
    profile: {
        goals: "Giảm căng thẳng công việc, ngủ ngon hơn",
        medicalHistory: "Không có tiền sử bệnh lý nghiêm trọng",
        medications: "Không",
        stressors: ["Công việc", "Thiếu ngủ"]
    },
    journals: [],
    wearableHistory: [],
    appointments: [],
    currentChartType: 'mood' // 'mood' or 'stress'
};

// Mock data configuration for first-time use
const DEFAULT_JOURNALS = [
    {
        id: "mock-j-1",
        entry_type: "emotion",
        content: "Hôm nay áp lực công việc dồn dập khiến tôi thấy vô cùng mệt mỏi và căng thẳng. Có cảm giác bất an nhẹ.",
        emotion_score: 4,
        sentiment: "negative",
        triggers: ["Công việc"],
        tags: ["stress", "mệt mỏi"],
        created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: "mock-j-2",
        entry_type: "emotion",
        content: "Đã ngủ được 8 tiếng tối qua. Sáng nay tỉnh táo và tràn đầy năng lượng, công việc xử lý rất trôi chảy.",
        emotion_score: 9,
        sentiment: "positive",
        triggers: ["Sức khỏe"],
        tags: ["vui vẻ", "bình yên"],
        created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: "mock-j-3",
        entry_type: "behavior",
        content: "Cảm thấy lo lắng đột ngột khi sếp gọi họp gấp, nhưng đã thực hành thở 4-4-4 và nhịp tim đã ổn định trở lại.",
        emotion_score: 7,
        sentiment: "positive",
        triggers: ["Công việc"],
        tags: ["bình yên", "lo lắng"],
        created_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
    }
];

const DEFAULT_WEARABLE_DATA = [
    { date: "Thứ 2", hr: 74, sleep: 6.2, steps: 5200, hrv: 48, stress: 65 },
    { date: "Thứ 3", hr: 72, sleep: 7.0, steps: 6800, hrv: 55, stress: 50 },
    { date: "Thứ 4", hr: 78, sleep: 5.5, steps: 4100, hrv: 42, stress: 75 },
    { date: "Thứ 5", hr: 70, sleep: 7.2, steps: 8900, hrv: 62, stress: 45 },
    { date: "Thứ 6", hr: 68, sleep: 7.8, steps: 9200, hrv: 68, stress: 30 },
    { date: "Thứ 7", hr: 65, sleep: 8.0, steps: 7500, hrv: 70, stress: 25 },
    { date: "Chủ Nhật", hr: 72, sleep: 7.5, steps: 8420, hrv: 65, stress: 32 }
];

const MOCK_PROFESSIONALS = [
    {
        id: "prof-1",
        name: "PGS. TS. Trần Hữu Bình",
        specialty: "Chuyên gia Trị liệu Lo âu & Trầm cảm",
        credentials: "Nguyên Viện trưởng Viện Sức khỏe Tâm thần quốc gia - 35 năm kinh nghiệm",
        bio: "Chuyên điều trị các rối loạn giấc ngủ, lo âu kéo dài, stress công việc nặng bằng liệu pháp nhận thức hành vi (CBT) kết hợp phục hồi chức năng thần kinh tự chủ.",
        rating: 4.9,
        reviews: 148,
        price: "800.000đ",
        avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200"
    },
    {
        id: "prof-2",
        name: "ThS. Tâm lý học Lâm sàng Lê Thị Minh Thảo",
        specialty: "Trị liệu Tâm lý & Chánh niệm",
        credentials: "Thạc sĩ tâm lý Đại học Paris Descartes (Pháp) - 12 năm kinh nghiệm",
        bio: "Chuyên sâu về chánh niệm ứng dụng (MBSR), liệu pháp hành vi biện chứng (DBT) dành cho các bạn trẻ gặp khủng hoảng căn tính, áp lực học tập và các vấn đề gia đình.",
        rating: 4.8,
        reviews: 95,
        price: "600.000đ",
        avatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200"
    },
    {
        id: "prof-3",
        name: "Bác sĩ CKI Nguyễn Hồng Bách",
        specialty: "Tư vấn & Trị liệu Tâm lý Trực tuyến",
        credentials: "Viện trưởng Viện Tâm lý Giáo dục BrainCare - 18 năm kinh nghiệm",
        bio: "Hỗ trợ phục hồi tâm lý sau khủng hoảng, quản lý căng thẳng và định hướng tâm lý xã hội. Tận tâm lắng nghe và thiết lập phác đồ trị liệu cá nhân hóa chi tiết.",
        rating: 4.7,
        reviews: 112,
        price: "500.000đ",
        avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200"
    }
];

const THERAPY_LIBRARY = [
    {
        id: "th-1",
        title: "Kỹ thuật Thở hộp (Box Breathing)",
        description: "Phương pháp hít thở chuẩn quân đội giúp hạ cortisol, bình ổn nhịp tim và tái tập trung tâm trí trong vòng 3 phút.",
        type: "Breathing",
        duration: 5,
        difficulty: "Dễ",
        tags: ["anxiety", "stress", "sleep"],
        is_premium: false
    },
    {
        id: "th-2",
        title: "Tái cấu trúc nhận thức (CBT)",
        description: "Bài tập nhận diện lỗi tư duy tự động, bẻ gãy chuỗi suy nghĩ thảm kịch hóa để tạo phản ứng hợp lý.",
        type: "CBT",
        duration: 15,
        difficulty: "Trung bình",
        tags: ["stress", "anxiety"],
        is_premium: false
    },
    {
        id: "th-3",
        title: "Thiền quét cơ thể (Body Scan)",
        description: "Buông bỏ căng thẳng cơ bắp tích tụ do ngồi làm việc nhiều giờ bằng việc chuyển di ý thức qua từng bộ phận.",
        type: "Mindfulness",
        duration: 10,
        difficulty: "Dễ",
        tags: ["stress", "sleep"],
        is_premium: false
    },
    {
        id: "th-4",
        title: "Phóng thích năng lượng tiêu cực (DBT)",
        description: "Liệu pháp giải tỏa cảm xúc tức thì bằng hoạt động đối phó thể chất lành mạnh khi cảm thấy tức giận hoặc quá tải.",
        type: "Mindfulness",
        duration: 8,
        difficulty: "Nâng cao",
        tags: ["anger", "stress"],
        is_premium: true
    }
];

const GAD7_QUESTIONS = [
    "Cảm thấy lo lắng, bồn chồn hoặc căng thẳng?",
    "Không thể kiểm soát hoặc ngừng lo lắng?",
    "Lo lắng quá nhiều về những điều khác nhau?",
    "Gặp khó khăn trong việc thư giãn?",
    "Cực kỳ bồn chồn đến mức khó ngồi yên?",
    "Dễ bị cáu gắt hoặc bực mình?",
    "Sợ hãi như thể có điều gì tồi tệ sắp xảy ra?"
];

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    initDatabase();
    initAppRouting();
    initTheme();
    initJournalForm();
    initWearableSync();
    initTherapyLibrary();
    initCbtTool();
    initProfessionalList();
    initAssessment();
    
    // Draw initial chart
    setTimeout(() => {
        renderHealthChart();
    }, 100);

    // Initial Lucide Icons init
    if (window.lucide) {
        window.lucide.createIcons();
    }
});

// --- LocalStorage & Database Management ---
function initDatabase() {
    // User profile loading
    const cachedUser = localStorage.getItem("auramind_user");
    if (cachedUser) {
        state.user = JSON.parse(cachedUser);
    } else {
        localStorage.setItem("auramind_user", JSON.stringify(state.user));
    }
    
    // Journals loading
    const cachedJournals = localStorage.getItem("auramind_journals");
    if (cachedJournals) {
        state.journals = JSON.parse(cachedJournals);
    } else {
        state.journals = DEFAULT_JOURNALS;
        localStorage.setItem("auramind_journals", JSON.stringify(state.journals));
    }
    
    // Wearable data history loading
    const cachedWearable = localStorage.getItem("auramind_wearable");
    if (cachedWearable) {
        state.wearableHistory = JSON.parse(cachedWearable);
    } else {
        state.wearableHistory = DEFAULT_WEARABLE_DATA;
        localStorage.setItem("auramind_wearable", JSON.stringify(state.wearableHistory));
    }

    // Load appointments
    const cachedAppointments = localStorage.getItem("auramind_appointments");
    if (cachedAppointments) {
        state.appointments = JSON.parse(cachedAppointments);
    }

    // Refresh UI values based on loaded DB
    updateProfileWidget();
    updateDashboardOverview();
}

function saveState(key) {
    localStorage.setItem(`auramind_${key}`, JSON.stringify(state[key]));
}

// --- App Routing (Tabs) ---
function initAppRouting() {
    const navItems = document.querySelectorAll(".nav-item");
    const screens = document.querySelectorAll(".tab-screen");
    
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetTab = item.getAttribute("data-tab");
            
            // Toggle active nav class
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");
            
            // Toggle active screen class
            screens.forEach(screen => screen.classList.remove("active"));
            const targetScreen = document.getElementById(`screen-${targetTab}`);
            if (targetScreen) {
                targetScreen.classList.add("active");
            }
            
            // Customize page title and headers dynamically
            handleHeaderTexts(targetTab);

            // Redraw charts if dashboard is selected
            if (targetTab === 'dashboard') {
                setTimeout(renderHealthChart, 100);
            }
        });
    });
}

function handleHeaderTexts(tabName) {
    const pageTitle = document.getElementById("page-title");
    const pageSubtitle = document.getElementById("page-subtitle");
    
    switch (tabName) {
        case "dashboard":
            pageTitle.innerText = `Chào buổi sáng, ${state.user.name}`;
            updateDashboardOverview(); // recalculate dynamic messages
            break;
        case "journal":
            pageTitle.innerText = "Nhật ký tâm trạng & cảm xúc";
            pageSubtitle.innerText = "Ghi chép giúp giải phóng suy nghĩ tiêu cực và nuôi dưỡng chánh niệm.";
            renderJournalHistory();
            break;
        case "wearable":
            pageTitle.innerText = "Đồng bộ hóa thiết bị đeo";
            pageSubtitle.innerText = "Kết nối dữ liệu thể chất để AI chẩn đoán toàn diện.";
            break;
        case "therapy":
            pageTitle.innerText = "Thư viện Trị liệu & Bài tập";
            pageSubtitle.innerText = "Lựa chọn các bài tập hít thở và các phiên CBT trị liệu khoa học.";
            break;
        case "chatbot":
            pageTitle.innerText = "Trò chuyện cùng trợ lý Aura";
            pageSubtitle.innerText = "Aura lắng nghe, chia sẻ và gợi ý các kỹ thuật bình ổn tâm lý tức thì.";
            break;
        case "vr-space":
            pageTitle.innerText = "Không gian thư giãn 3D VR";
            pageSubtitle.innerText = "Đắm chìm vào môi trường thiền định tĩnh lặng được cá nhân hóa.";
            break;
        case "professionals":
            pageTitle.innerText = "Kết nối mạng lưới Chuyên gia";
            pageSubtitle.innerText = "Nhận sự hỗ trợ y tế chuyên sâu từ các Tiến sĩ, Bác sĩ tâm lý uy tín.";
            break;
    }
}

// --- Theme Management ---
function initTheme() {
    const themeBtn = document.getElementById("theme-toggle");
    const sunIcon = themeBtn.querySelector(".sun-icon");
    const moonIcon = themeBtn.querySelector(".moon-icon");
    const themeText = document.getElementById("theme-text");
    
    // Check saved theme
    const savedTheme = localStorage.getItem("auramind_theme") || "dark";
    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
        sunIcon.classList.add("hidden");
        moonIcon.classList.remove("hidden");
        themeText.innerText = "Chế độ sáng";
    }

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const isLight = document.body.classList.contains("light-theme");
        
        localStorage.setItem("auramind_theme", isLight ? "light" : "dark");
        
        if (isLight) {
            sunIcon.classList.add("hidden");
            moonIcon.classList.remove("hidden");
            themeText.innerText = "Chế độ sáng";
        } else {
            sunIcon.classList.remove("hidden");
            moonIcon.classList.add("hidden");
            themeText.innerText = "Chế độ tối";
        }
        
        // Redraw chart to match new grid colors
        renderHealthChart();
    });
}

// --- Gamification & Profile Updates ---
function updateProfileWidget() {
    document.getElementById("profile-widget-name").innerText = state.user.name;
    document.getElementById("user-level-badge").innerText = `Cấp ${state.user.level}`;
    document.getElementById("user-xp-text").innerText = `${state.user.xp} / ${state.user.xpMax} XP`;
    document.getElementById("user-xp-bar").style.width = `${(state.user.xp / state.user.xpMax) * 100}%`;
    document.getElementById("quick-badges").innerText = `${state.user.badges.length} / 8`;
}

function gainXP(amount) {
    state.user.xp += amount;
    if (state.user.xp >= state.user.xpMax) {
        state.user.level += 1;
        state.user.xp -= state.user.xpMax;
        state.user.xpMax = Math.round(state.user.xpMax * 1.25);
        showNotification(`Chúc mừng! Bạn đã tăng lên Cấp ${state.user.level}!`, "success");
    }
    saveState("user");
    updateProfileWidget();
}

function awardBadge(badgeId, badgeName) {
    if (!state.user.badges.includes(badgeId)) {
        state.user.badges.push(badgeId);
        saveState("user");
        updateProfileWidget();
        showNotification(`Bạn đạt được Huy hiệu mới: [${badgeName}] 🎉`, "success");
    }
}

// Custom simple notification toast
function showNotification(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
        <div class="toast-body">
            <span class="toast-text">${message}</span>
        </div>
    `;
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add("show"), 10);
    // Remove
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// Add custom style dynamically for Toast Notification to keep styles.css clean
const style = document.createElement('style');
style.innerHTML = `
.toast-notification {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background: rgba(30, 41, 59, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #fff;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(12px);
    z-index: 2000;
    transform: translateY(100px);
    opacity: 0;
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease;
}
.toast-notification.show {
    transform: translateY(0);
    opacity: 1;
}
.toast-notification.success {
    border-color: var(--color-teal);
    background: rgba(13, 148, 136, 0.95);
}
.toast-notification.error {
    border-color: var(--color-red);
    background: rgba(220, 38, 38, 0.95);
}
`;
document.head.appendChild(style);

// --- Dashboard Logic & AI Recommendations ---
function updateDashboardOverview() {
    const lastWearable = state.wearableHistory[state.wearableHistory.length - 1];
    
    // Heart rate overview update
    document.getElementById("quick-hr").innerText = lastWearable ? `${lastWearable.hr} bpm` : "72 bpm";
    document.getElementById("quick-sleep").innerText = lastWearable ? `${lastWearable.sleep} giờ` : "7.5 giờ";
    
    // Calculate custom Peace Index (Health Score)
    // Peace Index formula combines Sleep duration (weight 30%), HRV (weight 40%), Mood Score from journals (weight 30%)
    let sleepFactor = lastWearable ? Math.min((lastWearable.sleep / 8) * 100, 100) : 90;
    let hrvFactor = lastWearable ? Math.min((lastWearable.hrv / 80) * 100, 100) : 80;
    
    let lastMoodScore = 7;
    if (state.journals.length > 0) {
        lastMoodScore = state.journals[state.journals.length - 1].emotion_score;
    }
    let moodFactor = (lastMoodScore / 10) * 100;
    
    let peaceIndex = Math.round((sleepFactor * 0.3) + (hrvFactor * 0.4) + (moodFactor * 0.3));
    
    document.getElementById("dashboard-health-score").innerText = peaceIndex;
    
    // Update gauge circle offset
    const gaugeFill = document.getElementById("dashboard-health-gauge");
    const radius = 40;
    const circumference = 2 * Math.PI * radius; // 251.2
    const offset = circumference - (peaceIndex / 100) * circumference;
    gaugeFill.style.strokeDashoffset = offset;
    
    // Dynamic Stress Tag & Insights
    const stressBadge = document.getElementById("dashboard-stress-level");
    const insightsList = document.getElementById("dashboard-insights");
    
    let stressLevel = "Thấp";
    let stressColorClass = "badge-status-green";
    
    if (lastWearable) {
        if (lastWearable.stress > 65) {
            stressLevel = "Cao ⚠️";
            stressColorClass = "badge-status-red";
        } else if (lastWearable.stress > 40) {
            stressLevel = "Trung bình";
            stressColorClass = "badge-status-yellow";
        }
    }
    
    stressBadge.innerText = `Mức Stress: ${stressLevel}`;
    stressBadge.className = stressColorClass;
    
    // Stress Badge Style Helper
    if (stressColorClass === "badge-status-red") {
        stressBadge.style.background = "rgba(239, 68, 68, 0.15)";
        stressBadge.style.borderColor = "rgba(239, 68, 68, 0.25)";
        stressBadge.style.color = "var(--color-red)";
    } else if (stressColorClass === "badge-status-yellow") {
        stressBadge.style.background = "rgba(245, 158, 11, 0.15)";
        stressBadge.style.borderColor = "rgba(245, 158, 11, 0.25)";
        stressBadge.style.color = "var(--color-yellow)";
    } else {
        stressBadge.style.background = "rgba(45, 212, 191, 0.15)";
        stressBadge.style.borderColor = "rgba(45, 212, 191, 0.25)";
        stressBadge.style.color = "var(--color-teal)";
    }
    
    // Render dynamic insights
    insightsList.innerHTML = "";
    const insights = generateInsights(peaceIndex, lastWearable, lastMoodScore);
    insights.forEach(ins => {
        const li = document.createElement("li");
        li.innerText = ins;
        insightsList.appendChild(li);
    });

    // Populate recommendations
    populateRecommendations(lastWearable, lastMoodScore);
}

// Add quick class for yellow badge if needed
const additionalGlobalStyles = document.createElement('style');
additionalGlobalStyles.innerHTML = `
.badge-status-yellow {
    background: rgba(245, 158, 11, 0.15);
    border: 1px solid rgba(245, 158, 11, 0.25);
    color: var(--color-yellow);
    padding: 4px 10px;
    border-radius: var(--border-radius-full);
    font-size: 0.75rem;
    font-weight: 600;
}
.badge-status-red {
    background: rgba(239, 68, 68, 0.15);
    border: 1px solid rgba(239, 68, 68, 0.25);
    color: var(--color-red);
    padding: 4px 10px;
    border-radius: var(--border-radius-full);
    font-size: 0.75rem;
    font-weight: 600;
}
`;
document.head.appendChild(additionalGlobalStyles);

function generateInsights(peaceIndex, lastWearable, lastMoodScore) {
    let list = [];
    if (peaceIndex >= 75) {
        list.push("Chỉ số Bình yên của bạn đang rất cao. Hệ thần kinh tự chủ hoạt động hài hòa.");
    } else if (peaceIndex >= 50) {
        list.push("Sức khỏe tinh thần của bạn ở mức trung bình. Hãy chú ý thư giãn giữa các giờ làm việc.");
    } else {
        list.push("Cảnh báo AI: Chỉ số Bình yên xuống thấp. Hãy kích hoạt chế độ tự chăm sóc khẩn cấp.");
    }
    
    if (lastWearable) {
        if (lastWearable.sleep < 6) {
            list.push(`Thời lượng ngủ đêm qua khá ngắn (${lastWearable.sleep}h). Đây là nguyên nhân chính làm stress tăng.`);
        } else {
            list.push(`Giấc ngủ ổn định (${lastWearable.sleep}h) hỗ trợ hồi phục trí não rất tốt.`);
        }
        if (lastWearable.hrv < 50) {
            list.push(`Chỉ số HRV thấp (${lastWearable.hrv}ms) báo hiệu cơ thể đang mệt mỏi vật lý.`);
        }
    }
    
    if (lastMoodScore <= 4) {
        list.push("Nhật ký gần nhất phản ánh cảm xúc tiêu cực. Bạn nên thực hành viết bộc lộ hoặc CBT.");
    }
    
    return list;
}

function populateRecommendations(lastWearable, lastMoodScore) {
    const container = document.getElementById("dashboard-recommendations");
    container.innerHTML = "";
    
    let recs = [];
    
    // Add logic-driven recommendations based on wearable health factors
    if (lastWearable && lastWearable.stress > 60) {
        recs.push({
            title: "Tập thở Box Breathing",
            desc: "Phát hiện stress tăng cao. Kỹ thuật thở Hộp 4-4-4 sẽ làm dịu tim lập tức.",
            icon: "wind",
            iconColor: "teal",
            action: () => triggerExerciseTab("breathing")
        });
    }
    
    if (lastMoodScore <= 5) {
        recs.push({
            title: "Viết bảng nhận thức CBT",
            desc: "Bẻ gãy tư duy thảm kịch hóa từ các sự kiện trong ngày bằng bài tập CBT.",
            icon: "scroll-text",
            iconColor: "violet",
            action: () => triggerExerciseTab("cbt")
        });
    }
    
    // General default recommendations to ensure there are always at least two
    recs.push({
        title: "Thiền quét cơ thể",
        desc: "Bài tập 10 phút giúp thả lỏng cơ bắp và dễ chìm vào giấc ngủ sâu.",
        icon: "brain-circuit",
        iconColor: "violet",
        action: () => triggerExerciseTab("mindfulness")
    });
    
    recs.push({
        title: "Không gian VR Hoàng hôn",
        desc: "Dành 3 phút ngắm hồ nước hoàng hôn để giảm tải hoạt động sóng não.",
        icon: "glasses",
        iconColor: "teal",
        action: () => {
            const navItem = document.querySelector('[data-tab="vr-space"]');
            if (navItem) navItem.click();
        }
    });
    
    recs.slice(0, 3).forEach(rec => {
        const div = document.createElement("div");
        div.className = "recommendation-item";
        div.innerHTML = `
            <div class="rec-icon ${rec.iconColor === 'teal' ? 'teal' : ''}">
                <i data-lucide="${rec.icon}"></i>
            </div>
            <div class="rec-info">
                <h4>${rec.title}</h4>
                <p>${rec.desc}</p>
            </div>
        `;
        div.addEventListener("click", rec.action);
        container.appendChild(div);
    });
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function triggerExerciseTab(type) {
    // Navigate to therapy screen
    const navItem = document.querySelector('[data-tab="therapy"]');
    if (navItem) {
        navItem.click();
    }
    
    // Toggle active category or panel in therapy screen
    setTimeout(() => {
        const catBtn = document.querySelector(`.category-tabs [data-category="${type}"]`);
        if (catBtn) {
            catBtn.click();
        }
        
        // Open the side exercise guide
        const breathingPanel = document.getElementById("exercise-breathing-player");
        const cbtPanel = document.getElementById("exercise-cbt-tool");
        
        if (type === 'breathing') {
            breathingPanel.classList.add("active-panel");
            breathingPanel.classList.remove("hidden");
            cbtPanel.classList.add("hidden");
            cbtPanel.classList.remove("active-panel");
        } else if (type === 'cbt') {
            cbtPanel.classList.add("active-panel");
            cbtPanel.classList.remove("hidden");
            breathingPanel.classList.add("hidden");
            breathingPanel.classList.remove("active-panel");
        }
    }, 120);
}

// --- Canvas Charting System (No external libraries needed, highly performant & styled) ---
window.switchChart = function(type) {
    state.currentChartType = type;
    
    // Toggle pills state
    const buttons = document.querySelectorAll(".chart-controls button");
    buttons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.innerText.includes("Tâm trạng") && type === 'mood') btn.classList.add("active");
        if (btn.innerText.includes("Stress") && type === 'stress') btn.classList.add("active");
    });
    
    renderHealthChart();
}

function renderHealthChart() {
    const canvas = document.getElementById("health-chart");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const isLightTheme = document.body.classList.contains("light-theme");
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 45;
    
    // Chart grid styling colors
    const gridColor = isLightTheme ? "rgba(0, 0, 0, 0.05)" : "rgba(255, 255, 255, 0.04)";
    const axisTextColor = isLightTheme ? "#475569" : "#94a3b8";
    
    // Draw horizontal grid lines (4 lines)
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.fillStyle = axisTextColor;
    ctx.font = "10px sans-serif";
    ctx.textAlign = "right";
    
    for (let i = 0; i <= 4; i++) {
        let y = padding + (i * (height - 2 * padding) / 4);
        let val = 100 - (i * 25);
        if (state.currentChartType === 'mood') {
            // Mood is scale 1-10
            val = 10 - (i * 2.5);
        }
        
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
        
        ctx.fillText(val, padding - 10, y + 3);
    }
    
    // Gather values
    const dataPoints = state.wearableHistory;
    const totalPoints = dataPoints.length;
    
    ctx.textAlign = "center";
    
    // Render dates along bottom axis
    dataPoints.forEach((pt, index) => {
        let x = padding + (index * (width - 2 * padding) / (totalPoints - 1));
        ctx.fillText(pt.date, x, height - padding + 20);
    });
    
    // Determine path points
    let points = [];
    dataPoints.forEach((pt, index) => {
        let x = padding + (index * (width - 2 * padding) / (totalPoints - 1));
        let val = pt.stress; // Stress default scale 0-100
        let maxVal = 100;
        
        if (state.currentChartType === 'mood') {
            // Find mood for this day or fallback to simulated mood correlating inversely with stress
            // e.g. mood = 10 - (stress / 10) + noise
            let simulatedMood = 10 - (pt.stress / 10);
            val = simulatedMood;
            maxVal = 10;
        }
        
        let y = height - padding - ((val / maxVal) * (height - 2 * padding));
        points.push({ x, y });
    });
    
    // Draw smooth cubic spline line and gradient under the curve
    if (points.length > 0) {
        const primaryColor = state.currentChartType === 'mood' ? "hsl(174, 75%, 45%)" : "hsl(263, 75%, 68%)";
        const primaryGlow = state.currentChartType === 'mood' ? "rgba(45, 212, 191, 0.2)" : "rgba(167, 139, 250, 0.2)";
        
        // Draw Gradient Area first
        const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
        gradient.addColorStop(0, primaryGlow);
        gradient.addColorStop(1, "transparent");
        
        ctx.beginPath();
        ctx.moveTo(points[0].x, height - padding);
        ctx.lineTo(points[0].x, points[0].y);
        
        // Curve drawing
        for (let i = 0; i < points.length - 1; i++) {
            let cpX1 = points[i].x + (points[i+1].x - points[i].x) / 2;
            let cpY1 = points[i].y;
            let cpX2 = points[i].x + (points[i+1].x - points[i].x) / 2;
            let cpY2 = points[i+1].y;
            ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, points[i+1].x, points[i+1].y);
        }
        
        ctx.lineTo(points[points.length - 1].x, height - padding);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Draw neon stroke line
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 0; i < points.length - 1; i++) {
            let cpX1 = points[i].x + (points[i+1].x - points[i].x) / 2;
            let cpY1 = points[i].y;
            let cpX2 = points[i].x + (points[i+1].x - points[i].x) / 2;
            let cpY2 = points[i+1].y;
            ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, points[i+1].x, points[i+1].y);
        }
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 3.5;
        ctx.shadowColor = primaryColor;
        ctx.shadowBlur = 10;
        ctx.stroke();
        
        // Reset shadow
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
        
        // Draw dots at checkpoints
        points.forEach((pt) => {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 5, 0, 2 * Math.PI);
            ctx.fillStyle = isLightTheme ? "#ffffff" : "#0f172a";
            ctx.fill();
            ctx.strokeStyle = primaryColor;
            ctx.lineWidth = 2.5;
            ctx.stroke();
        });
    }
}

// --- Journaling & Sentiment Analysis Logic ---
function initJournalForm() {
    const journalForm = document.getElementById("journal-form");
    const emotionSlider = document.getElementById("emotion-score");
    const scoreVal = document.getElementById("val-score");
    const emojiDisplay = document.getElementById("slider-emoji");
    const tagPills = document.querySelectorAll("#tag-pool .tag-pill");
    const triggerPills = document.querySelectorAll("#trigger-pool .tag-pill");
    
    // Emoji mappings based on score 1-10
    const emojis = ["😢", "😭", "😔", "😕", "😐", "🙂", "😊", "😀", "😁", "😇"];
    
    emotionSlider.addEventListener("input", (e) => {
        const val = e.target.value;
        scoreVal.innerText = val;
        emojiDisplay.innerText = emojis[val - 1];
    });

    // Tag pills click handlers
    const togglePill = (pills) => {
        pills.forEach(pill => {
            pill.addEventListener("click", () => {
                pill.classList.toggle("selected");
            });
        });
    };
    
    togglePill(tagPills);
    togglePill(triggerPills);

    journalForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const entryType = journalForm.querySelector('input[name="entry_type"]:checked').value;
        const score = parseInt(emotionSlider.value);
        const content = document.getElementById("journal-content").value.trim();
        
        // Gather selected tags & triggers
        const selectedTags = Array.from(document.querySelectorAll("#tag-pool .tag-pill.selected")).map(p => p.getAttribute("data-val"));
        const selectedTriggers = Array.from(document.querySelectorAll("#trigger-pool .tag-pill.selected")).map(p => p.getAttribute("data-val"));
        
        // Perform NLP Mock Sentiment Analysis
        const sentiment = mockNLPAnalysis(content);
        
        // Check for Crisis triggers
        const hasCrisis = checkForCrisis(content);
        
        const newJournal = {
            id: "j-" + Date.now(),
            entry_type: entryType,
            content: content,
            emotion_score: score,
            sentiment: sentiment,
            triggers: selectedTriggers,
            tags: selectedTags,
            created_at: new Date().toISOString()
        };
        
        // Prepend to journals list
        state.journals.unshift(newJournal);
        saveState("journals");
        
        // Update UI
        renderJournalHistory();
        updateDashboardOverview();
        
        // Reset Form & Selected Pills
        journalForm.reset();
        document.querySelectorAll(".tag-pill.selected").forEach(p => p.classList.remove("selected"));
        emotionSlider.value = 7;
        scoreVal.innerText = "7";
        emojiDisplay.innerText = "😊";
        
        // Gain Gamification XP
        gainXP(100);
        awardBadge("scribe", "Ký sự gia");
        
        if (hasCrisis) {
            triggerCrisisAlert();
        } else {
            showNotification("Đã lưu nhật ký & hoàn tất phân tích cảm xúc AI!", "success");
        }
    });
}

function mockNLPAnalysis(text) {
    const positiveWords = ["vui", "bình yên", "hạnh phúc", "khỏe", "tuyệt vời", "thư giãn", "ổn", "thành công", "yêu", "tốt", "hi vọng"];
    const negativeWords = ["buồn", "chán", "mệt", "lo", "sợ", "căng thẳng", "stress", "áp lực", "tệ", "khó chịu", "cô đơn", "khóc", "thất bại"];
    
    let posCount = 0;
    let negCount = 0;
    
    const lowerText = text.toLowerCase();
    
    positiveWords.forEach(w => {
        if (lowerText.includes(w)) posCount++;
    });
    
    negativeWords.forEach(w => {
        if (lowerText.includes(w)) negCount++;
    });
    
    if (posCount > negCount) return "positive";
    if (negCount > posCount) return "negative";
    return "neutral";
}

function checkForCrisis(text) {
    const crisisKeywords = ["tự tử", "muốn chết", "bế tắc", "kiệt sức", "tự hại", "chết", "suicide", "uống thuốc tự vẫn"];
    const lowerText = text.toLowerCase();
    
    return crisisKeywords.some(keyword => lowerText.includes(keyword));
}

function triggerCrisisAlert() {
    const bar = document.getElementById("crisis-alert-bar");
    if (bar) {
        bar.classList.remove("hidden");
    }
    showNotification("CẢNH BÁO: AI phát hiện dấu hiệu khủng hoảng tâm lý cực độ!", "error");
}

window.closeCrisisAlert = function() {
    const bar = document.getElementById("crisis-alert-bar");
    if (bar) {
        bar.classList.add("hidden");
    }
};

function renderJournalHistory() {
    const listContainer = document.getElementById("journal-history-list");
    if (!listContainer) return;
    
    listContainer.innerHTML = "";
    
    if (state.journals.length === 0) {
        listContainer.innerHTML = `<p class="text-sm text-muted text-center py-8">Chưa có nhật ký nào được lưu. Hãy viết nhật ký đầu tiên của bạn!</p>`;
        return;
    }
    
    state.journals.forEach(journal => {
        const card = document.createElement("div");
        card.className = "journal-card";
        
        const dateObj = new Date(journal.created_at);
        const dateStr = dateObj.toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute:'2-digit' });
        
        let sentimentText = "Trung tính";
        let sentimentClass = "neutral";
        
        if (journal.sentiment === 'positive') {
            sentimentText = "Tích cực";
            sentimentClass = "positive";
        } else if (journal.sentiment === 'negative') {
            sentimentText = "Tiêu cực";
            sentimentClass = "negative";
        }
        
        const typeIcon = journal.entry_type === 'emotion' ? 'smile' : 'zap';
        
        let tagsHtml = journal.tags.map(t => `<span class="mini-tag">${t}</span>`).join('');
        let triggersHtml = journal.triggers.map(tr => `<span class="mini-tag text-teal">${tr}</span>`).join('');
        
        card.innerHTML = `
            <div class="journal-card-header">
                <div class="journal-meta-left">
                    <span class="mood-badge-dot" title="Mood score: ${journal.emotion_score}/10">${journal.emotion_score}</span>
                    <span class="journal-date">${dateStr}</span>
                </div>
                <span class="ai-sentiment-badge ${sentimentClass}">AI: ${sentimentText}</span>
            </div>
            <p class="journal-body-text">${journal.content}</p>
            <div class="journal-card-footer">
                <div class="journal-tags-wrap">
                    ${tagsHtml}
                    ${triggersHtml}
                </div>
                <button class="btn-delete-journal" onclick="deleteJournal('${journal.id}')" title="Xóa nhật ký">
                    <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                </button>
            </div>
        `;
        listContainer.appendChild(card);
    });
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

window.deleteJournal = function(id) {
    if (confirm("Bạn có chắc chắn muốn xóa bài nhật ký này?")) {
        state.journals = state.journals.filter(j => j.id !== id);
        saveState("journals");
        renderJournalHistory();
        updateDashboardOverview();
        showNotification("Đã xóa nhật ký.", "info");
    }
};

window.clearAllJournals = function() {
    if (confirm("CẢNH BÁO: Bạn sẽ xóa toàn bộ lịch sử nhật ký. Hành động này không thể hoàn tác!")) {
        state.journals = [];
        saveState("journals");
        renderJournalHistory();
        updateDashboardOverview();
        showNotification("Đã xóa toàn bộ lịch sử.", "info");
    }
};

// --- Wearable Sync Simulation ---
function initWearableSync() {
    const syncBtn = document.getElementById("btn-sync-wearable");
    const deviceCards = document.querySelectorAll(".device-card");
    const syncLoading = document.getElementById("sync-loading");
    
    deviceCards.forEach(card => {
        card.addEventListener("click", () => {
            deviceCards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            
            const devName = card.querySelector("h4").innerText;
            showNotification(`Đã chuyển đổi thiết bị mặc định sang ${devName}`, "info");
        });
    });

    syncBtn.addEventListener("click", () => {
        syncLoading.classList.remove("hidden");
        
        // Simulating wearable API OAuth and payload download
        const loadingTexts = [
            "Đang thiết lập cổng kết nối OAuth bảo mật...",
            "Đang truy xuất gói dữ liệu nhịp tim thời gian thực...",
            "Đang tải cấu trúc giấc ngủ EEG và phân tích HRV...",
            "Đang đồng bộ cơ sở dữ liệu sức khỏe..."
        ];
        
        const textDisplay = syncLoading.querySelector(".sync-loading-text");
        let step = 0;
        
        const textInterval = setInterval(() => {
            step++;
            if (loadingTexts[step]) {
                textDisplay.innerText = loadingTexts[step];
            }
        }, 1000);
        
        setTimeout(() => {
            clearInterval(textInterval);
            syncLoading.classList.add("hidden");
            
            // Generate mock synced metrics
            const hr = Math.round(62 + Math.random() * 25);
            const sleep = parseFloat((6.0 + Math.random() * 2.5).toFixed(1));
            const steps = Math.round(5000 + Math.random() * 6000);
            const hrv = Math.round(45 + Math.random() * 35);
            const stress = Math.round(20 + Math.random() * 65);
            
            // Add new synchronized data to our history array
            const days = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ Nhật"];
            const currentDay = days[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];
            
            // Update last day or push new
            const lastData = state.wearableHistory[state.wearableHistory.length - 1];
            if (lastData && lastData.date === currentDay) {
                lastData.hr = hr;
                lastData.sleep = sleep;
                lastData.steps = steps;
                lastData.hrv = hrv;
                lastData.stress = stress;
            } else {
                state.wearableHistory.push({ date: currentDay, hr, sleep, steps, hrv, stress });
                if (state.wearableHistory.length > 7) {
                    state.wearableHistory.shift(); // keep 7 days rolling
                }
            }
            
            saveState("wearableHistory");
            
            // Update Wearable screen displays
            document.getElementById("val-hrv").innerText = hrv;
            document.getElementById("val-deepsleep").innerText = (sleep * 0.28).toFixed(1);
            document.getElementById("val-steps").innerText = steps.toLocaleString();
            document.getElementById("val-restinghr").innerText = Math.round(hr * 0.85);
            
            // Update sync meta timestamp
            const now = new Date();
            const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
            document.getElementById("last-sync-time").innerText = `Hôm nay, lúc ${timeStr}`;
            
            // Update general application state
            updateDashboardOverview();
            
            // Gain Gamification XP
            gainXP(50);
            awardBadge("sync_master", "Kết nối vũ trụ");
            
            showNotification("Đồng bộ hóa dữ liệu Garmin thành công!", "success");
        }, 4000);
    });
}

// --- Therapy & Exercises Library ---
function initTherapyLibrary() {
    const grid = document.getElementById("therapy-library-grid");
    const categoryBtns = document.querySelectorAll(".category-tabs .btn-pill");
    
    const renderLibrary = (category) => {
        grid.innerHTML = "";
        
        let filtered = THERAPY_LIBRARY;
        if (category !== "all") {
            filtered = THERAPY_LIBRARY.filter(t => t.type.toLowerCase() === category);
        }
        
        filtered.forEach(item => {
            const card = document.createElement("div");
            card.className = "therapy-card";
            
            const isPremiumTag = item.is_premium ? `<span class="badge-status-yellow text-xs">Premium</span>` : "";
            
            card.innerHTML = `
                <div class="therapy-card-meta">
                    <span class="therapy-type-tag ${item.type.toLowerCase()}">${item.type}</span>
                    <span class="therapy-difficulty">Độ khó: ${item.difficulty}</span>
                </div>
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div class="therapy-card-footer">
                    <span class="therapy-duration"><i data-lucide="clock"></i> ${item.duration} phút</span>
                    ${isPremiumTag}
                    <button class="btn-start-therapy" onclick="startExercise('${item.type.toLowerCase()}')">Thực hành</button>
                </div>
            `;
            grid.appendChild(card);
        });
        
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    categoryBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            categoryBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const cat = btn.getAttribute("data-category");
            renderLibrary(cat);
        });
    });
    
    // Initial load
    renderLibrary("all");
}

window.startExercise = function(type) {
    if (type === 'breathing') {
        triggerExerciseTab('breathing');
        showNotification("Đã mở trình dẫn thở Box Breathing ở panel bên phải.", "info");
    } else if (type === 'cbt') {
        triggerExerciseTab('cbt');
        showNotification("Đã mở Bảng suy nghĩ CBT trị liệu ở panel bên phải.", "info");
    } else {
        showNotification("Tính năng thiền âm thanh đang được tải xuống...", "info");
    }
};

// --- CBT Thought Record Tool Logic ---
function initCbtTool() {
    const cbtForm = document.getElementById("cbt-thought-form");
    const steps = cbtForm.querySelectorAll(".cbt-step");
    const nextBtns = cbtForm.querySelectorAll(".btn-cbt-next");
    
    nextBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const currentStep = btn.closest(".cbt-step");
            const stepNum = parseInt(currentStep.getAttribute("data-step"));
            
            // Simple validation: check if current textarea has content
            const textarea = currentStep.querySelector("textarea");
            if (textarea && textarea.value.trim() === "") {
                textarea.style.borderColor = "var(--color-red)";
                showNotification("Vui lòng ghi thông tin trước khi tiếp tục.", "error");
                return;
            } else if (textarea) {
                textarea.style.borderColor = "var(--card-border)";
            }
            
            // Advance to next step
            currentStep.classList.remove("active");
            const nextStep = cbtForm.querySelector(`[data-step="${stepNum + 1}"]`);
            if (nextStep) {
                nextStep.classList.add("active");
            }
        });
    });

    cbtForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const situation = document.getElementById("cbt-situation").value.trim();
        const automaticThought = document.getElementById("cbt-thought").value.trim();
        const response = document.getElementById("cbt-response").value.trim();
        
        const selectedDistortions = Array.from(cbtForm.querySelectorAll('input[name="distortion"]:checked')).map(c => c.value);
        
        if (selectedDistortions.length === 0) {
            showNotification("Vui lòng chọn ít nhất một biến dạng nhận thức.", "error");
            return;
        }

        // Processing success and adding to gamification
        gainXP(150);
        awardBadge("cbt_master", "Chiến binh CBT");
        
        // Reset form steps
        steps.forEach(s => s.classList.remove("active"));
        steps[0].classList.add("active");
        cbtForm.reset();
        
        // Custom Alert popup with AI Feedback
        alert(`🎉 Chúc mừng! Bạn đã hoàn thành Bài tập Tái cấu trúc nhận thức CBT!
        
[Phân tích AI từ AuraMind]:
- Lỗi biến dạng nhận diện: "${selectedDistortions.join(', ')}".
- Đánh giá phản hồi thực tế của bạn: Phản hồi của bạn rất khách quan và có tính hỗ trợ nhận thức tích cực. Điều này đã bẻ gãy suy nghĩ thảm kịch hóa tự động.
- Bạn nhận được +150 XP và một phần thưởng sức khỏe tinh thần!`);

        showNotification("CBT Thought Record saved. Check your statistics.", "success");
    });
}

// --- Professional Directory Connection ---
function initProfessionalList() {
    const listContainer = document.getElementById("professionals-list");
    if (!listContainer) return;
    
    listContainer.innerHTML = "";
    
    MOCK_PROFESSIONALS.forEach(prof => {
        const div = document.createElement("div");
        div.className = "prof-card";
        div.innerHTML = `
            <img src="${prof.avatar}" alt="${prof.name}" class="prof-avatar">
            <div class="prof-details">
                <h4>${prof.name}</h4>
                <div class="prof-specialty">${prof.specialty}</div>
                <p class="prof-bio">${prof.credentials}. ${prof.bio}</p>
                <div class="prof-footer-row">
                    <span class="prof-rating">
                        <i data-lucide="star" style="fill: var(--color-yellow);"></i> ${prof.rating} (${prof.reviews} đánh giá)
                    </span>
                    <button class="btn-book-prof" onclick="openBookingModal('${prof.id}')">Đặt lịch hẹn</button>
                </div>
            </div>
        `;
        listContainer.appendChild(div);
    });
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

window.openBookingModal = function(id) {
    const modal = document.getElementById("booking-modal");
    const prof = MOCK_PROFESSIONALS.find(p => p.id === id);
    
    if (!prof) return;
    
    document.getElementById("booking-prof-id").value = prof.id;
    document.getElementById("booking-prof-name").innerText = prof.name;
    document.getElementById("booking-prof-specialty").innerText = prof.specialty;
    document.getElementById("booking-prof-avatar").src = prof.avatar;
    document.getElementById("booking-price").innerText = `${prof.price}`;
    
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById("booking-date").value = tomorrow.toISOString().split('T')[0];
    
    modal.classList.add("active");
};

window.closeBookingModal = function() {
    document.getElementById("booking-modal").classList.remove("active");
};

// Handle Booking Submission
document.getElementById("booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    
    const profId = document.getElementById("booking-prof-id").value;
    const date = document.getElementById("booking-date").value;
    const time = document.getElementById("booking-time").value;
    const notes = document.getElementById("booking-notes").value;
    
    const prof = MOCK_PROFESSIONALS.find(p => p.id === profId);
    
    const appointment = {
        id: "ap-" + Date.now(),
        professional: prof.name,
        date: date,
        time: time,
        notes: notes,
        price: prof.price,
        status: "confirmed"
    };
    
    if (!state.appointments) {
        state.appointments = [];
    }
    
    state.appointments.push(appointment);
    saveState("appointments");
    
    closeBookingModal();
    
    gainXP(50);
    
    alert(`📅 Đặt lịch thành công!
    
Chi tiết lịch hẹn:
- Chuyên gia: ${prof.name}
- Thời gian: ${time} ngày ${date}
- Hình thức: Tư vấn Video Call bảo mật trong ứng dụng
- Liên kết cuộc gọi sẽ hiển thị trước giờ hẹn 10 phút.`);
    
    showNotification("Đã lên lịch hẹn với chuyên gia.", "success");
});

// --- GAD-7 Assessment Logic ---
function initAssessment() {
    const container = document.getElementById("assessment-questions-container");
    if (!container) return;
    
    container.innerHTML = "";
    
    GAD7_QUESTIONS.forEach((q, idx) => {
        const div = document.createElement("div");
        div.className = "question-item";
        div.innerHTML = `
            <p class="question-text">${idx + 1}. ${q}</p>
            <div class="options-row">
                <label class="option-pill">
                    <input type="radio" name="gad-q-${idx}" value="0" required checked>
                    <span>Không ngày nào</span>
                </label>
                <label class="option-pill">
                    <input type="radio" name="gad-q-${idx}" value="1">
                    <span>Vài ngày</span>
                </label>
                <label class="option-pill">
                    <input type="radio" name="gad-q-${idx}" value="2">
                    <span>Hơn một nửa số ngày</span>
                </label>
                <label class="option-pill">
                    <input type="radio" name="gad-q-${idx}" value="3">
                    <span>Hầu như mỗi ngày</span>
                </label>
            </div>
        `;
        container.appendChild(div);
    });
}

window.openAssessmentModal = function() {
    document.getElementById("assessment-modal").classList.add("active");
};

window.closeAssessmentModal = function() {
    document.getElementById("assessment-modal").classList.remove("active");
};

document.getElementById("assessment-form").addEventListener("submit", (e) => {
    e.preventDefault();
    
    let totalScore = 0;
    for (let i = 0; i < GAD7_QUESTIONS.length; i++) {
        const selected = document.querySelector(`input[name="gad-q-${i}"]:checked`);
        if (selected) {
            totalScore += parseInt(selected.value);
        }
    }
    
    closeAssessmentModal();
    
    // Save assessment metadata
    state.profile.lastAssessmentScore = totalScore;
    state.profile.lastAssessmentAt = new Date().toISOString();
    saveState("profile");
    
    // Evaluate GAD-7 score
    let diagnosis = "";
    let actionTip = "";
    
    if (totalScore >= 15) {
        diagnosis = "Lo âu Nặng 🔴";
        actionTip = "Chúng tôi khuyến nghị bạn nên kết nối khẩn cấp với các Bác sĩ tâm lý để được chẩn đoán lâm sàng.";
        triggerCrisisAlert();
    } else if (totalScore >= 10) {
        diagnosis = "Lo âu Trung bình 🟡";
        actionTip = "Bạn nên thực hiện các bài tập CBT và thở hộp hàng ngày, kết hợp trao đổi trực tuyến với chuyên gia.";
    } else if (totalScore >= 5) {
        diagnosis = "Lo âu Nhẹ 🟢";
        actionTip = "Trạng thái tương đối ổn định. Tiếp tục thực hành chánh niệm để duy trì cân bằng.";
    } else {
        diagnosis = "Không có biểu hiện lo âu 🟢";
        actionTip = "Tuyệt vời! Bạn đang kiểm soát trạng thái tinh thần rất tốt.";
    }
    
    alert(`📊 Kết quả Đánh giá Thường niên (Thang GAD-7)
    
- Tổng điểm: ${totalScore} / 21
- Trạng thái chẩn đoán: ${diagnosis}
- Lời khuyên AI: ${actionTip}`);
    
    gainXP(100);
});
