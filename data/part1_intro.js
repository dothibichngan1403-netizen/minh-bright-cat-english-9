/* =====================================================================
   data/part1_intro.js — PHẦN I: GIỚI THIỆU CHUNG VỀ COLLOCATIONS VÀ IDIOMS
   Tự biên soạn mới 100%, bám sát khung mục lục [128000] (Trang 12 & Trang 23)
   ===================================================================== */
window.MINH_PART1 = {
  collocations: {
    title: 'A. Collocations — Cụm từ cố định (Trang 12)',
    lead: 'Đừng học từ lẻ tẻ! Người bản xứ luôn ghép từ thành từng <span class="kw-collo">cặp bạn thân</span>. Ví dụ: người Việt nói “uống thuốc”, tiếng Anh lại nói <span class="kw-collo">take medicine</span> chứ không nói <span class="kw-trap">drink medicine</span>!',
    structures: [
      { pattern: 'Verb + Noun (Động từ + Danh từ)', example: '<span class="kw-collo">make a decision</span> • <span class="kw-collo">take a break</span>', note: 'Gặp nhiều nhất trong đề thi lớp 9.' },
      { pattern: 'Adj + Noun (Tính từ + Danh từ)', example: '<span class="kw-collo">heavy rain</span> • <span class="kw-collo">strong coffee</span>', note: 'Mưa nặng hạt dùng <span class="kw-trap">heavy</span>, không dùng big.' },
      { pattern: 'Adv + Adj (Trạng từ + Tính từ)', example: '<span class="kw-collo">deeply sorry</span> • <span class="kw-collo">highly likely</span>', note: 'Làm câu viết tự nhiên và ăn điểm hơn hẳn.' },
      { pattern: 'Noun + Noun (Danh từ + Danh từ)', example: '<span class="kw-collo">traffic jam</span> • <span class="kw-collo">pocket money</span>', note: 'Hai danh từ đi liền tạo nghĩa mới.' },
      { pattern: 'Verb + Prep (Động từ + Giới từ)', example: '<span class="kw-collo">rely on</span> • <span class="kw-collo">apologize for</span>', note: 'Chú ý <span class="kw-trap">giới từ đi kèm</span> kẻo mất điểm oan!' }
    ],
    fourVerbs: [
      { verb: 'MAKE', badge: 'Tạo ra / Kết quả', color: 'blue', tip: '<span class="kw-key">Tạo ra thứ mới</span>, quyết định, lời hứa hoặc tiếng ồn.', examples: ['<span class="kw-collo">make an effort</span> (nỗ lực)', '<span class="kw-collo">make a mistake</span> (mắc lỗi)', '<span class="kw-collo">make friends</span> (kết bạn)', '<span class="kw-collo">make noise</span> (gây ồn)'] },
      { verb: 'DO', badge: 'Hành động / Việc vặt', color: 'mint', tip: '<span class="kw-key">Thực hiện công việc</span>, bài tập, thể dục hoặc việc nhà.', examples: ['<span class="kw-collo">do homework</span> (làm bài tập)', '<span class="kw-collo">do the dishes</span> (rửa bát)', '<span class="kw-collo">do your best</span> (làm hết sức)', '<span class="kw-collo">do exercise</span> (tập thể dục)'] },
      { verb: 'TAKE', badge: 'Nắm lấy / Mất thời gian', color: 'purple', tip: '<span class="kw-key">Cầm/uống/chụp/tốn</span> thời gian hoặc nghỉ ngơi.', examples: ['<span class="kw-collo">take notes</span> (ghi chép)', '<span class="kw-collo">take a break</span> (nghỉ giải lao)', '<span class="kw-collo">take photos</span> (chụp ảnh)', '<span class="kw-collo">take responsibility</span> (chịu trách nhiệm)'] },
      { verb: 'HAVE', badge: 'Trải nghiệm / Sở hữu', color: 'butter', tip: '<span class="kw-key">Có một cảm giác</span>, bữa ăn, buổi trò chuyện hoặc giấc mơ.', examples: ['<span class="kw-collo">have fun</span> (vui vẻ)', '<span class="kw-collo">have a chat</span> (tám chuyện)', '<span class="kw-collo">have breakfast</span> (ăn sáng)', '<span class="kw-collo">have a dream</span> (có ước mơ)'] }
    ],
    verbGame: [
      { q: 'I promise to ___ my best in the English test.', blank: 'do', explain: 'Cụm <span class="kw-collo">do one’s best</span> = làm hết sức mình (nhớ <span class="kw-trap">do</span>, không dùng make!).' },
      { q: 'Minh always ___ notes in her pastel notebook.', blank: 'take', explain: '<span class="kw-collo">take notes</span> = ghi chép bài học (<span class="kw-trap">take</span> chứ không phải write).' },
      { q: 'Don’t worry if you ___ a mistake while speaking.', blank: 'make', explain: 'Cụm kinh điển: <span class="kw-collo">make a mistake</span> (mắc lỗi).' },
      { q: 'Let’s ___ a short break and pet Mochi for 2 minutes.', blank: 'take', explain: '<span class="kw-collo">take a break</span> = nghỉ giải lao ngắn.' },
      { q: 'We really ___ fun baking cookies on Sunday.', blank: 'have', explain: '<span class="kw-collo">have fun</span> = vui vẻ hết nấc!' },
      { q: 'Can you ___ me a favor and pass that pen?', blank: 'do', explain: '<span class="kw-collo">do someone a favor</span> = giúp ai một việc (<span class="kw-trap">do</span>, hay bẫy lắm nha!).' },
      { q: 'She ___ a great effort to practice 5 minutes daily.', blank: 'make', explain: '<span class="kw-collo">make an effort</span> = cố gắng, nỗ lực.' },
      { q: 'I usually ___ a quick shower before bedtime.', blank: 'take', explain: '<span class="kw-collo">take a shower</span> = tắm vòi sen (cũng gặp have a shower, ở đây ưu tiên cụm take).' },
      { q: 'Do you want to ___ a chat about the new comic?', blank: 'have', explain: '<span class="kw-collo">have a chat</span> = trò chuyện thoải mái với bạn.' },
      { q: 'Who will ___ the washing-up after dinner tonight?', blank: 'do', explain: 'Việc nhà như rửa bát dùng <span class="kw-collo">do the washing-up</span>.' },
      { q: 'Mochi loves to ___ friends with every warm blanket.', blank: 'make', explain: '<span class="kw-collo">make friends (with)</span> = kết bạn với ai.' },
      { q: 'Remember to ___ a deep breath before answering.', blank: 'take', explain: '<span class="kw-collo">take a deep breath</span> = hít thở thật sâu cho bình tĩnh.' }
    ]
  },
  idioms: {
    title: 'B. Idioms — Thành ngữ nghĩa bóng (Trang 23)',
    lead: 'Thành ngữ giống như <span class="kw-idiom">mật mã hình ảnh</span>: nghĩa thật KHÔNG phải ghép từng chữ lại mà mang ý nghĩa bóng cực kỳ thú vị!',
    tips: [
      '<strong>Tưởng tượng thành phim hoạt hình:</strong> Vẽ hình vui nhộn trong đầu (ví dụ <span class="kw-idiom">let the cat out of the bag</span> = chú mèo nhảy tót ra khỏi túi → lỡ lộ bí mật!).',
      '<strong>Đoán qua ngữ cảnh:</strong> Nhìn câu xung quanh xem nhân vật đang <span class="kw-key">vui, buồn hay vội vàng</span> là đoán trúng 80%.',
      '<strong>Không đổi chữ lung tung:</strong> Thành ngữ là bộ cố định — ví dụ phải nói <span class="kw-idiom">piece of cake</span> chứ không đổi thành <span class="kw-trap">piece of pizza</span>.'
    ],
    compare: [
      { idiom: 'a piece of cake', literal: 'Một miếng bánh ngọt 🍰', meaning: 'Dễ ợt, dễ như ăn kẹo!', example: 'This mini-game is <span class="kw-idiom">a piece of cake</span>!' },
      { idiom: 'take a cat nap', literal: 'Giấc ngủ của mèo 🐱', meaning: 'Chợp mắt nghỉ trưa thật ngắn.', example: 'Mochi always takes <span class="kw-idiom">a cat nap</span> after lunch.' },
      { idiom: 'let the cat out of the bag', literal: 'Thả mèo ra khỏi túi 🎒', meaning: 'Vô tình làm lộ bí mật.', example: 'Oops! I <span class="kw-idiom">let the cat out of the bag</span> about her gift.' },
      { idiom: 'once in a blue moon', literal: 'Một lần lúc trăng xanh 🌙', meaning: 'Cực kỳ hiếm khi xảy ra.', example: 'He forgets his phone <span class="kw-idiom">once in a blue moon</span>.' },
      { idiom: 'break a leg', literal: 'Gãy chân (?!) 🎭', meaning: 'Chúc thi tốt / biểu diễn thành công!', example: 'Your speaking test starts now — <span class="kw-idiom">break a leg</span>!' },
      { idiom: 'under the weather', literal: 'Ở dưới thời tiết ⛅', meaning: 'Cảm thấy hơi mệt, khó ở.', example: 'I feel a bit <span class="kw-idiom">under the weather</span> today.' },
      { idiom: 'on cloud nine', literal: 'Trên tầng mây thứ 9 ☁️', meaning: 'Vui sướng bay bổng, hạnh phúc tột độ.', example: 'Minh was <span class="kw-idiom">on cloud nine</span> after getting a 9.5.' },
      { idiom: 'hit the books', literal: 'Đập vào sách 📚', meaning: 'Ngồi vào bàn học tập chăm chỉ.', example: 'It is 7 p.m. — time to <span class="kw-idiom">hit the books</span>!' }
    ],
    quiz: [
      {
        q: '“Don’t <span class="kw-idiom">let the cat out of the bag</span> before her birthday!” nghĩa là gì?',
        options: ['Đừng để mèo chạy mất', 'Đừng lỡ miệng tiết lộ bí mật', 'Đừng mua bánh kem sớm'],
        answer: 1,
        explain: 'Nghĩa bóng là <span class="kw-key">lỡ lộ bí mật</span> — nhớ hình chú mèo nhảy ra khỏi túi là không bao giờ quên!'
      },
      {
        q: 'Trước khi bạn lên sân khấu hát, nên nói câu thành ngữ nào để cổ vũ?',
        options: ['Under the weather', 'Break a leg', 'Once in a blue moon'],
        answer: 1,
        explain: '<span class="kw-idiom">Break a leg!</span> = Chúc biểu diễn thật xuất sắc / may mắn nhé!'
      },
      {
        q: 'Minh làm bài kiểm tra 15 phút rất nhanh vì thấy dễ. Cụm nào hợp nhất?',
        options: ['a piece of cake', 'a heavy rain', 'hit the roof'],
        answer: 0,
        explain: '<span class="kw-idiom">A piece of cake</span> = dễ ợt, không chút khó khăn!'
      },
      {
        q: 'Hôm nay hơi nhức đầu và mệt mỏi nhẹ, em dùng thành ngữ nào?',
        options: ['on cloud nine', 'under the weather', 'a cat nap'],
        answer: 1,
        explain: '<span class="kw-idiom">Under the weather</span> = hơi mệt, không khỏe lắm.'
      },
      {
        q: 'Mẹ hiếm khi uống trà sữa (1 năm 1 lần). Chọn câu đúng:',
        options: ['once in a blue moon', 'every blue Monday', 'break the ice'],
        answer: 0,
        explain: '<span class="kw-idiom">Once in a blue moon</span> = cực kỳ hiếm khi xảy ra.'
      },
      {
        q: 'Cụm nào chỉ một giấc chợp mắt ngắn 10–15 phút?',
        options: ['a piece of cake', 'a cat nap', 'hit the books'],
        answer: 1,
        explain: '<span class="kw-idiom">A cat nap</span> = giấc ngủ ngắn kiểu mèo cuộn tròn.'
      }
    ]
  }
};
