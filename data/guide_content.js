/* =====================================================================
   data/guide_content.js — Nội dung Hướng dẫn 1 phút ngắn gọn, trực quan
   Dùng chung cho Tab "Hướng dẫn" trong app & đồng bộ với HUONG_DAN_SU_DUNG.html
   ===================================================================== */
window.MINH_GUIDE = {
  title: 'Hướng dẫn sử dụng siêu ngắn gọn (1 phút hiểu ngay)',
  subtitle: 'Mọi thao tác được thiết kế cực dễ chạm, vui vẻ và dùng được trên PC, Laptop, iPad, iPhone và điện thoại Android.',
  footerMessage: 'Chúc bé Ngọc Minh học giỏi, ngoan ngoãn - Ms Ngân 0902652225',
  cards: [
    {
      num: '1',
      icon: '📱',
      color: 'blue',
      title: 'Mở app trên mọi thiết bị (30 giây)',
      items: [
        '<strong>Máy tính / Laptop:</strong> Nhấp đúp mở file <span class="kw-key">index.html</span> (hoặc bản gộp 1 file <span class="kw-key">Standalone</span>) bằng Google Chrome hoặc Microsoft Edge.',
        '<strong>iPhone / iPad (Safari):</strong> Mở link web → bấm nút <strong>Chia sẻ (↑)</strong> → chọn <span class="kw-collo">Thêm vào MH chính</span> để thành biểu tượng Mèo xinh như app thật.',
        '<strong>Điện thoại Android (Chrome):</strong> Mở link web → bấm dấu <strong>3 chấm (⋮)</strong> → chọn <span class="kw-collo">Cài đặt ứng dụng / Thêm vào màn hình chính</span>.'
      ]
    },
    {
      num: '2',
      icon: '🐾',
      color: 'mint',
      title: 'Thói quen 5 phút mỗi ngày cùng Mèo Mochi (3 bước chạm)',
      items: [
        '<strong>Bước 1 — Chọn tâm trạng đầu buổi:</strong> Nếu hôm nay <em>Hơi mệt xíu</em>, app tự động bật <span class="kw-key">Chế độ Chill 3 phút</span> (chỉ 2 cụm dễ + vuốt ve Mèo).',
        '<strong>Bước 2 — Mở Hộp Mù hôm nay:</strong> Chạm bung hộp quà lấy 3 cụm từ vừa sức → bấm biểu tượng <strong>loa nghe</strong> (US/UK) và <strong>lật thẻ</strong> xem nghĩa &amp; mẹo nhớ.',
        '<strong>Bước 3 — Chơi 1 mini-game 60 giây &amp; lưu 1 câu nhật ký:</strong> Hoàn thành 3/3 nhận <span class="kw-key">+30 Xu &amp; +1 Bánh Cá</span>, bắn pháo hoa pastel và mua đồ trang trí bàn học!'
      ]
    },
    {
      num: '3',
      icon: '🎨',
      color: 'purple',
      title: 'Giải mã 4 màu sắc từ khóa trong 3 giây',
      isLegend: true,
      legend: [
        { cls: 'kw-collo', sample: 'make an effort', desc: 'Cụm từ cố định (Collocation) phải đi liền nhau, không tự đổi động từ.' },
        { cls: 'kw-idiom', sample: 'piece of cake', desc: 'Thành ngữ (Idiom) mang nghĩa bóng thú vị, không dịch từng chữ đen.' },
        { cls: 'kw-trap', sample: 'in / on / make vs do', desc: 'Giới từ hoặc từ dễ bẫy cực hay xuất hiện trong đề thi lớp 9.' },
        { cls: 'kw-key', sample: 'mẹo nhớ siêu nhanh', desc: 'Từ khóa tiếng Việt cốt lõi giúp mắt bắt trọng tâm chỉ trong 1 giây.' }
      ]
    },
    {
      num: '4',
      icon: '✨',
      color: 'butter',
      title: 'Làm quen các nút tiện ích nhanh',
      items: [
        'Chạm trực tiếp vào <strong>Mèo Mochi</strong> để nghe tiếng “Meo~” vui tai, chạm <strong>đèn bàn</strong> để bật/tắt ánh sáng đêm, chạm <strong>sổ tay</strong> để viết nhật ký, chạm <strong>máy nhạc</strong> để nghe mưa rơi / nhạc hộp.',
        'Trên thanh công cụ có sẵn nút: <strong>Lá rơi</strong> (bật/tắt), <strong>Pháo hoa &amp; Loa</strong>, đổi giọng <strong>US / UK</strong>, chỉnh cỡ chữ <strong>A- / A+</strong>, đổi màu <strong>Sáng / Tối</strong>, <strong>Đổi phông chữ</strong> và <strong>In PDF</strong>.',
        'Trên máy tính có thể dùng phím tắt: nhấn <span class="kw-collo">Space</span> để lật thẻ và mũi tên <span class="kw-collo">← / →</span> để chuyển thẻ.'
      ]
    },
    {
      num: '5',
      icon: '🔄',
      color: 'pink',
      title: 'Chuyển tiến độ sang máy khác &amp; Tự thêm từ từ sách giấy',
      items: [
        '<strong>Đồng bộ không cần đăng nhập:</strong> Vào mục <em>Góc của Minh</em> → bấm <span class="kw-collo">Tạo mã sao lưu</span> → gửi qua Zalo → sang iPad/iPhone bấm <span class="kw-collo">Dán mã</span> (hoặc xuất/nhập file <code>.json</code>) là giữ nguyên 100% xu, chuỗi ngày và bàn học.',
        '<strong>Ghi thêm cụm từ từ sách giấy:</strong> Bấm <span class="kw-idiom">Thêm cụm từ của Minh</span> để lưu ngay cụm hay khi đọc cuốn <em>4500 English Collocations and Idioms</em>.'
      ]
    }
  ]
};
