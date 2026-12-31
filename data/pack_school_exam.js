/* =====================================================================
   data/pack_school_exam.js — 12 chủ đề Học đường & Điểm số
   (Chủ đề 1, 2, 3, 4, 6, 10, 11, 12, 13, 21, 29, 41)
   ===================================================================== */
window.MINH_PACKS = window.MINH_PACKS || {};

Object.assign(window.MINH_PACKS, {
  1: {
    diaryStarter: 'In English class today, I made progress by ___!',
    diary: {
      title: 'Ngày lớp 9 vui vẻ ở trường',
      en: 'Every morning, I <span class="kw-collo">pay attention to</span> my teacher and <span class="kw-collo">take notes</span> with pastel pens. I used to worry about exams, but after practicing daily I realized vocabulary can be <span class="kw-idiom">as easy as ABC</span>!',
      vi: 'Sáng nào mình cũng chăm chú nghe giảng và ghi chép bằng bút pastel. Trước đây mình hay lo lắng thi cử, nhưng luyện đều mỗi ngày mới thấy từ vựng dễ ợt như học A-B-C!',
      trapQuiz: {
        q: 'Chọn cụm đúng: “Students should ___ attention to the lesson.”',
        options: ['make', 'pay', 'do'],
        answer: 1,
        explain: 'Cụm bắt buộc: <span class="kw-collo">pay attention to</span> (<span class="kw-trap">pay</span>, không dùng make/give!).'
      }
    },
    items: [
      {
        id: 't1_1', type: 'collo', phrase: 'pay attention to', ipa: '/peɪ əˈtenʃn tə/',
        meaning: '<span class="kw-key">Chú ý lắng nghe</span> đến điều gì.',
        trap: 'Dùng <span class="kw-trap">pay</span> + attention + <span class="kw-trap">to</span>.',
        tip: 'Hãy “trả tiền” sự chú ý của mình cho bài học nhé!',
        example: 'Please <span class="kw-collo">pay attention</span> <span class="kw-trap">to</span> the highlighted keywords.',
        exampleVi: 'Hãy chú ý đến các từ khóa được tô màu nhé.',
        quiz: { q: 'Minh always ___ attention to her English teacher.', options: ['gives', 'pays', 'puts'], answer: 1, explain: '<span class="kw-collo">pay attention to</span>.' }
      },
      {
        id: 't1_2', type: 'collo', phrase: 'make progress', ipa: '/meɪk ˈprəʊɡres/',
        meaning: '<span class="kw-key">Tiến bộ</span> rõ rệt từng ngày.',
        trap: 'KHÔNG thêm mạo từ <span class="kw-trap">a</span> (progress không đếm được!).',
        tip: 'Phải nói <span class="kw-key">make good progress</span>, cấm nói “a progress”.',
        example: 'Studying 5 minutes daily helps you <span class="kw-collo">make progress</span> quickly.',
        exampleVi: 'Học 5 phút mỗi ngày giúp bạn tiến bộ thật nhanh.',
        quiz: { q: 'You are making ___ in speaking English!', options: ['a progress', 'progress', 'progresses'], answer: 1, explain: '<span class="kw-trap">progress</span> không đếm được nên không có “a”.' }
      },
      {
        id: 't1_3', type: 'collo', phrase: 'take an exam', ipa: '/teɪk ən ɪɡˈzæm/',
        meaning: '<span class="kw-key">Tham gia kỳ thi</span> (học sinh đi thi).',
        trap: 'Dùng <span class="kw-trap">take/sit</span>; cô giáo ra đề mới dùng <span class="kw-trap">give</span>.',
        tip: 'Học sinh “nhận đề” = take an exam.',
        example: 'Grade 9 students will <span class="kw-collo">take an exam</span> next month.',
        exampleVi: 'Học sinh lớp 9 sẽ bước vào kỳ thi vào tháng sau.',
        quiz: { q: 'I feel ready to ___ the final English exam.', options: ['make', 'take', 'do'], answer: 1, explain: '<span class="kw-collo">take an exam</span> (hay gặp cả sit an exam).' }
      },
      {
        id: 't1_4', type: 'collo', phrase: 'hand in homework', ipa: '/hænd ɪn ˈhəʊmwɜːk/',
        meaning: '<span class="kw-key">Nộp bài tập</span> cho giáo viên.',
        trap: 'Dùng <span class="kw-trap">hand in</span> (trao vào tay cô).',
        tip: 'Hand = bàn tay, In = vào trong lớp → nộp bài.',
        example: 'Remember to <span class="kw-collo">hand in</span> your essay before Friday.',
        exampleVi: 'Nhớ nộp bài viết trước thứ Sáu nhé.',
        quiz: { q: 'Please hand ___ your worksheets after the bell.', options: ['out', 'in', 'up'], answer: 1, explain: '<span class="kw-collo">hand in</span> = nộp bài.' }
      },
      {
        id: 't1_5', type: 'idiom', phrase: 'hit the books', ipa: '/hɪt ðə bʊks/',
        meaning: '<span class="kw-key">Bắt đầu học chăm chỉ</span> thôi!',
        literal: 'Chạm vào sách vở 📚',
        trap: 'Không phải nghĩa đen đánh cuốn sách nha.',
        tip: 'Dùng giọng vui tươi trước khi mở bàn học.',
        example: 'Break is over — time to <span class="kw-idiom">hit the books</span> for 15 minutes.',
        exampleVi: 'Hết giờ nghỉ rồi — mở sách học 15 phút thôi!',
        quiz: { q: '“Hit the books” nghĩa là gì?', options: ['Mua sách mới', 'Học tập chăm chỉ', 'Cất sách vào cặp'], answer: 1, explain: '<span class="kw-idiom">hit the books</span> = ngồi vào học nghiêm túc.' }
      },
      {
        id: 't1_6', type: 'idiom', phrase: 'learn the ropes', ipa: '/lɜːn ðə rəʊps/',
        meaning: '<span class="kw-key">Nắm bắt cách làm cơ bản</span> khi mới bắt đầu.',
        literal: 'Học cách kéo dây thừng ⛵',
        trap: 'Luôn có <span class="kw-trap">the ropes</span> (số nhiều).',
        tip: 'Mới vào lớp 9 hay CLB mới → học các bước nền tảng.',
        example: 'Don’t rush; it takes a week to <span class="kw-idiom">learn the ropes</span>.',
        exampleVi: 'Đừng vội nhé; mất chừng một tuần để quen cách làm thôi.',
        quiz: { q: 'As a new club member, she is still learning the ___.', options: ['ropes', 'lines', 'strings'], answer: 0, explain: '<span class="kw-idiom">learn the ropes</span>.' }
      },
      {
        id: 't1_7', type: 'idiom', phrase: 'as easy as ABC', ipa: '/æz ˈiːzi æz ˌeɪ biː ˈsiː/',
        meaning: '<span class="kw-key">Dễ như trở bàn tay</span>, cực kỳ đơn giản.',
        literal: 'Dễ như bảng chữ cái A-B-C 🔤',
        trap: 'Cả cụm có <span class="kw-trap">as … as</span>.',
        tip: 'Khi hiểu mẹo màu sắc, mọi cụm từ đều as easy as ABC!',
        example: 'Using this app on iPad is <span class="kw-idiom">as easy as ABC</span>.',
        exampleVi: 'Dùng app này trên iPad dễ như bảng chữ cái A-B-C.',
        quiz: { q: 'This question is as easy as ___!', options: ['XYZ', 'ABC', '1234'], answer: 1, explain: '<span class="kw-idiom">as easy as ABC</span>.' }
      }
    ]
  },

  2: {
    diaryStarter: 'When I grow up, I want a job where I can ___!',
    diary: {
      title: 'Ước mơ nghề nghiệp tương lai',
      en: 'Today our class talked about dream jobs. I want to <span class="kw-collo">earn a living</span> doing something creative and <span class="kw-collo">run a business</span> selling pastel stationery. My teacher said hard work always helps you <span class="kw-idiom">climb the ladder</span>!',
      vi: 'Hôm nay lớp mình nói về nghề mơ ước. Mình muốn kiếm sống bằng công việc sáng tạo và mở tiệm văn phòng phẩm pastel. Cô bảo chăm chỉ sẽ luôn giúp bạn tiến xa hơn!',
      trapQuiz: {
        q: '“Kiếm sống” tiếng Anh là cụm nào?',
        options: ['do a living', 'earn a living', 'take a living'],
        answer: 1,
        explain: 'Cụm chuẩn là <span class="kw-collo">earn / make a living</span>.'
      }
    },
    items: [
      { id: 't2_1', type: 'collo', phrase: 'apply for a job', ipa: '/əˈplaɪ fər ə dʒɒb/', meaning: '<span class="kw-key">Nộp đơn xin việc</span>.', trap: 'Dùng giới từ <span class="kw-trap">for</span>.', tip: 'Apply <span class="kw-key">FOR</span> một công việc/học bổng.', example: 'My sister will <span class="kw-collo">apply</span> <span class="kw-trap">for</span> a design <span class="kw-collo">job</span>.', exampleVi: 'Chị mình sẽ nộp đơn xin việc thiết kế.', quiz: { q: 'He applied ___ a part-time library job.', options: ['to', 'for', 'at'], answer: 1, explain: '<span class="kw-collo">apply for a job</span>.' } },
      { id: 't2_2', type: 'collo', phrase: 'earn a living', ipa: '/ɜːn ə ˈlɪvɪŋ/', meaning: '<span class="kw-key">Kiếm sống</span> bằng nghề nghiệp của mình.', trap: 'Cũng gặp <span class="kw-trap">make a living</span>.', tip: 'Earn = kiếm được bằng công sức.', example: 'She <span class="kw-collo">earns a living</span> as a pastel illustrator.', exampleVi: 'Cô ấy kiếm sống bằng nghề họa sĩ minh họa.', quiz: { q: 'Many bakers ___ a living by selling fresh bread.', options: ['earn', 'do', 'take'], answer: 0, explain: '<span class="kw-collo">earn a living</span>.' } },
      { id: 't2_3', type: 'collo', phrase: 'run a business', ipa: '/rʌn ə ˈbɪznəs/', meaning: '<span class="kw-key">Điều hành doanh nghiệp</span> / mở cửa hàng riêng.', trap: 'Ở đây <span class="kw-trap">run</span> = điều hành, không phải chạy bộ!', tip: 'Run = vận hành cho mọi thứ chạy trơn tru.', example: 'Her parents <span class="kw-collo">run a small family business</span>.', exampleVi: 'Ba mẹ bạn ấy điều hành một cửa hàng gia đình nhỏ.', quiz: { q: 'She dreams of ___ her own bakery.', options: ['running', 'walking', 'doing'], answer: 0, explain: '<span class="kw-collo">run a business</span>.' } },
      { id: 't2_4', type: 'collo', phrase: 'meet a deadline', ipa: '/miːt ə ˈdedlaɪn/', meaning: '<span class="kw-key">Hoàn thành kịp hạn chót</span>.', trap: 'Dùng <span class="kw-trap">meet</span> (không dùng catch/touch).', tip: 'Trái nghĩa là <span class="kw-key">miss a deadline</span>.', example: 'Working step by step helps us <span class="kw-collo">meet the deadline</span>.', exampleVi: 'Làm từng bước nhỏ giúp tụi mình kịp hạn chót.', quiz: { q: 'We worked together to ___ the project deadline.', options: ['meet', 'visit', 'touch'], answer: 0, explain: '<span class="kw-collo">meet a deadline</span>.' } },
      { id: 't2_5', type: 'idiom', phrase: 'bring home the bacon', ipa: '/brɪŋ həʊm ðə ˈbeɪkən/', meaning: '<span class="kw-key">Kiếm tiền nuôi gia đình</span> / đạt thành quả.', literal: 'Mang thịt xông khói về nhà 🥓', trap: 'Cụm vui nhộn trong giao tiếp.', tip: 'Đem bữa ăn ấm no về nhà cho cả gia đình.', example: 'Both parents work hard to <span class="kw-idiom">bring home the bacon</span>.', exampleVi: 'Cả ba lẫn mẹ đều chăm chỉ lo cho gia đình.', quiz: { q: '“Bring home the bacon” nghĩa gần nhất là:', options: ['Đi siêu thị', 'Kiếm thu nhập nuôi gia đình', 'Nấu bữa sáng'], answer: 1, explain: '<span class="kw-idiom">bring home the bacon</span>.' } },
      { id: 't2_6', type: 'idiom', phrase: 'go the extra mile', ipa: '/ɡəʊ ði ˈekstrə maɪl/', meaning: '<span class="kw-key">Nỗ lực thêm một chút vượt mong đợi</span>.', literal: 'Đi thêm một dặm nữa 🚀', trap: 'Luôn có <span class="kw-trap">the extra mile</span>.', tip: 'Thêm 5 phút mỗi ngày chính là go the extra mile!', example: 'Minh always <span class="kw-idiom">goes the extra mile</span> in art projects.', exampleVi: 'Minh luôn chăm chút hơn mong đợi trong các bài mỹ thuật.', quiz: { q: 'She went the extra ___ to help her classmate.', options: ['road', 'mile', 'step'], answer: 1, explain: '<span class="kw-idiom">go the extra mile</span>.' } },
      { id: 't2_7', type: 'idiom', phrase: 'back to the drawing board', ipa: '/bæk tə ðə ˈdrɔːɪŋ bɔːd/', meaning: '<span class="kw-key">Bắt đầu thiết kế/làm lại từ đầu</span>.', literal: 'Quay lại bảng vẽ 📝', trap: 'Không hề tiêu cực — nghĩa là sửa cho tốt hơn!', tip: 'Ý tưởng chưa ổn? Vẽ lại trên bảng vẽ thôi!', example: 'The poster looked crowded, so we went <span class="kw-idiom">back to the drawing board</span>.', exampleVi: 'Áp phích hơi rối nên tụi mình quay lại phác thảo lại.', quiz: { q: 'Our first plan didn’t work, so back to the ___ board!', options: ['white', 'drawing', 'black'], answer: 1, explain: '<span class="kw-idiom">back to the drawing board</span>.' } }
    ]
  },

  3: {
    diaryStarter: 'I recently started ___ and hope to finish it by ___.',
    diary: {
      title: 'Bắt đầu hào hứng, về đích trọn vẹn',
      en: 'Every Monday we <span class="kw-collo">get started</span> on a fresh topic. Sometimes I want to stop halfway, but I remember to <span class="kw-collo">come to an end</span> proudly. After all, <span class="kw-idiom">well begun is half done</span>!',
      vi: 'Thứ Hai nào tụi mình cũng bắt đầu một chủ đề mới. Đôi lúc muốn bỏ dở nhưng mình nhớ đi tới đích thật tự hào. Người ta nói: Khởi đầu tốt là đã đi được nửa chặng đường rồi!',
      trapQuiz: {
        q: '“Kết thúc một sự kiện” là cụm nào?',
        options: ['come to an end', 'go to an end', 'make an end'],
        answer: 0,
        explain: '<span class="kw-collo">come to an end</span>.'
      }
    },
    items: [
      { id: 't3_1', type: 'collo', phrase: 'make a start', ipa: '/meɪk ə stɑːt/', meaning: '<span class="kw-key">Bắt tay khởi động</span> một việc gì.', trap: 'Dùng <span class="kw-trap">make a start (on)</span>.', tip: 'Chỉ cần make a start 5 phút là tự động có đà!', example: 'Let’s <span class="kw-collo">make a start</span> on Topic 03 right now.', exampleVi: 'Hãy bắt tay vào Chủ đề 03 ngay bây giờ nào.', quiz: { q: 'Today is the best day to ___ a start on your habit.', options: ['do', 'make', 'take'], answer: 1, explain: '<span class="kw-collo">make a start</span>.' } },
      { id: 't3_2', type: 'collo', phrase: 'come to an end', ipa: '/kʌm tə ən end/', meaning: '<span class="kw-key">Đi đến hồi kết, kết thúc</span>.', trap: 'Nhớ mạo từ <span class="kw-trap">an</span> trước end.', tip: 'Một bộ phim hay mùa hè khép lại êm đềm.', example: 'The summer holiday finally <span class="kw-collo">came to an end</span>.', exampleVi: 'Kỳ nghỉ hè cuối cùng cũng đã khép lại.', quiz: { q: 'The music festival came to ___ end at 9 p.m.', options: ['a', 'an', 'the'], answer: 1, explain: '<span class="kw-collo">come to an end</span>.' } },
      { id: 't3_3', type: 'collo', phrase: 'set up a club', ipa: '/set ʌp ə klʌb/', meaning: '<span class="kw-key">Thành lập, mở ra</span> một câu lạc bộ/nhóm.', trap: 'Khác với start up (thường chỉ công ty khởi nghiệp).', tip: 'Set up = dựng nên từ những viên gạch đầu tiên.', example: 'Grade 9 friends decided to <span class="kw-collo">set up</span> an English club.', exampleVi: 'Nhóm bạn lớp 9 quyết định thành lập câu lạc bộ tiếng Anh.', quiz: { q: 'They want to ___ up a reading club at school.', options: ['put', 'set', 'make'], answer: 1, explain: '<span class="kw-collo">set up</span>.' } },
      { id: 't3_4', type: 'collo', phrase: 'put an end to', ipa: '/pʊt ən end tə/', meaning: '<span class="kw-key">Chấm dứt</span> hẳn một thói quen xấu.', trap: 'Dùng <span class="kw-trap">put an end to + N/V-ing</span>.', tip: 'Tạm biệt thói quen trì hoãn!',
      example: 'A 5-minute timer helps <span class="kw-collo">put an end</span> <span class="kw-trap">to</span> delaying.', exampleVi: 'Hẹn giờ 5 phút giúp chấm dứt thói quen trì hoãn.', quiz: { q: 'It’s time to put an end ___ messy notes.', options: ['to', 'for', 'with'], answer: 0, explain: '<span class="kw-collo">put an end to</span>.' } },
      { id: 't3_5', type: 'idiom', phrase: 'from scratch', ipa: '/frəm skrætʃ/', meaning: '<span class="kw-key">Từ con số 0</span>, từ đầu hoàn toàn.', literal: 'Từ vạch xuất phát ban đầu ✏️', trap: 'Dùng với <span class="kw-trap">from</span> (không dùng at).', tip: 'Tự làm bánh từ bột mì thay vì mua sẵn = from scratch.', example: 'Minh baked strawberry cookies <span class="kw-idiom">from scratch</span>.', exampleVi: 'Minh tự nướng bánh quy dâu từ đầu luôn.', quiz: { q: 'She built the cute poster from ___.', options: ['zero', 'scratch', 'mark'], answer: 1, explain: '<span class="kw-idiom">from scratch</span>.' } },
      { id: 't3_6', type: 'idiom', phrase: 'well begun is half done', ipa: '/wel bɪˈɡʌn ɪz hɑːf dʌn/', meaning: '<span class="kw-key">Đầu xuôi đuôi lọt</span>, bắt đầu tốt là xong một nửa.', literal: 'Bắt đầu tốt là xong nửa rồi 🌟', trap: 'Câu châm ngôn rất hợp đưa vào bài viết.', tip: 'Mở app mỗi ngày là xong 50% rồi!', example: 'Open the Blind Box first — <span class="kw-idiom">well begun is half done</span>!', exampleVi: 'Mở Hộp Mù trước đi — đầu xuôi đuôi lọt mà!', quiz: { q: '“Đầu xuôi đuôi lọt” tiếng Anh là:', options: ['Well begun is half done', 'Call it a day', 'Once in a blue moon'], answer: 0, explain: '<span class="kw-idiom">well begun is half done</span>.' } },
      { id: 't3_7', type: 'idiom', phrase: 'wrap things up', ipa: '/ræp θɪŋz ʌp/', meaning: '<span class="kw-key">Gói ghém, hoàn tất nốt</span> cho gọn.', literal: 'Gói các thứ lại như gói quà 🎁', trap: 'Cụm thân thiện trong nhóm làm bài.', tip: 'Kết thúc buổi học gọn ghẽ.', example: 'Let’s <span class="kw-idiom">wrap things up</span> and save our diary.', exampleVi: 'Tụi mình hoàn tất nốt và lưu nhật ký nhé.', quiz: { q: 'We have five minutes left to wrap things ___.', options: ['down', 'up', 'in'], answer: 1, explain: '<span class="kw-idiom">wrap things up</span>.' } }
    ]
  },

  4: {
    diaryStarter: 'One small success that made me smile recently was ___!',
    diary: {
      title: 'Thất bại nhỏ dạy bài học lớn',
      en: 'Last month I didn’t <span class="kw-collo">achieve my goal</span> on the first try, so I learned to <span class="kw-collo">learn from mistakes</span>. This week, my vocabulary game <span class="kw-idiom">paid off</span> and <span class="kw-idiom">practice makes perfect</span>!',
      vi: 'Tháng trước mình chưa đạt mục tiêu ngay lần đầu nên học cách rút kinh nghiệm từ lỗi sai. Tuần này công sức đã được đền đáp — đúng là có công mài sắt có ngày nên kim!',
      trapQuiz: {
        q: '“Đạt được mục tiêu” dùng động từ nào tự nhiên nhất?',
        options: ['achieve a goal', 'do a goal', 'make a target'],
        answer: 0,
        explain: '<span class="kw-collo">achieve / reach a goal</span>.'
      }
    },
    items: [
      { id: 't4_1', type: 'collo', phrase: 'achieve a goal', ipa: '/əˈtʃiːv ə ɡəʊl/', meaning: '<span class="kw-key">Đạt được mục tiêu</span> đề ra.', trap: 'Dùng <span class="kw-trap">achieve / reach</span> a goal.', tip: 'Mục tiêu nhỏ hôm nay = 1 Hộp mù!', example: 'Step by step, Minh will <span class="kw-collo">achieve her goal</span>.', exampleVi: 'Từng bước một, Minh sẽ đạt được mục tiêu của mình.', quiz: { q: 'She worked calmly to ___ her study goal.', options: ['achieve', 'do', 'take'], answer: 0, explain: '<span class="kw-collo">achieve a goal</span>.' } },
      { id: 't4_2', type: 'collo', phrase: 'succeed in', ipa: '/səkˈsiːd ɪn/', meaning: '<span class="kw-key">Thành công trong</span> việc gì.', trap: 'Sau <span class="kw-trap">in</span> bắt buộc là <span class="kw-trap">V-ing</span> hoặc Danh từ!', tip: 'Nhớ công thức vàng: succeed <span class="kw-key">IN</span> + V-ing.', example: 'He <span class="kw-collo">succeeded</span> <span class="kw-trap">in</span> keeping a 14-day streak.', exampleVi: 'Bạn ấy đã thành công giữ chuỗi 14 ngày.', quiz: { q: 'Minh succeeded ___ learning 20 new idioms.', options: ['at', 'in', 'to'], answer: 1, explain: '<span class="kw-collo">succeed in + V-ing</span>.' } },
      { id: 't4_3', type: 'collo', phrase: 'learn from mistakes', ipa: '/lɜːn frəm mɪˈsteɪks/', meaning: '<span class="kw-key">Học hỏi từ lỗi sai</span>.', trap: 'Giới từ <span class="kw-trap">from</span>.', tip: 'Mỗi lỗi sai là một người thầy đáng yêu!', example: 'Great learners always <span class="kw-collo">learn</span> <span class="kw-trap">from</span> their <span class="kw-collo">mistakes</span>.', exampleVi: 'Người học giỏi luôn biết rút kinh nghiệm từ lỗi sai.', quiz: { q: 'It is smart to learn ___ your mistakes.', options: ['with', 'from', 'by'], answer: 1, explain: '<span class="kw-collo">learn from mistakes</span>.' } },
      { id: 't4_4', type: 'collo', phrase: 'overcome difficulties', ipa: '/ˌəʊvəˈkʌm ˈdɪfɪkəltiz/', meaning: '<span class="kw-key">Vượt qua khó khăn</span>.', trap: 'Động từ <span class="kw-trap">overcome</span> viết liền 1 từ.', tip: 'Over = qua, come = đi tới → bước qua thử thách!', example: 'Confidence helps you <span class="kw-collo">overcome difficulties</span>.', exampleVi: 'Sự tự tin giúp em vượt qua khó khăn.', quiz: { q: 'Teamwork helped them ___ all difficulties.', options: ['overcome', 'bypass', 'throw'], answer: 0, explain: '<span class="kw-collo">overcome difficulties</span>.' } },
      { id: 't4_5', type: 'idiom', phrase: 'practice makes perfect', ipa: '/ˈpræktɪs meɪks ˈpɜːfɪkt/', meaning: '<span class="kw-key">Có công mài sắt có ngày nên kim</span>.', literal: 'Luyện tập tạo nên sự hoàn hảo ✨', trap: 'Chủ ngữ practice đi với <span class="kw-trap">makes</span> (có s).', tip: 'Cứ 5 phút đều đặn là siêu giỏi!', example: 'Don’t worry about pronunciation — <span class="kw-idiom">practice makes perfect</span>.', exampleVi: 'Đừng ngại phát âm chưa chuẩn — luyện nhiều sẽ hay thôi.', quiz: { q: 'Practice ___ perfect!', options: ['do', 'makes', 'takes'], answer: 1, explain: '<span class="kw-idiom">practice makes perfect</span>.' } },
      { id: 't4_6', type: 'idiom', phrase: 'pay off', ipa: '/peɪ ɒf/', meaning: '<span class="kw-key">Đem lại kết quả xứng đáng</span>, được đền đáp.', literal: 'Được trả công đủ đầy 🌟', trap: 'Không cần tân ngữ khi mang nghĩa này.', tip: 'Những ngày chăm chỉ cuối cùng cũng “pay off”!', example: 'All your daily quizzes finally <span class="kw-idiom">paid off</span>!', exampleVi: 'Tất cả những bài quiz nhỏ mỗi ngày cuối cùng đã được đền đáp!', quiz: { q: 'Her daily effort really paid ___.', options: ['on', 'off', 'in'], answer: 1, explain: '<span class="kw-idiom">pay off</span> = được đền đáp.' } },
      { id: 't4_7', type: 'idiom', phrase: 'hit the jackpot', ipa: '/hɪt ðə ˈdʒækpɒt/', meaning: '<span class="kw-key">Trúng đậm, thành công bất ngờ lớn</span>.', literal: 'Trúng giải độc đắc 🎉', trap: 'Dùng vui khi nhận tin vui siêu bất ngờ.', tip: 'Gặp trúng đề ôn trúng tủ = hit the jackpot!', example: 'I <span class="kw-idiom">hit the jackpot</span> — every idiom on the test was in my notebook!', exampleVi: 'Trúng tủ rồi — thành ngữ nào trong đề cũng có trong sổ tay mình!', quiz: { q: '“Hit the jackpot” diễn tả điều gì?', options: ['Quên bài ở nhà', 'Thành công/may mắn lớn bất ngờ', 'Trễ xe buýt'], answer: 1, explain: '<span class="kw-idiom">hit the jackpot</span>.' } }
    ]
  },

  6: {
    diaryStarter: 'Even when a task is tricky, I try my best to ___!',
    diary: {
      title: 'Cố thêm một chút mỗi ngày',
      en: 'Long readings used to feel tiring, so I decided to <span class="kw-collo">make an effort</span> and read one paragraph at a time. When I <span class="kw-collo">do my best</span>, Mochi cheers because I never <span class="kw-idiom">throw in the towel</span>!',
      vi: 'Bài đọc dài từng làm mình hơi ngán, nên mình quyết định cố gắng đọc từng đoạn một. Khi mình làm hết sức, Mochi vỗ tay cổ vũ vì mình không hề bỏ cuộc!',
      trapQuiz: {
        q: '“Cố gắng hết sức” là cụm nào?',
        options: ['make your best', 'do your best', 'take your best'],
        answer: 1,
        explain: 'Cụm chuẩn là <span class="kw-collo">do your best</span> (khác <span class="kw-trap">make an effort</span>!).'
      }
    },
    items: [
      { id: 't6_1', type: 'collo', phrase: 'make an effort', ipa: '/meɪk ən ˈefət/', meaning: '<span class="kw-key">Nỗ lực, cố gắng</span>.', trap: 'Dùng <span class="kw-trap">make</span> + <span class="kw-trap">an</span> effort.', tip: 'Nhớ cặp hay bẫy: MAKE an effort ↔ DO your best.', example: 'Minh <span class="kw-collo">made an effort</span> to speak English louder.', exampleVi: 'Minh đã cố gắng nói tiếng Anh to rõ hơn.', quiz: { q: 'Please ___ an effort to review 3 cards today.', options: ['do', 'make', 'take'], answer: 1, explain: '<span class="kw-collo">make an effort</span>.' } },
      { id: 't6_2', type: 'collo', phrase: 'do your best', ipa: '/duː jɔː best/', meaning: '<span class="kw-key">Làm hết sức mình</span>.', trap: 'Dùng <span class="kw-trap">do</span> (không dùng make).', tip: 'Chỉ cần làm hết sức là quá đáng khen rồi!', example: 'Just <span class="kw-collo">do your best</span> and stay cheerful!', exampleVi: 'Cứ làm hết sức và giữ tinh thần vui vẻ nhé!', quiz: { q: 'Always ___ your best during the mini-game.', options: ['do', 'make', 'have'], answer: 0, explain: '<span class="kw-collo">do your best</span>.' } },
      { id: 't6_3', type: 'collo', phrase: 'try hard', ipa: '/traɪ hɑːd/', meaning: '<span class="kw-key">Cố gắng chăm chỉ</span>.', trap: 'CẤM dùng <span class="kw-trap">hardly</span> (hardly = hầu như không!).', tip: 'Lỗi thi kinh điển nhất lớp 9: hard ≠ hardly!', example: 'She <span class="kw-collo">tries hard</span> to improve step by step.', exampleVi: 'Bạn ấy cố gắng chăm chỉ để tiến bộ từng bước.', quiz: { q: 'Chọn từ đúng: “He tried ___ to win the badge.”', options: ['hardly', 'hard', 'hardness'], answer: 1, explain: '<span class="kw-trap">hardly</span> nghĩa là “hầu như không”, phải dùng <span class="kw-collo">hard</span>.' } },
      { id: 't6_4', type: 'collo', phrase: 'give it a try', ipa: '/ɡɪv ɪt ə traɪ/', meaning: '<span class="kw-key">Thử một lần xem sao</span>.', trap: 'Cũng gặp <span class="kw-trap">give it a shot</span>.', tip: 'Chưa thử sao biết mình làm được đúng không?', example: 'Don’t be shy — <span class="kw-collo">give it a try</span>!', exampleVi: 'Đừng ngại nhé — cứ thử một lần xem sao!', quiz: { q: 'This game is fun; why not give it a ___?', options: ['try', 'doing', 'work'], answer: 0, explain: '<span class="kw-collo">give it a try</span>.' } },
      { id: 't6_5', type: 'idiom', phrase: 'never give up', ipa: '/ˈnevə ɡɪv ʌp/', meaning: '<span class="kw-key">Đừng bao giờ bỏ cuộc</span>.', literal: 'Không buông tay 💪', trap: 'Sau give up dùng <span class="kw-trap">V-ing</span>.', tip: 'Câu khẩu hiệu truyền lửa kinh điển!', example: 'If a quiz is tricky, <span class="kw-idiom">never give up</span> — read the color hint!', exampleVi: 'Nếu câu đố khó, đừng bỏ cuộc — nhìn gợi ý màu sắc nha!', quiz: { q: 'She refused to give ___ even after two wrong tries.', options: ['in', 'up', 'out'], answer: 1, explain: '<span class="kw-idiom">give up</span> = bỏ cuộc.' } },
      { id: 't6_6', type: 'idiom', phrase: 'throw in the towel', ipa: '/θrəʊ ɪn ðə ˈtaʊəl/', meaning: '<span class="kw-key">Đầu hàng, bỏ cuộc</span>.', literal: 'Ném chiếc khăn trắng vào sàn đấu 🥊', trap: 'Thường đi với câu phủ định “don’t…”.', tip: 'Huấn luyện viên ném khăn khi muốn xin dừng trận đấu.', example: 'You are so close — don’t <span class="kw-idiom">throw in the towel</span> now!', exampleVi: 'Gần tới đích rồi — đừng bỏ cuộc bây giờ nhé!', quiz: { q: '“Throw in the towel” nghĩa là gì?', options: ['Đi tắm', 'Bỏ cuộc/đầu hàng', 'Giặt khăn'], answer: 1, explain: '<span class="kw-idiom">throw in the towel</span> = bỏ cuộc.' } },
      { id: 't6_7', type: 'idiom', phrase: 'keep your fingers crossed', ipa: '/kiːp jɔː ˈfɪŋɡəz krɒst/', meaning: '<span class="kw-key">Cầu mong mọi điều may mắn</span>.', literal: 'Bắt chéo hai ngón tay 🤞', trap: 'Nhớ có <span class="kw-trap">crossed</span> (đuôi -ed).', tip: 'Hành động đáng yêu khi mong điểm cao!', example: 'I am <span class="kw-idiom">keeping my fingers crossed</span> for your test result.', exampleVi: 'Mình đang cầu chúc kết quả thi của bạn thật cao nha.', quiz: { q: 'Keep your fingers ___ for good luck!', options: ['cross', 'crossed', 'crossing'], answer: 1, explain: '<span class="kw-idiom">keep your fingers crossed</span>.' } }
    ]
  },

  10: {
    diaryStarter: 'I agree with my friend that ___ because ___.',
    diary: {
      title: 'Tranh luận văn minh ở lớp',
      en: 'In group work, we don’t always <span class="kw-collo">reach an agreement</span> right away. Still, I politely <span class="kw-collo">share my opinion</span> and listen carefully until we find <span class="kw-idiom">common ground</span>!',
      vi: 'Trong làm việc nhóm không phải lúc nào cũng đồng ý ngay. Tụi mình vẫn lịch sự nêu ý kiến và lắng nghe nhau cho đến khi tìm được tiếng nói chung!',
      trapQuiz: {
        q: '“Đồng ý với ai” dùng giới từ nào?',
        options: ['agree to someone', 'agree with someone', 'agree at someone'],
        answer: 1,
        explain: 'Đồng ý với người → <span class="kw-collo">agree with</span>!'
      }
    },
    items: [
      { id: 't10_1', type: 'collo', phrase: 'reach an agreement', ipa: '/riːtʃ ən əˈɡriːmənt/', meaning: '<span class="kw-key">Đi đến thống nhất, đồng ý chung</span>.', trap: 'Dùng <span class="kw-trap">reach</span> (không dùng arrive).', tip: 'Chạm tay tới cùng một điểm đồng ý.', example: 'Finally, the class <span class="kw-collo">reached an agreement</span> on the class song.', exampleVi: 'Cuối cùng cả lớp cũng thống nhất được bài hát của lớp.', quiz: { q: 'The team managed to ___ an agreement happily.', options: ['reach', 'take', 'do'], answer: 0, explain: '<span class="kw-collo">reach an agreement</span>.' } },
      { id: 't10_2', type: 'collo', phrase: 'strongly disagree', ipa: '/ˈstrɒŋli ˌdɪsəˈɡriː/', meaning: '<span class="kw-key">Hoàn toàn không đồng ý</span>.', trap: 'Dùng trạng từ <span class="kw-trap">strongly</span> (không dùng heavily).', tip: 'Cặp đẹp: strongly agree / strongly disagree.', example: 'I <span class="kw-collo">strongly disagree</span> with skipping breakfast.', exampleVi: 'Mình hoàn toàn không đồng tình với việc nhịn ăn sáng.', quiz: { q: 'They ___ disagree with that unfair rule.', options: ['heavily', 'strongly', 'loudly'], answer: 1, explain: '<span class="kw-collo">strongly disagree</span>.' } },
      { id: 't10_3', type: 'collo', phrase: 'share an opinion', ipa: '/ʃeər ən əˈpɪnjən/', meaning: '<span class="kw-key">Chia sẻ quan điểm</span>.', trap: 'Cũng gặp <span class="kw-trap">express an opinion</span>.', tip: 'Đừng ngại nêu ý kiến tích cực của mình nhé.', example: 'Feel free to <span class="kw-collo">share your opinion</span> kindly.', exampleVi: 'Cứ thoải mái chia sẻ ý kiến một cách nhẹ nhàng nhé.', quiz: { q: 'Students were encouraged to ___ their opinions.', options: ['express', 'do', 'bring'], answer: 0, explain: '<span class="kw-collo">express / share an opinion</span>.' } },
      { id: 't10_4', type: 'collo', phrase: 'make a compromise', ipa: '/meɪk ə ˈkɒmprəmaɪz/', meaning: '<span class="kw-key">Nhượng bộ hài hòa</span> để hai bên đều vui.', trap: 'Dùng <span class="kw-trap">make</span> hoặc <span class="kw-trap">reach</span>.', tip: 'Mỗi bên lùi nửa bước là hòa thuận ngay.', example: 'We <span class="kw-collo">made a compromise</span>: study first, then watch cartoons.', exampleVi: 'Hai chị em thỏa hiệp: học xong rồi xem hoạt hình.', quiz: { q: 'They made a fair ___ about movie night.', options: ['compromise', 'favor', 'effort'], answer: 0, explain: '<span class="kw-collo">make a compromise</span>.' } },
      { id: 't10_5', type: 'idiom', phrase: 'meet someone halfway', ipa: '/miːt ˈsʌmwʌn ˌhɑːfˈweɪ/', meaning: '<span class="kw-key">Thỏa hiệp, mỗi bên nhường một nửa</span>.', literal: 'Gặp nhau ở giữa đường 🤝', trap: 'Dùng giữa người thân/bạn bè rất hay.', tip: 'Đi nửa chặng đường gặp nhau là ấm áp nhất.', example: 'Let’s <span class="kw-idiom">meet each other halfway</span> on the group poster.', exampleVi: 'Tụi mình cùng dung hòa ý tưởng làm áp phích nhé.', quiz: { q: 'To solve the argument, both sides met ___.', options: ['halfway', 'halfday', 'halftime'], answer: 0, explain: '<span class="kw-idiom">meet halfway</span>.' } },
      { id: 't10_6', type: 'idiom', phrase: 'agree to disagree', ipa: '/əˈɡriː tə ˌdɪsəˈɡriː/', meaning: '<span class="kw-key">Tôn trọng sự khác biệt ý kiến</span>.', literal: 'Đồng ý rằng mình khác nhau 💬', trap: 'Cực lịch sự khi nói chuyện về sở thích.', tip: 'Mình thích mèo, bạn thích chó — vẫn vui vẻ bên nhau!', example: 'I prefer pink and you prefer blue — let’s <span class="kw-idiom">agree to disagree</span>!', exampleVi: 'Tớ thích hồng cậu thích xanh — tụi mình tôn trọng gu riêng nha!', quiz: { q: '“Agree to disagree” nghĩa là:', options: ['Cãi nhau tiếp', 'Vui vẻ tôn trọng ý kiến khác nhau', 'Không bao giờ nói chuyện'], answer: 1, explain: '<span class="kw-idiom">agree to disagree</span>.' } },
      { id: 't10_7', type: 'idiom', phrase: 'on the same page', ipa: '/ɒn ðə seɪm peɪdʒ/', meaning: '<span class="kw-key">Cùng hiểu một ý, đồng lòng</span>.', literal: 'Đang mở cùng một trang sách 📖', trap: 'Nhớ giới từ <span class="kw-trap">on</span>.', tip: 'Cả nhóm cùng đọc 1 trang → phối hợp cực mượt!', example: 'Before starting, let’s make sure we are <span class="kw-idiom">on the same page</span>.', exampleVi: 'Trước khi làm, hãy chắc chắn tụi mình hiểu giống nhau nhé.', quiz: { q: 'Are we all on the same ___ about the plan?', options: ['book', 'page', 'desk'], answer: 1, explain: '<span class="kw-idiom">on the same page</span>.' } }
    ]
  },

  11: {
    diaryStarter: 'Today I want to praise ___ for ___!',
    diary: {
      title: 'Lời khen ấm áp mỗi ngày',
      en: 'Our teacher loves to <span class="kw-collo">give praise</span> when students try sincerely. Instead of harsh words, she offers <span class="kw-collo">constructive criticism</span>. Hearing “<span class="kw-idiom">hats off to you</span>!” made my whole afternoon sparkle!',
      vi: 'Cô giáo luôn dành lời khen khi học sinh cố gắng thật lòng. Thay vì chê nặng lời, cô luôn góp ý mang tính xây dựng. Nghe cô khen “Ngả mũ khâm phục em!” làm buổi chiều mình sáng bừng!',
      trapQuiz: {
        q: '“Góp ý mang tính xây dựng” là cụm nào?',
        options: ['constructive criticism', 'heavy criticism', 'loud praise'],
        answer: 0,
        explain: '<span class="kw-collo">constructive criticism</span>.'
      }
    },
    items: [
      { id: 't11_1', type: 'collo', phrase: 'constructive criticism', ipa: '/kənˈstrʌktɪv ˈkrɪtɪsɪzəm/', meaning: '<span class="kw-key">Lời góp ý mang tính xây dựng</span>.', trap: 'Khác với chỉ trích gay gắt (harsh criticism).', tip: 'Construct = xây dựng → góp ý giúp bạn giỏi hơn!', example: 'Good teachers give gentle, <span class="kw-collo">constructive criticism</span>.', exampleVi: 'Giáo viên giỏi luôn góp ý nhẹ nhàng và mang tính xây dựng.', quiz: { q: 'She welcomes ___ criticism to improve her writing.', options: ['constructive', 'broken', 'tall'], answer: 0, explain: '<span class="kw-collo">constructive criticism</span>.' } },
      { id: 't11_2', type: 'collo', phrase: 'pay a compliment', ipa: '/peɪ ə ˈkɒmplɪmənt/', meaning: '<span class="kw-key">Dành lời khen</span> cho ai.', trap: 'Dùng <span class="kw-trap">pay</span> (giống pay attention!).', tip: 'Trao đi một lời khen ngọt ngào mỗi ngày.', example: 'Lan <span class="kw-collo">paid me a compliment</span> on my neat handwriting.', exampleVi: 'Lan khen chữ viết tay của mình gọn gàng.', quiz: { q: 'He paid her a lovely ___ on her drawing.', options: ['compliment', 'complaint', 'prize'], answer: 0, explain: '<span class="kw-collo">pay a compliment</span> (đừng nhầm complaint = phàn nàn!).' } },
      { id: 't11_3', type: 'collo', phrase: 'earn praise', ipa: '/ɜːn preɪz/', meaning: '<span class="kw-key">Nhận được / xứng đáng lời khen</span>.', trap: 'Cũng dùng <span class="kw-trap">win / receive praise</span>.', tip: 'Cố gắng chân thành sẽ tự nhiên gặt hái lời khen.', example: 'Minh’s polite attitude <span class="kw-collo">earned praise</span> from everyone.', exampleVi: 'Thái độ lễ phép của Minh được mọi người khen ngợi.', quiz: { q: 'Her tidy project earned high ___ from the teacher.', options: ['praise', 'fault', 'noise'], answer: 0, explain: '<span class="kw-collo">earn praise</span>.' } },
      { id: 't11_4', type: 'collo', phrase: 'find fault with', ipa: '/faɪnd fɔːlt wɪð/', meaning: '<span class="kw-key">Bới móc, chê bai lỗi</span> của ai.', trap: 'Nhớ giới từ <span class="kw-trap">with</span>.', tip: 'Thay vì find fault with, hãy tìm điểm đáng khen nhé!', example: 'Try not to always <span class="kw-collo">find fault</span> <span class="kw-trap">with</span> yourself.', exampleVi: 'Đừng lúc nào cũng tự soi lỗi của chính mình nha.', quiz: { q: 'He tends to find fault ___ small details.', options: ['with', 'at', 'on'], answer: 0, explain: '<span class="kw-collo">find fault with</span>.' } },
      { id: 't11_5', type: 'idiom', phrase: 'hats off to you', ipa: '/hæts ɒf tə juː/', meaning: '<span class="kw-key">Thật khâm phục bạn quá!</span>', literal: 'Ngả mũ chào bạn 🎩', trap: 'Dạng số nhiều <span class="kw-trap">hats off</span>.', tip: 'Cách khen ngầu và thân thiện!', example: '<span class="kw-idiom">Hats off to you</span> for keeping a 20-day streak!', exampleVi: 'Khâm phục Minh thật sự vì giữ chuỗi 20 ngày liên tiếp!', quiz: { q: '___ off to you for finishing early!', options: ['Shoes', 'Hats', 'Gloves'], answer: 1, explain: '<span class="kw-idiom">hats off to you</span>.' } },
      { id: 't11_6', type: 'idiom', phrase: 'a pat on the back', ipa: '/ə pæt ɒn ðə bæk/', meaning: '<span class="kw-key">Lời khích lệ, tự khen thưởng bản thân</span>.', literal: 'Cái vỗ nhẹ lên lưng 👏', trap: 'Hay đi với <span class="kw-trap">give yourself</span>.', tip: 'Xong 5 phút học → tự vỗ nhẹ khen mình!', example: 'You finished Daily Quest — give yourself <span class="kw-idiom">a pat on the back</span>!', exampleVi: 'Hoàn thành nhiệm vụ ngày rồi — tự vỗ vai khen mình đi nào!', quiz: { q: 'She deserves a pat on the ___ for her kindness.', options: ['back', 'knee', 'nose'], answer: 0, explain: '<span class="kw-idiom">a pat on the back</span>.' } },
      { id: 't11_7', type: 'idiom', phrase: 'sing someone’s praises', ipa: '/sɪŋ ˈsʌmwʌnz ˈpreɪzɪz/', meaning: '<span class="kw-key">Hết lời ca ngợi ai</span>.', literal: 'Hát vang lời khen ngợi 🎶', trap: 'Luôn có <span class="kw-trap">praises</span> (số nhiều).', tip: 'Khen bạn nồng nhiệt như đang hát luôn!', example: 'Mom always <span class="kw-idiom">sings Minh’s praises</span> when she helps out.', exampleVi: 'Mẹ luôn hết lời khen mỗi khi Minh phụ giúp việc nhà.', quiz: { q: 'The coach sang her ___ after the friendly match.', options: ['songs', 'praises', 'stories'], answer: 1, explain: '<span class="kw-idiom">sing someone’s praises</span>.' } }
    ]
  },

  12: {
    diaryStarter: 'A great piece of advice I remember is ___!',
    diary: {
      title: 'Lời khuyên vàng từ cô giáo',
      en: 'Yesterday my teacher <span class="kw-collo">gave me a piece of advice</span>: “Don’t cram everything the night before!” I promised to <span class="kw-collo">follow her advice</span> because <span class="kw-idiom">better safe than sorry</span>!',
      vi: 'Hôm qua cô cho mình một lời khuyên: Đừng nhồi nhét tất cả vào đêm trước khi thi! Mình hứa sẽ làm theo vì cẩn tắc vô áy náy!',
      trapQuiz: {
        q: '“Một lời khuyên” viết thế nào MỚI ĐÚNG?',
        options: ['an advice', 'a piece of advice', 'many advices'],
        answer: 1,
        explain: '<span class="kw-trap">advice</span> là danh từ KHÔNG đếm được → phải dùng <span class="kw-collo">a piece of advice</span>!'
      }
    },
    items: [
      { id: 't12_1', type: 'collo', phrase: 'a piece of advice', ipa: '/ə piːs əv ədˈvaɪs/', meaning: '<span class="kw-key">Một lời khuyên</span>.', trap: 'BẪY SỐ 1 ĐỀ THI: Cấm nói <span class="kw-trap">an advice / advices</span>!', tip: 'Advice không đếm được giống water/progress.', example: 'Ms Ngan gave me <span class="kw-collo">a useful piece of advice</span>.', exampleVi: 'Cô Ngân đã dành cho mình một lời khuyên thật hữu ích.', quiz: { q: 'Let me give you ___ of advice.', options: ['an advice', 'a piece', 'many advices'], answer: 1, explain: '<span class="kw-collo">a piece of advice</span>.' } },
      { id: 't12_2', type: 'collo', phrase: 'follow someone’s advice', ipa: '/ˈfɒləʊ ˈsʌmwʌnz ədˈvaɪs/', meaning: '<span class="kw-key">Làm theo lời khuyên</span>.', trap: 'Cũng gặp <span class="kw-trap">take someone’s advice</span>.', tip: 'Động từ advise (có s) ≠ danh từ advice (có c).', example: 'I decided to <span class="kw-collo">follow Mom’s advice</span> and sleep earlier.', exampleVi: 'Mình quyết định nghe lời mẹ đi ngủ sớm hơn.', quiz: { q: 'You should ___ the doctor’s advice.', options: ['follow', 'listen', 'hear'], answer: 0, explain: '<span class="kw-collo">follow / take advice</span>.' } },
      { id: 't12_3', type: 'collo', phrase: 'issue a warning', ipa: '/ˈɪʃuː ə ˈwɔːnɪŋ/', meaning: '<span class="kw-key">Đưa ra lời cảnh báo</span>.', trap: 'Đọc là /ˈɪʃuː/ (hoặc Anh-Anh /ˈɪsjuː/).', tip: 'Trường học hoặc dự báo thời tiết phát đi cảnh báo.', example: 'The radio <span class="kw-collo">issued a warning</span> about heavy rain.', exampleVi: 'Đài phát thanh đưa ra cảnh báo về mưa lớn.', quiz: { q: 'Weather experts ___ a warning before the storm.', options: ['issued', 'did', 'said'], answer: 0, explain: '<span class="kw-collo">issue a warning</span>.' } },
      { id: 't12_4', type: 'collo', phrase: 'warn someone against', ipa: '/wɔːn ˈsʌmwʌn əˈɡenst/', meaning: '<span class="kw-key">Cảnh báo ai đừng làm gì</span>.', trap: 'Sau <span class="kw-trap">against</span> dùng <span class="kw-trap">V-ing</span>.', tip: 'Also: warn someone not to V.', example: 'Dad <span class="kw-collo">warned me</span> <span class="kw-trap">against</span> staying up too late.', exampleVi: 'Ba dặn mình đừng thức quá khuya.', quiz: { q: 'She warned us ___ clicking strange links.', options: ['for', 'against', 'with'], answer: 1, explain: '<span class="kw-collo">warn against + V-ing</span>.' } },
      { id: 't12_5', type: 'idiom', phrase: 'better safe than sorry', ipa: '/ˈbetə seɪf ðæn ˈsɒri/', meaning: '<span class="kw-key">Cẩn tắc vô áy náy</span> (cẩn thận vẫn hơn).', literal: 'An toàn còn hơn tiếc nuối 🛡️', trap: 'Dùng rất hay trong văn nói và viết.', tip: 'Lưu mã sao lưu tiến độ — better safe than sorry!', example: 'Save your backup code once a week — <span class="kw-idiom">better safe than sorry</span>.', exampleVi: 'Lưu mã sao lưu mỗi tuần một lần cho chắc ăn nhé.', quiz: { q: 'Bring a light jacket just in case: better ___ than sorry.', options: ['warm', 'safe', 'good'], answer: 1, explain: '<span class="kw-idiom">better safe than sorry</span>.' } },
      { id: 't12_6', type: 'idiom', phrase: 'think twice', ipa: '/θɪŋk twaɪs/', meaning: '<span class="kw-key">Suy nghĩ kỹ trước khi quyết định</span>.', literal: 'Nghĩ hai lần 🤔', trap: 'Hay đi với <span class="kw-trap">before + V-ing</span>.', tip: 'Uốn lưỡi 7 lần trước khi nói!', example: '<span class="kw-idiom">Think twice</span> before clicking “submit” on your exam.', exampleVi: 'Hãy kiểm tra kỹ trước khi bấm nộp bài thi nhé.', quiz: { q: 'You should think ___ before posting private info.', options: ['once', 'twice', 'ten'], answer: 1, explain: '<span class="kw-idiom">think twice</span>.' } },
      { id: 't12_7', type: 'idiom', phrase: 'look before you leap', ipa: '/lʊk bɪˈfɔː juː liːp/', meaning: '<span class="kw-key">Cân nhắc kỹ trước khi hành động</span>.', literal: 'Nhìn kỹ trước khi nhảy 🐸', trap: 'Leap = nhảy vọt qua.', tip: 'Như chú ếch nhìn mặt ao trước khi bật nhảy.', example: 'Always <span class="kw-idiom">look before you leap</span> when choosing a big plan.', exampleVi: 'Hãy luôn quan sát kỹ trước khi chọn kế hoạch lớn.', quiz: { q: '“Look before you leap” khuyên điều gì?', options: ['Chạy thật nhanh', 'Cân nhắc kỹ trước khi làm', 'Đừng tập thể dục'], answer: 1, explain: '<span class="kw-idiom">look before you leap</span>.' } }
    ]
  },

  13: {
    diaryStarter: 'People say I am ___ because I always ___!',
    diary: {
      title: 'Vẻ đẹp đến từ trái tim ấm áp',
      en: 'My best friend has a <span class="kw-collo">warm smile</span> and a <span class="kw-collo">sense of humor</span>. She always tries to <span class="kw-collo">behave politely</span>. My mom reminds me: never <span class="kw-idiom">judge a book by its cover</span>!',
      vi: 'Bạn thân của mình có nụ cười ấm áp và khiếu hài hước. Bạn ấy luôn cư xử lễ phép. Mẹ nhắc mình: đừng bao giờ đánh giá người khác qua vẻ bề ngoài nhé!',
      trapQuiz: {
        q: '“Khiếu hài hước” tiếng Anh là cụm nào?',
        options: ['sense of humor', 'taste of humor', 'feel of humor'],
        answer: 0,
        explain: '<span class="kw-collo">sense of humor</span>.'
      }
    },
    items: [
      { id: 't13_1', type: 'collo', phrase: 'sense of humor', ipa: '/sens əv ˈhjuːmə/', meaning: '<span class="kw-key">Khiếu hài hước</span> vui tính.', trap: 'Anh-Anh viết humour, Anh-Mỹ viết humor.', tip: 'Có sense of humor đi đâu cũng dễ kết bạn!', example: 'Mochi’s owner has a wonderful <span class="kw-collo">sense of humor</span>.', exampleVi: 'Cô chủ của Mochi có khiếu hài hước tuyệt vời.', quiz: { q: 'He has a great ___ of humor.', options: ['sense', 'mind', 'feel'], answer: 0, explain: '<span class="kw-collo">sense of humor</span>.' } },
      { id: 't13_2', type: 'collo', phrase: 'make a good impression', ipa: '/meɪk ə ɡʊd ɪmˈpreʃn/', meaning: '<span class="kw-key">Tạo ấn tượng tốt</span>.', trap: 'Đi kèm giới từ <span class="kw-trap">on</span> someone.', tip: 'Nụ cười tươi luôn tạo ấn tượng đẹp đầu tiên.', example: 'A polite greeting <span class="kw-collo">makes a good impression</span> <span class="kw-trap">on</span> teachers.', exampleVi: 'Lời chào lễ phép tạo ấn tượng rất tốt với thầy cô.', quiz: { q: 'She made a good impression ___ the new class.', options: ['at', 'on', 'to'], answer: 1, explain: '<span class="kw-collo">make an impression on</span>.' } },
      { id: 't13_3', type: 'collo', phrase: 'warm smile', ipa: '/wɔːm smaɪl/', meaning: '<span class="kw-key">Nụ cười ấm áp</span>, thân thiện.', trap: 'Khác với “bright smile” (nụ cười rạng rỡ) — cả hai đều đẹp!', tip: 'Tính từ ghép gợi cảm xúc ấm áp.', example: 'Grandma greeted us with a <span class="kw-collo">warm smile</span>.', exampleVi: 'Bà ngoại chào đón tụi mình bằng nụ cười ấm áp.', quiz: { q: 'She welcomed the guest with a ___ smile.', options: ['warm', 'heavy', 'loud'], answer: 0, explain: '<span class="kw-collo">warm smile</span>.' } },
      { id: 't13_4', type: 'collo', phrase: 'behave politely', ipa: '/bɪˈheɪv pəˈlaɪtli/', meaning: '<span class="kw-key">Cư xử lễ phép, lịch sự</span>.', trap: 'Sau động từ behave dùng <span class="kw-trap">trạng từ</span> (-ly).', tip: 'Ngọc Minh ngoan ngoãn = always behave politely!', example: 'Children should <span class="kw-collo">behave politely</span> toward elders.', exampleVi: 'Chúng mình nên cư xử lễ phép với người lớn tuổi.', quiz: { q: 'Please behave ___ during the school ceremony.', options: ['polite', 'politely', 'politeness'], answer: 1, explain: 'Bổ nghĩa cho động từ behave cần trạng từ <span class="kw-collo">politely</span>.' } },
      { id: 't13_5', type: 'idiom', phrase: 'heart of gold', ipa: '/hɑːt əv ɡəʊld/', meaning: '<span class="kw-key">Tấm lòng vàng</span>, rất tốt bụng.', literal: 'Trái tim bằng vàng 💛', trap: 'Dùng với <span class="kw-trap">have a heart of gold</span>.', tip: 'Khen người cực kỳ nhân hậu và hay giúp đỡ.', example: 'My mom has a <span class="kw-idiom">heart of gold</span>.', exampleVi: 'Mẹ mình có một tấm lòng nhân hậu tuyệt vời.', quiz: { q: 'A very kind person has a heart of ___.', options: ['silver', 'gold', 'wood'], answer: 1, explain: '<span class="kw-idiom">heart of gold</span>.' } },
      { id: 't13_6', type: 'idiom', phrase: 'judge a book by its cover', ipa: '/dʒʌdʒ ə bʊk baɪ ɪts ˈkʌvə/', meaning: '<span class="kw-key">Trông mặt mà bắt hình dong</span> (đánh giá qua vẻ ngoài).', literal: 'Phán xét cuốn sách qua cái bìa 📕', trap: 'Thường đi với <span class="kw-trap">Don’t / Never</span>.', tip: 'Cuốn sách bìa giản dị bên trong vẫn đầy phép màu!', example: 'Never <span class="kw-idiom">judge a book by its cover</span>!', exampleVi: 'Đừng bao giờ đánh giá ai chỉ qua vẻ bề ngoài!', quiz: { q: 'Don’t judge a ___ by its cover.', options: ['bag', 'book', 'pen'], answer: 1, explain: '<span class="kw-idiom">judge a book by its cover</span>.' } },
      { id: 't13_7', type: 'idiom', phrase: 'social butterfly', ipa: '/ˈsəʊʃl ˈbʌtəflaɪ/', meaning: '<span class="kw-key">Người hòa đồng, thích giao lưu</span> kết bạn.', literal: 'Chú bướm xã giao 🦋', trap: 'Nghĩa tích cực, vui tươi.', tip: 'Luôn vui vẻ trò chuyện với mọi nhóm bạn.', example: 'Lan is a <span class="kw-idiom">social butterfly</span> — she knows everyone in Grade 9!', exampleVi: 'Lan cực kỳ hòa đồng — bạn ấy quen hết cả khối 9 luôn!', quiz: { q: 'A friendly person who loves chatting with everyone is a social ___.', options: ['cat', 'butterfly', 'bee'], answer: 1, explain: '<span class="kw-idiom">social butterfly</span>.' } }
    ]
  },

  21: {
    diaryStarter: 'An unforgettable experience I had was ___!',
    diary: {
      title: 'Kỷ niệm khó quên tuổi 14',
      en: 'Last summer I had an <span class="kw-collo">unforgettable experience</span> at the science camp. I decided to <span class="kw-collo">step out of my comfort zone</span> and give a short talk. Now I can say I truly <span class="kw-idiom">had the time of my life</span>!',
      vi: 'Hè rồi mình có trải nghiệm khó quên ở trại khoa học. Mình bước ra khỏi vùng an toàn để thuyết trình ngắn. Giờ nhớ lại vẫn thấy đó là khoảng thời gian tuyệt nhất!',
      trapQuiz: {
        q: '“Cảm giác đã từng trải qua” (kỷ niệm khó quên): chọn tính từ đúng.',
        options: ['unforgettable experience', 'unforgotten feeling', 'forgetting day'],
        answer: 0,
        explain: '<span class="kw-collo">unforgettable experience</span>.'
      }
    },
    items: [
      { id: 't21_1', type: 'collo', phrase: 'unforgettable experience', ipa: '/ˌʌnfəˈɡetəbl ɪkˈspɪəriəns/', meaning: '<span class="kw-key">Trải nghiệm khó quên</span>.', trap: 'Dùng mạo từ <span class="kw-trap">an</span> trước unforgettable.', tip: 'Mỗi chuyến đi lớp 9 đều là một kỷ niệm đẹp.', example: 'Our school trip was an <span class="kw-collo">unforgettable experience</span>.', exampleVi: 'Chuyến đi cùng lớp là trải nghiệm không thể nào quên.', quiz: { q: 'Camping under the stars was an ___ experience.', options: ['unforgettable', 'empty', 'slow'], answer: 0, explain: '<span class="kw-collo">unforgettable experience</span>.' } },
      { id: 't21_2', type: 'collo', phrase: 'gain experience', ipa: '/ɡeɪn ɪkˈspɪəriəns/', meaning: '<span class="kw-key">Tích lũy kinh nghiệm</span>.', trap: 'Khi chỉ “kinh nghiệm”, experience <span class="kw-trap">không đếm được</span> (không có s).', tip: 'Trải nghiệm = đếm được (experiences); kinh nghiệm = không đếm được!', example: 'Helping at the book fair helps you <span class="kw-collo">gain experience</span>.', exampleVi: 'Phụ ở hội sách giúp em tích lũy thêm kinh nghiệm.', quiz: { q: 'She joined the team to ___ experience.', options: ['gain', 'do', 'make'], answer: 0, explain: '<span class="kw-collo">gain experience</span>.' } },
      { id: 't21_3', type: 'collo', phrase: 'vivid memory', ipa: '/ˈvɪvɪd ˈmeməri/', meaning: '<span class="kw-key">Ký ức sống động</span> như mới hôm qua.', trap: 'Vivid = rõ nét, tươi sáng.', tip: 'Kỷ niệm đẹp luôn hiện lên như bức tranh sắc màu.', example: 'I still have a <span class="kw-collo">vivid memory</span> of adopting Mochi.', exampleVi: 'Mình vẫn nhớ như in ngày đón bé Mochi về nhà.', quiz: { q: 'He kept a ___ memory of his first bicycle.', options: ['vivid', 'thick', 'noisy'], answer: 0, explain: '<span class="kw-collo">vivid memory</span>.' } },
      { id: 't21_4', type: 'collo', phrase: 'broaden your horizons', ipa: '/ˈbrɔːdn jɔː həˈraɪznz/', meaning: '<span class="kw-key">Mở rộng tầm mắt / chân trời hiểu biết</span>.', trap: 'Luôn dùng số nhiều <span class="kw-trap">horizons</span>.', tip: 'Đọc sách và học tiếng Anh mỗi ngày giúp mở rộng chân trời!', example: 'Learning English helps <span class="kw-collo">broaden your horizons</span>.', exampleVi: 'Học tiếng Anh giúp mở rộng chân trời kiến thức.', quiz: { q: 'Reading stories helps broaden your ___.', options: ['horizons', 'desks', 'shoes'], answer: 0, explain: '<span class="kw-collo">broaden your horizons</span>.' } },
      { id: 't21_5', type: 'idiom', phrase: 'have the time of your life', ipa: '/hæv ðə taɪm əv jɔː laɪf/', meaning: '<span class="kw-key">Có khoảng thời gian tuyệt vời nhất đời</span>.', literal: 'Giữ khoảnh khắc đỉnh nhất đời 🎆', trap: 'Nhớ mạo từ <span class="kw-trap">the</span> trước time.', tip: 'Đi chơi hay dự hội trại vui nổ trời!', example: 'We <span class="kw-idiom">had the time of our lives</span> at the festival!', exampleVi: 'Tụi mình đã có một kỳ lễ hội vui hết nấc!', quiz: { q: 'At the beach camp, they had the ___ of their lives.', options: ['day', 'time', 'fun'], answer: 1, explain: '<span class="kw-idiom">have the time of your life</span>.' } },
      { id: 't21_6', type: 'idiom', phrase: 'out of your comfort zone', ipa: '/aʊt əv jɔː ˈkʌmfət zəʊn/', meaning: '<span class="kw-key">Bước ra khỏi vùng an toàn</span>.', literal: 'Đi ra ngoài góc quen thuộc 🧭', trap: 'Cụm cực hay dùng khi viết về bản thân.', tip: 'Chỉ cần thử nói 1 câu tiếng Anh to hơn hôm qua!', example: 'Joining the speaking club pushed me <span class="kw-idiom">out of my comfort zone</span>.', exampleVi: 'Tham gia CLB nói giúp mình bước ra khỏi vùng an toàn.', quiz: { q: 'Step out of your ___ zone to grow stronger!', options: ['sleep', 'comfort', 'quiet'], answer: 1, explain: '<span class="kw-idiom">comfort zone</span>.' } },
      { id: 't21_7', type: 'idiom', phrase: 'a trip down memory lane', ipa: '/ə trɪp daʊn ˈmeməri leɪn/', meaning: '<span class="kw-key">Hồi tưởng lại kỷ niệm đẹp xưa</span>.', literal: 'Chuyến đi dọc con đường ký ức 📷', trap: 'Dùng giới từ <span class="kw-trap">down</span>.', tip: 'Lật xem album ảnh cũ chính là trip down memory lane!', example: 'Looking at Grade 6 photos was <span class="kw-idiom">a trip down memory lane</span>.', exampleVi: 'Xem lại ảnh lớp 6 như một chuyến về lại miền ký ức.', quiz: { q: 'Old photos took us on a trip down ___ lane.', options: ['dream', 'memory', 'story'], answer: 1, explain: '<span class="kw-idiom">a trip down memory lane</span>.' } }
    ]
  },

  29: {
    diaryStarter: 'When I play sports or games, I remember to ___!',
    diary: {
      title: 'Chiều cầu lông vui khỏe',
      en: 'After school, I love to <span class="kw-collo">play badminton</span> and <span class="kw-collo">keep fit</span>. My PE teacher reminds us to <span class="kw-collo">play fair</span> because winning isn’t everything — <span class="kw-idiom">it’s all about teamwork</span> and keeping our <span class="kw-idiom">eyes on the ball</span>!',
      vi: 'Tan học mình thích đánh cầu lông để giữ dáng khỏe mạnh. Thầy thể dục dặn chơi đẹp fair-play, quan trọng là tinh thần đồng đội và luôn tập trung cao độ!',
      trapQuiz: {
        q: '“Chơi cầu lông” dùng động từ nào? (“Bơi lội” dùng động từ nào?)',
        options: ['play badminton / go swimming', 'do badminton / play swimming', 'make badminton / go swimming'],
        answer: 0,
        explain: 'Thể thao có bóng/cầu → <span class="kw-collo">play</span>; đuôi -ing → <span class="kw-collo">go</span>.'
      }
    },
    items: [
      { id: 't29_1', type: 'collo', phrase: 'play badminton', ipa: '/pleɪ ˈbædmɪntən/', meaning: '<span class="kw-key">Chơi cầu lông</span>.', trap: 'Không dùng <span class="kw-trap">do/make</span> cho môn dùng vợt/bóng.', tip: 'Play (bóng/cầu) • Do (yoga/võ) • Go (-ing)!', example: 'Minh and her brother <span class="kw-collo">play badminton</span> every Sunday.', exampleVi: 'Minh và anh trai chơi cầu lông mỗi Chủ nhật.', quiz: { q: 'Let’s ___ badminton in the park!', options: ['do', 'go', 'play'], answer: 2, explain: '<span class="kw-collo">play badminton</span>.' } },
      { id: 't29_2', type: 'collo', phrase: 'keep fit', ipa: '/kiːp fɪt/', meaning: '<span class="kw-key">Giữ dáng, rèn sức khỏe</span> dẻo dai.', trap: 'Dùng <span class="kw-trap">keep/stay fit</span>.', tip: 'Fit = khỏe mạnh, năng động.', example: 'Cycling daily helps students <span class="kw-collo">keep fit</span>.', exampleVi: 'Đạp xe mỗi ngày giúp học sinh khỏe mạnh.', quiz: { q: 'I stretch every evening to ___ fit.', options: ['keep', 'make', 'take'], answer: 0, explain: '<span class="kw-collo">keep fit</span>.' } },
      { id: 't29_3', type: 'collo', phrase: 'break a record', ipa: '/breɪk ə ˈrekɔːd/', meaning: '<span class="kw-key">Phá kỷ lục</span> mới.', trap: 'Nhớ phân biệt <span class="kw-trap">record</span> danh từ (/ˈrekɔːd/) vs động từ.', tip: 'Phá kỷ lục chuỗi ngày học 30 ngày của chính Minh!', example: 'She <span class="kw-collo">broke her own record</span> with a 15-day streak!', exampleVi: 'Bạn ấy tự phá kỷ lục bản thân với chuỗi 15 ngày!', quiz: { q: 'The runner managed to ___ the school record.', options: ['break', 'cut', 'lose'], answer: 0, explain: '<span class="kw-collo">break a record</span>.' } },
      { id: 't29_4', type: 'collo', phrase: 'team spirit', ipa: '/tiːm ˈspɪrɪt/', meaning: '<span class="kw-key">Tinh thần đồng đội</span> đoàn kết.', trap: 'Thường đi với show / build.', tip: 'Cổ vũ lẫn nhau chính là team spirit!', example: 'Our class won thanks to strong <span class="kw-collo">team spirit</span>.', exampleVi: 'Lớp mình thắng nhờ tinh thần đồng đội mạnh mẽ.', quiz: { q: 'Cheering for teammates shows great ___ spirit.', options: ['team', 'solo', 'room'], answer: 0, explain: '<span class="kw-collo">team spirit</span>.' } },
      { id: 't29_5', type: 'idiom', phrase: 'keep your eye on the ball', ipa: '/kiːp jɔːr aɪ ɒn ðə bɔːl/', meaning: '<span class="kw-key">Tập trung cao độ</span> vào việc đang làm.', literal: 'Giữ mắt bám sát quả bóng 🎾', trap: 'Số ít <span class="kw-trap">eye</span>.', tip: 'Tập trung 15 phút Pomodoro không lướt điện thoại!', example: 'During quizzes, <span class="kw-idiom">keep your eye on the ball</span>!', exampleVi: 'Lúc làm quiz nhớ tập trung tinh thần nhé!', quiz: { q: 'Keep your ___ on the ball during the test!', options: ['eye', 'ear', 'hand'], answer: 0, explain: '<span class="kw-idiom">keep your eye on the ball</span>.' } },
      { id: 't29_6', type: 'idiom', phrase: 'a level playing field', ipa: '/ə ˈlevl ˈpleɪɪŋ fiːld/', meaning: '<span class="kw-key">Sân chơi công bằng</span> cho tất cả mọi người.', literal: 'Mặt sân bằng phẳng ⚽', trap: 'Dùng trong cả thể thao lẫn học tập.', tip: 'Ai cũng có cơ hội như nhau khi sân phẳng.', example: 'Clear rules create <span class="kw-idiom">a level playing field</span>.', exampleVi: 'Luật chơi rõ ràng tạo nên sân chơi công bằng.', quiz: { q: 'A fair contest gives everyone a level playing ___.', options: ['field', 'room', 'road'], answer: 0, explain: '<span class="kw-idiom">a level playing field</span>.' } },
      { id: 't29_7', type: 'idiom', phrase: 'in the bag', ipa: '/ɪn ðə bæɡ/', meaning: '<span class="kw-key">Chắc thắng trong tầm tay</span>.', literal: 'Đã bỏ gọn vào túi rồi 🎒', trap: 'Dùng vui khi tự tin sẽ hoàn thành tốt.', tip: 'Chuẩn bị kỹ rồi là chiến thắng “in the bag”!', example: 'With three clues left, victory is <span class="kw-idiom">in the bag</span>!', exampleVi: 'Còn ba câu nữa thôi, chiến thắng chắc trong tầm tay rồi!', quiz: { q: '“Victory is in the bag” nghĩa là:', options: ['Bị mất túi', 'Chắc chắn chiến thắng', 'Cần thêm thời gian'], answer: 1, explain: '<span class="kw-idiom">in the bag</span>.' } }
    ]
  },

  41: {
    diaryStarter: 'If I want to save time every morning, I ___!',
    diary: {
      title: '5 phút quý giá mỗi ngày',
      en: 'Even when I am busy, I try to <span class="kw-collo">save time</span> by doing my 5-minute quest <span class="kw-collo">on time</span>. Don’t <span class="kw-collo">waste time</span> worrying — remember <span class="kw-idiom">time flies</span> when you study with Mochi!',
      vi: 'Dù bận mình vẫn tiết kiệm thời gian bằng cách làm nhiệm vụ 5 phút đúng giờ. Đừng phí thời gian lo lắng — khi học cùng Mochi thời gian trôi nhanh vèo vèo luôn!',
      trapQuiz: {
        q: '“Đến đúng giờ hẹn” khác với “vừa kịp lúc”: chọn cặp đúng.',
        options: ['on time (đúng giờ) / in time (kịp lúc)', 'in time (đúng giờ) / on time (kịp lúc)', 'at time / to time'],
        answer: 0,
        explain: '<span class="kw-trap">on time</span> = đúng giờ lịch hẹn; <span class="kw-trap">in time</span> = kịp lúc trước khi lỡ việc.'
      }
    },
    items: [
      { id: 't41_1', type: 'collo', phrase: 'save time', ipa: '/seɪv taɪm/', meaning: '<span class="kw-key">Tiết kiệm thời gian</span>.', trap: 'Trái nghĩa với <span class="kw-trap">waste time</span> (lãng phí thời gian).', tip: 'Học cụm có màu nhấn giúp save time gấp đôi!', example: 'Color keywords help me <span class="kw-collo">save time</span> reviewing.', exampleVi: 'Từ khóa tô màu giúp mình tiết kiệm thời gian ôn tập.', quiz: { q: 'A tidy desk helps you ___ time.', options: ['save', 'drop', 'lose'], answer: 0, explain: '<span class="kw-collo">save time</span>.' } },
      { id: 't41_2', type: 'collo', phrase: 'on time', ipa: '/ɒn taɪm/', meaning: '<span class="kw-key">Đúng giờ</span> (theo lịch hẹn/tiết học).', trap: 'Phân biệt với <span class="kw-trap">in time</span> (kịp lúc).', tip: 'ON = đúng ngay trên vạch giờ quy định!', example: 'Minh arrives at school <span class="kw-collo">on time</span> every morning.', exampleVi: 'Sáng nào Minh cũng đến trường đúng giờ.', quiz: { q: 'The bell rang at 7:00 and the class started right ___ time.', options: ['in', 'on', 'at'], answer: 1, explain: '<span class="kw-collo">on time</span> = đúng giờ.' } },
      { id: 't41_3', type: 'collo', phrase: 'take your time', ipa: '/teɪk jɔː taɪm/', meaning: '<span class="kw-key">Cứ từ từ, đừng vội</span> nhé.', trap: 'Khác với “waste time” (lãng phí).', tip: 'Lời nói siêu dịu dàng khi bạn đang suy nghĩ.', example: '<span class="kw-collo">Take your time</span> reading the example sentence.', exampleVi: 'Cứ từ từ đọc câu ví dụ nhé, không cần vội đâu.', quiz: { q: 'No rush! ___ your time answering the quiz.', options: ['Make', 'Take', 'Do'], answer: 1, explain: '<span class="kw-collo">take your time</span>.' } },
      { id: 't41_4', type: 'collo', phrase: 'spend time doing', ipa: '/spend taɪm ˈduːɪŋ/', meaning: '<span class="kw-key">Dành thời gian làm việc gì</span>.', trap: 'Bẫy thi lớp 9: sau spend time là <span class="kw-trap">V-ing</span> (KHÔNG to V!).', tip: 'Spend time + <span class="kw-key">V-ing</span> — nhớ nằm lòng!', example: 'I <span class="kw-collo">spend</span> 5 minutes <span class="kw-trap">practicing</span> English every night.', exampleVi: 'Mình dành 5 phút luyện tiếng Anh mỗi tối.', quiz: { q: 'She spends 10 minutes ___ with her cat.', options: ['to play', 'playing', 'play'], answer: 1, explain: '<span class="kw-collo">spend time + V-ing</span>.' } },
      { id: 't41_5', type: 'idiom', phrase: 'time flies', ipa: '/taɪm flaɪz/', meaning: '<span class="kw-key">Thời gian trôi nhanh như bay</span>.', literal: 'Thời gian có cánh bay ⏳', trap: 'Chủ ngữ time số ít nên có <span class="kw-trap">flies</span>.', tip: 'Đang vui vẻ chơi game là 5 phút trôi vèo!', example: '<span class="kw-idiom">Time flies</span> when you are having fun with Mochi!', exampleVi: 'Thời gian bay vèo khi học vui cùng Mochi!', quiz: { q: 'Time ___ when we enjoy the lesson!', options: ['runs', 'flies', 'walks'], answer: 1, explain: '<span class="kw-idiom">time flies</span>.' } },
      { id: 't41_6', type: 'idiom', phrase: 'in the nick of time', ipa: '/ɪn ðə nɪk əv taɪm/', meaning: '<span class="kw-key">Vừa kịp đúng giây phút cuối</span>.', literal: 'Ở khe hở cuối cùng của thời gian ⏱️', trap: 'Nhớ đủ cụm <span class="kw-trap">in the nick of time</span>.', tip: 'Chạy tới lớp vừa trước tiếng trống = nick of time!', example: 'I submitted my homework <span class="kw-idiom">in the nick of time</span>.', exampleVi: 'Mình nộp bài vừa kịp sát giờ chót luôn.', quiz: { q: 'She arrived at the bus stop in the ___ of time.', options: ['nick', 'tip', 'end'], answer: 0, explain: '<span class="kw-idiom">in the nick of time</span>.' } },
      { id: 't41_7', type: 'idiom', phrase: 'beat the clock', ipa: '/biːt ðə klɒk/', meaning: '<span class="kw-key">Hoàn thành trước khi hết giờ</span>.', literal: 'Chiến thắng chiếc đồng hồ ⏰', trap: 'Cực hợp các mini-game 60 giây!', tip: 'Minh giải đúng hết trước khi đồng hồ về 0!', example: 'Can you <span class="kw-idiom">beat the clock</span> in the 60-second match game?', exampleVi: 'Minh có thể thắng đồng hồ trong game 60 giây không nào?', quiz: { q: 'We worked fast to ___ the clock.', options: ['beat', 'hit', 'win'], answer: 0, explain: '<span class="kw-idiom">beat the clock</span>.' } }
    ]
  }
});
