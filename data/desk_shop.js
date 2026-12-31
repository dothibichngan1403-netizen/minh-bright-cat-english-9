/* =====================================================================
   data/desk_shop.js — Tủ đồ Cô gái lớp 9, 4 giống Mèo, 12 vật phẩm bàn học,
   Cấp bậc danh hiệu & 24 tấm Thiệp Lời Chúc Hôm Nay
   ===================================================================== */
window.MINH_SHOP = {
  cats: [
    { id: 'cream', name: 'Mèo Kem Má Hồng', desc: 'Ấm áp, ngoan ngoãn và luôn vẫy đuôi chào Minh.', cost: 0 },
    { id: 'calico', name: 'Mèo Tam Thể Pastel', desc: 'Lém lỉnh, may mắn, cực hợp những ngày mở Hộp mù.', cost: 0 },
    { id: 'bsh', name: 'Mèo Anh Lông Ngắn', desc: 'Mũm mĩm đáng yêu, thích nằm cạnh lúc học Pomodoro.', cost: 0 },
    { id: 'tabby', name: 'Mèo Mướp Vàng Bơ', desc: 'Năng động, thích nhảy tung tim khi Minh giải đúng.', cost: 0 }
  ],
  catAccessories: [
    { id: 'bell', name: 'Vòng cổ chuông vàng', icon: '🔔' },
    { id: 'bow', name: 'Nơ hồng san hô', icon: '🎀' },
    { id: 'scarf', name: 'Khăn choàng xanh mint', icon: '🧣' },
    { id: 'glasses', name: 'Kính tròn học bài', icon: '👓' }
  ],
  hairstyles: [
    { id: 'ponytail', name: 'Đuôi ngựa cài nơ hồng', icon: '🎀' },
    { id: 'bob_flower', name: 'Ngang vai kẹp hoa vàng', icon: '🌼' },
    { id: 'braids', name: 'Tết bím hai bên', icon: '👧' }
  ],
  outfits: [
    { id: 'uniform', name: 'Áo đồng phục nơ navy', icon: '👔' },
    { id: 'cardigan', name: 'Cardigan vàng bơ tươi', icon: '🧶' },
    { id: 'hoodie_cat', name: 'Hoodie tím hình mèo', icon: '🐱' },
    { id: 'overalls', name: 'Váy yếm xanh mint', icon: '👗' }
  ],
  girlAccessories: [
    { id: 'cat_ears', name: 'Băng đô tai mèo pastel', icon: '🐾' },
    { id: 'ribbon', name: 'Nơ lụa dâu tươi', icon: '🎀' },
    { id: 'round_glasses', name: 'Kính tròn tri thức', icon: '🤓' },
    { id: 'headphones', name: 'Tai nghe xanh trời', icon: '🎧' }
  ],
  deskItems: [
    { id: 'cat_lamp', name: 'Đèn bàn tai mèo ánh vàng', icon: '🐱', coinCost: 0, fishCost: 0, action: 'Chạm bật/tắt đèn đêm' },
    { id: 'bullet_journal', name: 'Sổ tay Bullet Journal', icon: '📓', coinCost: 0, fishCost: 0, action: 'Chạm mở Nhật ký Minh' },
    { id: 'lofi_player', name: 'Máy phát nhạc lo-fi mini', icon: '🎵', coinCost: 0, fishCost: 0, action: 'Chạm bật/tắt mưa rơi & nhạc hộp' },
    { id: 'cat_cushion', name: 'Đệm ngủ êm cho Mèo', icon: '🛏️', coinCost: 20, fishCost: 0, action: 'Góc ngủ ấm cho Mochi' },
    { id: 'succulent', name: 'Chậu sen đá xanh mint', icon: '🪴', coinCost: 25, fishCost: 0, action: 'Mắt dịu hơn khi nhìn cây xanh' },
    { id: 'rainbow_pens', name: 'Hộp bút cầu vồng', icon: '🖍️', coinCost: 30, fishCost: 0, action: 'Trang trí bàn học thêm rực rỡ' },
    { id: 'peach_tea', name: 'Ly trà đào / matcha', icon: '🧋', coinCost: 35, fishCost: 1, action: 'Chiều cuối tuần chill hết nấc' },
    { id: 'tulips', name: 'Lọ hoa tulip hồng san hô', icon: '🌷', coinCost: 45, fishCost: 0, action: 'Điểm nhấn tươi sáng đầu bàn' },
    { id: 'fairy_lights', name: 'Dây đèn sao lấp lánh', icon: '✨', coinCost: 55, fishCost: 1, action: 'Cực lung linh ở Chế độ Tối' },
    { id: 'washi_board', name: 'Bảng note washi sắc màu', icon: '📌', coinCost: 60, fishCost: 1, action: 'Chạm mở Nhật ký mini' },
    { id: 'film_camera', name: 'Máy ảnh film pastel', icon: '📷', coinCost: 75, fishCost: 2, action: 'Lưu giữ kỷ niệm tuổi 15' },
    { id: 'cat_scratcher', name: 'Cây cào móng mèo mini', icon: '🐾', coinCost: 90, fishCost: 2, action: 'Bé Mèo cực kỳ mê món này!' }
  ],
  ranks: [
    { minXp: 0, name: 'Mầm Xanh Khởi Động', icon: '🌱', color: '#1FB58D' },
    { minXp: 120, name: 'Bạn Thân Mèo Mochi', icon: '🐱', color: '#F25C78' },
    { minXp: 320, name: 'Thợ Săn Cụm Từ', icon: '✨', color: '#1D5FD6' },
    { minXp: 650, name: 'Ngôi Sao Tiếng Anh 9', icon: '⭐', color: '#F5B72F' },
    { minXp: 1100, name: 'Bậc Thầy Thành Ngữ', icon: '👑', color: '#7C3AED' }
  ],
  moods: [
    { id: 'energetic', label: 'Tràn năng lượng', icon: '✨', desc: 'Hộp mù 3 cụm + mini-game vui hết cỡ!', chill: false },
    { id: 'normal', label: 'Bình thường', icon: '😊', desc: 'Nhẹ nhàng 5 phút, vừa học vừa chơi.', chill: false },
    { id: 'tired', label: 'Hơi mệt xíu', icon: '😌', desc: 'Mở Chế độ Chill 3 phút: 2 cụm dễ + vuốt ve Mèo thôi!', chill: true }
  ],
  affirmations: [
    'Mỗi ngày 5 phút thôi, Ngọc Minh đang gieo những hạt giống tiếng Anh thật rực rỡ!',
    'Không cần hoàn hảo ngay lập tức, chỉ cần vui vẻ quay lại bàn học là Minh đã thắng lớn rồi.',
    'Bé Mèo Mochi rất tự hào vì hôm nay Minh đã kiên trì thêm một ngày nữa!',
    'Một cụm từ nhỏ hôm nay sẽ trở thành điểm cộng to đùng trong bài thi lớp 9 của Minh.',
    'Cười một cái thật tươi nào! Học bằng niềm vui luôn dễ nhớ gấp đôi học vì áp lực.',
    'Cuối tuần không có tiết học nhưng Minh vẫn tự giác ghé thăm Mèo — tuyệt vời quá đi!',
    'Sai một lần chẳng sao hết, vì từ đó bộ não của Minh sẽ nhớ kỹ hơn gấp 3 lần.',
    'Giọng đọc tiếng Anh của Minh đang tự nhiên hơn từng ngày rồi đấy!',
    'Minh không chỉ giỏi tiếng Anh hơn, Minh còn đang rèn một thói quen vàng suốt đời.',
    'Mọi bậc thầy đều từng là người mới bắt đầu — hôm nay là một bước tiến xinh đẹp!',
    'Hãy uống một ngụm nước mát, thả lỏng vai rồi tự thưởng cho mình một tràng pháo tay nhé!',
    'Trí nhớ của Minh cực kỳ siêu khi kết nối từ vựng với hình ảnh vui nhộn và màu sắc.',
    'Hôm nay nếu hơi mệt, hãy nghỉ ngơi thật ngon sau 3 phút Chill cùng Mèo nhé!',
    'Chỉ cần mở Hộp Mù mỗi ngày, sau 30 ngày Minh sẽ bất ngờ với chính mình đấy!',
    'Cô Ngân và ba mẹ luôn tin rằng Minh học theo nhịp riêng sẽ tỏa sáng thật bền vững.',
    'Màu xanh là Collocation, tím là Idiom, hồng là Bẫy — mắt Minh đang tinh như mắt Mèo rồi!',
    'Mỗi chiếc bánh cá cho Mèo đều là bằng chứng cho sự chăm chỉ đáng yêu của Minh.',
    'Đừng so sánh với ai cả, Minh hôm nay giỏi hơn Minh hôm qua 1% là xuất sắc rồi!',
    'Thành ngữ tiếng Anh giống như những câu đố vui — càng khám phá càng thấy mê.',
    'Một câu nhật ký ngắn bằng tiếng Anh mỗi ngày sẽ giúp Minh viết hay hơn rõ rệt.',
    'Kiên nhẫn, dịu dàng với bản thân và vui vẻ từng chút một — bí quyết số 1 của Minh!',
    'Ánh nắng sáng, lá rơi nhẹ và một cụm từ mới: ngày hôm nay thật dịu dàng!',
    'Minh đã rất dũng cảm khi bắt đầu, và rất đáng khen khi vẫn đang tiếp tục.',
    'Mochi chúc cô chủ Bùi Ngọc Minh luôn bình an, học giỏi và cười thật nhiều nhé!'
  ]
};
