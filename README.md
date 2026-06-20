# AuraMind - Nền tảng Trị liệu Sức khỏe Tâm thần AI Cá nhân hóa & Tương tác

Nguyên mẫu ứng dụng Web SPA (Single Page Application) cao cấp, mô phỏng toàn bộ trải nghiệm người dùng, đồng bộ dữ liệu thể chất từ thiết bị đeo thông minh, nhật ký cảm xúc tích hợp phân tích ngôn ngữ tự nhiên (NLP) AI, bài tập thở và trị liệu nhận thức hành vi (CBT) tương tác, cùng không gian thiền định 3D VR/AR sử dụng thư viện A-Frame.

---

## 1. Các Tính năng Chính Được Triển khai

### 1.1. Bảng điều khiển (Dashboard) & Đánh giá Sức khỏe AI
*   **Chỉ số Bình yên (Peace Index)**: Điểm số sức khỏe tinh thần được tính toán động (0 - 100) tổng hợp từ thời lượng ngủ, nhịp tim biến thiên (HRV) và điểm số cảm xúc nhật ký gần nhất.
*   **Đồ thị Xu hướng Sức khỏe**: Bản đồ trực quan vẽ đường cong Spline phát sáng (glow spline curve) trên thẻ Canvas biểu thị xu hướng Tâm trạng (Mood Trend) hoặc mức độ Căng thẳng (Stress Level) trong tuần.
*   **Đề xuất Cá nhân hóa AI (AI Recommendations)**: Gợi ý các hoạt động/bài tập trị liệu phù hợp theo thời gian thực dựa trên các dấu hiệu căng thẳng hoặc thiếu ngủ.
*   **Hệ thống Gamification**: Hiển thị cấp độ (Level), thanh kinh nghiệm (XP) tăng tiến khi thực hiện các bài tập, và kệ Huy hiệu đạt được khi hoàn thành các mục tiêu sức khỏe.

### 1.2. Nhật ký Cảm xúc & NLP Sentiment Analysis
*   **Ghi chép & Gắn nhãn**: Chọn loại nhật ký (Cảm xúc / Hành vi), đánh giá điểm số (1-10) với biểu tượng cảm xúc tự động thay đổi, gắn thẻ phân loại (tags) và các tác nhân kích hoạt (triggers).
*   **Mô phỏng Phân tích Cảm xúc AI**: Phân tích tần suất từ khóa tích cực/tiêu cực trong nội dung văn bản để phân loại tâm trạng (Tích cực, Trung tính, Tiêu cực) ngay sau khi lưu.
*   **Phát hiện Khủng hoảng (Crisis Detection)**: Quét các cụm từ nguy hiểm ("tự tử", "muốn chết", "bế tắc") để kích hoạt ngay lập tức **Thanh cảnh báo đỏ khẩn cấp** và đề xuất tìm kiếm sự trợ giúp chuyên khoa.
*   **GAD-7 Assessment**: Bộ câu hỏi trắc nghiệm đánh giá mức độ lo âu chuẩn lâm sàng, đưa ra chẩn đoán và hướng xử lý tương ứng.

### 1.3. Đồng bộ Thiết bị đeo (Wearable Device Sync Simulation)
*   **OAuth & API Simulation**: Giả lập kết nối Garmin, Fitbit hoặc Apple Watch qua giao diện kết nối API bảo mật với tiến trình đồng bộ động trong 4 giây.
*   **Cập nhật Chỉ số Thể chất**: Tải và lưu các dữ liệu Nhịp tim nghỉ ngơi, Giờ ngủ sâu, HRV, và Stress Score vào LocalStorage, lập tức cập nhật lại Bảng điều khiển.

### 1.4. Bài tập Thở Trực quan (Box Breathing) & Trị liệu CBT
*   **Bài tập Thở nhịp nhàng 4-4-4**: Vòng tròn hướng dẫn giãn nở đồng bộ theo nhịp thở (Inhale 4s -> Hold 4s -> Exhale 4s).
*   **Web Audio API Synthesizer**: Tự động phát âm thanh sóng thiền định Solfeggio tần số **528Hz** (tần số chữa lành) và âm trầm drone 110Hz ngay từ trình duyệt, thay đổi âm lượng và độ lọc tần số (low-pass filter) đồng bộ theo nhịp co giãn của cơ ngực.
*   **Bảng suy nghĩ CBT (CBT Thought Record)**: Công cụ tự trị liệu giúp bẻ gãy suy nghĩ tiêu cực thông qua 4 bước: Tình huống -> Suy nghĩ tự động -> Nhận dạng biến dạng nhận thức (Thảm kịch hóa, Đọc suy nghĩ...) -> Phản hồi thực tế khách quan.

### 1.5. Trợ lý Trị liệu AI (Aura Chatbot)
*   **Hội thoại Tự nhiên**: Aura Chatbot có khả năng phản hồi thông minh dựa trên ngữ cảnh từ khóa của bạn (lo lắng, áp lực, mất ngủ, tập thở...).
*   **Typing Indicator**: Hiệu ứng dấu ba chấm động mô phỏng suy nghĩ của AI trước khi gửi câu trả lời.

### 1.6. Không gian Thư giãn 3D VR (WebXR)
*   **A-Frame & Dream environment**: Môi trường 3D tĩnh lặng màu tím hoàng hôn với vòm kiến trúc nổi, hạt ánh sáng bay lơ lửng và một quả cầu năng lượng màu ngọc lam phập phồng co giãn theo nhịp thở thư giãn.
*   **Hỗ trợ VR/AR**: Khả năng xem toàn màn hình và tương tác 360 độ (bằng chuột trên PC hoặc xoay màn hình trên Mobile).

---

## 2. Hướng dẫn Chạy Thử nghiệm

Ứng dụng hoàn toàn chạy trên Client-Side (Client-Only) nên không đòi hỏi cài đặt server phức tạp:

1.  Mở thư mục dự án `Tool_Detox/` trên máy tính của bạn.
2.  Click đúp vào file `index.html` hoặc mở nó bằng bất kỳ trình duyệt nào (Chrome, Edge, Firefox, Safari).
3.  Để có trải nghiệm mượt mà nhất và hỗ trợ Web Audio API (phát nhạc thiền), hãy nhấn chuột vào màn hình hoặc thực hiện một thao tác bất kỳ để cấp quyền phát âm thanh cho trình duyệt.
