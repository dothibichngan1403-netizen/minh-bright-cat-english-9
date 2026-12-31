/* =====================================================================
   data/pack_daily.js — 12 chủ đề Gần gũi Hằng ngày (Chủ đề 7, 8, 14, 15, 17, 18, 20, 22, 23, 28, 30, 31)
   Tự biên soạn mới 100%, chuẩn highlight từ khóa cho Bùi Ngọc Minh (Lớp 9)
   ===================================================================== */
window.MINH_PACKS = window.MINH_PACKS || {};

Object.assign(window.MINH_PACKS, {
  7: {
    diaryStarter: 'At home, I always ___ with my family because ___.',
    diary: {
      title: 'Tối thứ Bảy ấm áp ở nhà',
      en: 'Every weekend, we <span class="kw-collo">have a family meal</span> together. My mom asks me to <span class="kw-collo">do the household chores</span>, and I happily tidy the living room. Even though I <span class="kw-idiom">take after</span> my dad’s quiet smile, everyone says our home feels cozy!',
      vi: 'Cuối tuần nào nhà mình cũng ăn cơm sum họp. Mẹ nhờ mình phụ việc nhà và mình vui vẻ dọn phòng khách. Dù mình thừa hưởng nụ cười hiền giống ba, ai cũng bảo nhà mình lúc nào cũng ấm áp!',
      trapQuiz: {
        q: 'Chọn động từ đúng: “My dad and I always ___ a good relationship.”',
        options: ['have', 'make', 'do'],
        answer: 0,
        explain: 'Cụm đúng là <span class="kw-collo">have a good relationship (with)</span> — hay bẫy với <span class="kw-trap">make</span>.'
      }
    },
    items: [
      {
        id: 't7_1', type: 'collo', phrase: 'do household chores', ipa: '/duː ˈhaʊshəʊld tʃɔːz/',
        meaning: '<span class="kw-key">Làm việc nhà</span> (quét nhà, rửa chén, gấp đồ).',
        trap: 'Dùng <span class="kw-trap">do</span>, KHÔNG dùng make.',
        tip: 'Việc lặp đi lặp lại hằng ngày → nhớ đội <span class="kw-key">DO</span>.',
        example: 'Minh helps her parents <span class="kw-collo">do household chores</span> every evening.',
        exampleVi: 'Minh phụ ba mẹ làm việc nhà mỗi buổi tối.',
        quiz: { q: 'I usually ___ household chores on Sunday morning.', options: ['make', 'do', 'take'], answer: 1, explain: '<span class="kw-collo">do household chores</span> đi với <span class="kw-trap">do</span>.' }
      },
      {
        id: 't7_2', type: 'collo', phrase: 'bring up a child', ipa: '/brɪŋ ʌp ə tʃaɪld/',
        meaning: '<span class="kw-key">Nuôi dưỡng, dạy dỗ</span> một đứa trẻ lớn lên.',
        trap: 'Khác với <span class="kw-trap">grow up</span> (tự lớn lên).',
        tip: 'Ba mẹ <span class="kw-key">bring up</span> con, còn con <span class="kw-key">grow up</span>.',
        example: 'My parents <span class="kw-collo">bring up</span> my brother and me with patience.',
        exampleVi: 'Ba mẹ nuôi dạy anh em mình bằng sự kiên nhẫn.',
        quiz: { q: 'Grandma helped ___ my mom in a small town.', options: ['grow up', 'bring up', 'pick up'], answer: 1, explain: 'Dạy dỗ ai dùng <span class="kw-collo">bring up</span>.' }
      },
      {
        id: 't7_3', type: 'collo', phrase: 'extended family', ipa: '/ɪkˈstendɪd ˈfæməli/',
        meaning: '<span class="kw-key">Đại gia đình</span> (có ông bà, cô dì, chú bác).',
        trap: 'Trái nghĩa với <span class="kw-trap">nuclear family</span> (gia đình hạt nhân chỉ có ba mẹ và con).',
        tip: 'Extend = mở rộng → gia đình “mở rộng” nhiều thế hệ.',
        example: 'Our <span class="kw-collo">extended family</span> meets together every Tet holiday.',
        exampleVi: 'Đại gia đình mình tụ họp mỗi dịp Tết.',
        quiz: { q: 'A family with grandparents and cousins is an ___ family.', options: ['extended', 'expanded', 'extra'], answer: 0, explain: '<span class="kw-collo">extended family</span> = đại gia đình.' }
      },
      {
        id: 't7_4', type: 'collo', phrase: 'set a good example', ipa: '/set ə ɡʊd ɪɡˈzɑːmpl/',
        meaning: '<span class="kw-key">Làm gương tốt</span> cho người khác noi theo.',
        trap: 'Dùng <span class="kw-trap">set</span> + example <span class="kw-trap">for</span> someone.',
        tip: 'Như “đặt” một tấm gương sáng trước mặt em nhỏ.',
        example: 'Older sisters should <span class="kw-collo">set a good example</span> <span class="kw-trap">for</span> younger siblings.',
        exampleVi: 'Chị gái nên làm gương tốt cho các em.',
        quiz: { q: 'She tries to ___ a good example for her little cousin.', options: ['put', 'set', 'make'], answer: 1, explain: 'Cụm chuẩn là <span class="kw-collo">set a good example</span>.' }
      },
      {
        id: 't7_5', type: 'idiom', phrase: 'run in the family', ipa: '/rʌn ɪn ðə ˈfæməli/',
        meaning: '<span class="kw-key">Là nét chung di truyền</span> trong gia đình.',
        literal: 'Chạy trong gia đình 🏃',
        trap: 'Thường đi với chủ ngữ chỉ năng khiếu/tính cách.',
        tip: 'Năng khiếu “chạy xuyên” qua các thế hệ nhà Minh.',
        example: 'Loving cute cats really <span class="kw-idiom">runs in the family</span>!',
        exampleVi: 'Niềm yêu thích mèo xinh đúng là nét chung của cả nhà mình!',
        quiz: { q: 'Good singing ___ in her family; everyone loves music.', options: ['walks', 'runs', 'jumps'], answer: 1, explain: '<span class="kw-idiom">run in the family</span> = có gen/nét chung cả nhà.' }
      },
      {
        id: 't7_6', type: 'idiom', phrase: 'like two peas in a pod', ipa: '/laɪk tuː piːz ɪn ə pɒd/',
        meaning: '<span class="kw-key">Giống nhau như đúc</span> hoặc cực kỳ thân thiết.',
        literal: 'Như hai hạt đậu trong cùng một vỏ 🫛',
        trap: 'Nhớ giới từ <span class="kw-trap">in</span> a pod.',
        tip: 'Hai chị em ngồi cạnh nhau hệt hai hạt đậu sinh đôi.',
        example: 'Minh and her mom are <span class="kw-idiom">like two peas in a pod</span>.',
        exampleVi: 'Minh và mẹ giống nhau và hợp ý nhau như hai giọt nước.',
        quiz: { q: 'The twins are like two ___ in a pod.', options: ['beans', 'peas', 'nuts'], answer: 1, explain: 'Thành ngữ chuẩn là <span class="kw-idiom">like two peas in a pod</span>.' }
      },
      {
        id: 't7_7', type: 'idiom', phrase: 'blood is thicker than water', ipa: '/blʌd ɪz ˈθɪkə ðæn ˈwɔːtə/',
        meaning: '<span class="kw-key">Một giọt máu đào hơn ao nước lã</span> (tình thân luôn bền chặt).',
        literal: 'Máu đặc hơn nước 💧',
        trap: 'Không thay đổi thứ tự <span class="kw-trap">blood … water</span>.',
        tip: 'Khớp gần như 100% câu tục ngữ Việt Nam!',
        example: 'No matter how far we travel, <span class="kw-idiom">blood is thicker than water</span>.',
        exampleVi: 'Dù đi xa đến đâu, tình thân gia đình vẫn sâu đậm nhất.',
        quiz: { q: 'Câu nào tương đương “Một giọt máu đào hơn ao nước lã”?', options: ['Blood is thicker than water', 'Break the ice', 'Cat nap'], answer: 0, explain: '<span class="kw-idiom">Blood is thicker than water</span>.' }
      }
    ]
  },

  8: {
    diaryStarter: 'I really get on well with ___ because we both ___.',
    diary: {
      title: 'Người bạn cùng bàn dễ thương',
      en: 'At school, I <span class="kw-collo">get on well with</span> my deskmate. Whenever we <span class="kw-collo">keep in touch</span> over the weekend, we share stickers and cat memes. True friends never leave you alone — we are <span class="kw-idiom">thick as thieves</span>!',
      vi: 'Ở lớp mình rất hợp với bạn cùng bàn. Cuối tuần nào tụi mình cũng giữ liên lạc, gửi nhau sticker và ảnh mèo vui. Bạn thân thật sự luôn sát cánh như hình với bóng!',
      trapQuiz: {
        q: 'Chọn giới từ đúng: “She broke ___ with her bad habit and made friends.” / “Keep ___ touch!”',
        options: ['on', 'in', 'at'],
        answer: 1,
        explain: 'Cụm bắt buộc là <span class="kw-collo">keep in touch</span> (nhớ <span class="kw-trap">in</span>).'
      }
    },
    items: [
      {
        id: 't8_1', type: 'collo', phrase: 'make friends with', ipa: '/meɪk frendz wɪð/',
        meaning: '<span class="kw-key">Kết bạn với</span> ai đó.',
        trap: 'Phải có <span class="kw-trap">s</span> ở friends và giới từ <span class="kw-trap">with</span>.',
        tip: 'Tạo ra tình bạn mới → dùng <span class="kw-key">make</span>.',
        example: 'It is easy to <span class="kw-collo">make friends</span> <span class="kw-trap">with</span> classmates who smile.',
        exampleVi: 'Rất dễ kết bạn với những bạn cùng lớp hay cười.',
        quiz: { q: 'Minh loves to ___ friends with polite people.', options: ['do', 'make', 'take'], answer: 1, explain: '<span class="kw-collo">make friends with</span>.' }
      },
      {
        id: 't8_2', type: 'collo', phrase: 'keep in touch', ipa: '/kiːp ɪn tʌtʃ/',
        meaning: '<span class="kw-key">Giữ liên lạc</span> thường xuyên.',
        trap: 'Trái nghĩa là <span class="kw-trap">lose touch (with)</span>.',
        tip: 'Keep <span class="kw-key">IN</span> touch = luôn giữ trong vòng tay liên lạc.',
        example: 'Even after Grade 9, let’s <span class="kw-collo">keep</span> <span class="kw-trap">in</span> <span class="kw-collo">touch</span>!',
        exampleVi: 'Dù hết lớp 9 tụi mình vẫn giữ liên lạc nhé!',
        quiz: { q: 'Let’s keep ___ touch by sending messages.', options: ['at', 'on', 'in'], answer: 2, explain: '<span class="kw-collo">keep in touch</span>.' }
      },
      {
        id: 't8_3', type: 'collo', phrase: 'get on well with', ipa: '/ɡet ɒn wel wɪð/',
        meaning: '<span class="kw-key">Hòa thuận, hợp tính</span> với ai.',
        trap: 'Dùng <span class="kw-trap">well</span> (trạng từ), không dùng good.',
        tip: 'Get on = cùng bước lên một con thuyền vui vẻ.',
        example: 'She <span class="kw-collo">gets on well</span> <span class="kw-trap">with</span> everyone in her club.',
        exampleVi: 'Bạn ấy hòa đồng với tất cả mọi người trong câu lạc bộ.',
        quiz: { q: 'I get on ___ with my English teacher.', options: ['good', 'well', 'nice'], answer: 1, explain: 'Cụm chuẩn là <span class="kw-collo">get on well with</span>.' }
      },
      {
        id: 't8_4', type: 'collo', phrase: 'drift apart', ipa: '/drɪft əˈpɑːt/',
        meaning: '<span class="kw-key">Dần xa cách</span> nhau theo thời gian.',
        trap: 'Trái ngược với <span class="kw-trap">grow closer</span>.',
        tip: 'Drift = trôi dạt → hai chiếc thuyền dần trôi xa nhau.',
        example: 'Friends sometimes <span class="kw-collo">drift apart</span> when they stop talking.',
        exampleVi: 'Bạn bè đôi khi dần xa cách khi ngừng trò chuyện.',
        quiz: { q: 'They used to sit together but slowly ___ apart.', options: ['swam', 'drifted', 'ran'], answer: 1, explain: '<span class="kw-collo">drift apart</span> = dần xa cách.' }
      },
      {
        id: 't8_5', type: 'idiom', phrase: 'break the ice', ipa: '/breɪk ði aɪs/',
        meaning: '<span class="kw-key">Phá tan sự ngại ngùng</span> ban đầu khi mới gặp.',
        literal: 'Đập vỡ tảng băng 🧊',
        trap: 'Luôn có mạo từ <span class="kw-trap">the</span> trước ice.',
        tip: 'Chào bằng câu chuyện mèo là “đập tan băng” ngay!',
        example: 'Showing a cute cat sticker helped <span class="kw-idiom">break the ice</span>.',
        exampleVi: 'Khoe một tấm sticker mèo dễ thương giúp hai bạn hết ngại ngay.',
        quiz: { q: 'A funny joke is a great way to break the ___.', options: ['wall', 'ice', 'glass'], answer: 1, explain: '<span class="kw-idiom">break the ice</span>.' }
      },
      {
        id: 't8_6', type: 'idiom', phrase: 'see eye to eye', ipa: '/siː aɪ tuː aɪ/',
        meaning: '<span class="kw-key">Đồng quan điểm, hợp ý</span> hoàn toàn.',
        literal: 'Nhìn mắt chạm mắt 👀',
        trap: 'Hay dùng kèm <span class="kw-trap">on</span> + vấn đề.',
        tip: 'Hai người cùng nhìn một hướng nghĩa là rất đồng ý!',
        example: 'My best friend and I <span class="kw-idiom">see eye to eye</span> <span class="kw-trap">on</span> favorite songs.',
        exampleVi: 'Mình và bạn thân cực kỳ hợp gu âm nhạc.',
        quiz: { q: 'We don’t always see eye ___ eye on movie endings.', options: ['to', 'with', 'in'], answer: 0, explain: '<span class="kw-idiom">see eye to eye</span>.' }
      },
      {
        id: 't8_7', type: 'idiom', phrase: 'a shoulder to cry on', ipa: '/ə ˈʃəʊldə tə kraɪ ɒn/',
        meaning: '<span class="kw-key">Chỗ dựa tinh thần</span>, người luôn lắng nghe khi buồn.',
        literal: 'Một bờ vai để tựa khóc 🤗',
        trap: 'Đừng quên giới từ <span class="kw-trap">on</span> ở cuối.',
        tip: 'Người bạn tuyệt vời luôn cho ta bờ vai ấm áp.',
        example: 'Thank you for being <span class="kw-idiom">a shoulder to cry on</span> yesterday.',
        exampleVi: 'Cảm ơn cậu đã lắng nghe và an ủi tớ hôm qua nhé.',
        quiz: { q: 'A true friend offers a shoulder to cry ___.', options: ['at', 'on', 'with'], answer: 1, explain: '<span class="kw-idiom">a shoulder to cry on</span>.' }
      }
    ]
  },

  14: {
    diaryStarter: 'I had to learn ___ by heart, and now I can ___!',
    diary: {
      title: 'Chiếc tai siêu thính & trí nhớ bằng tim',
      en: 'Before the oral exam, I tried to <span class="kw-collo">learn by heart</span> ten useful phrases. My teacher asked me to <span class="kw-idiom">keep my chin up</span> and <span class="kw-idiom">lend a hand</span> to a shy classmate. I smiled and felt super brave!',
      vi: 'Trước giờ thi nói, mình học thuộc lòng 10 cụm hữu ích. Cô dặn hãy luôn ngẩng cao đầu tự tin và giúp đỡ bạn còn rụt rè. Mình mỉm cười và thấy can đảm hơn hẳn!',
      trapQuiz: {
        q: '“Learn ___ heart” nghĩa là học thuộc lòng. Chọn giới từ đúng:',
        options: ['with', 'by', 'in'],
        answer: 1,
        explain: 'Cụm cố định: <span class="kw-collo">learn by heart</span> (nhớ <span class="kw-trap">by</span>).'
      }
    },
    items: [
      {
        id: 't14_1', type: 'collo', phrase: 'learn by heart', ipa: '/lɜːn baɪ hɑːt/',
        meaning: '<span class="kw-key">Học thuộc lòng</span> thật kỹ.',
        trap: 'Dùng <span class="kw-trap">by heart</span>, không dùng with/from heart.',
        tip: 'Học bằng cả trái tim → không bao giờ quên!',
        example: 'Minh can <span class="kw-collo">learn</span> five idioms <span class="kw-trap">by</span> <span class="kw-collo">heart</span> each week.',
        exampleVi: 'Minh có thể thuộc lòng 5 thành ngữ mỗi tuần.',
        quiz: { q: 'She learned the short poem ___ heart.', options: ['by', 'at', 'for'], answer: 0, explain: '<span class="kw-collo">learn by heart</span>.' }
      },
      {
        id: 't14_2', type: 'collo', phrase: 'catch someone’s eye', ipa: '/kætʃ ˈsʌmwʌnz aɪ/',
        meaning: '<span class="kw-key">Thu hút sự chú ý</span> ngay từ ánh nhìn đầu.',
        trap: 'Số ít <span class="kw-trap">eye</span> (không thêm s).',
        tip: 'Một món đồ xinh “bắt” trúng ánh mắt của Minh.',
        example: 'The pastel cat notebook immediately <span class="kw-collo">caught my eye</span>.',
        exampleVi: 'Cuốn sổ mèo pastel lập tức thu hút ánh mắt của mình.',
        quiz: { q: 'A pink bookmark caught my ___ in the bookstore.', options: ['eyes', 'eye', 'face'], answer: 1, explain: '<span class="kw-collo">catch someone’s eye</span> (số ít).' }
      },
      {
        id: 't14_3', type: 'collo', phrase: 'shake hands', ipa: '/ʃeɪk hændz/',
        meaning: '<span class="kw-key">Bắt tay</span> chào hỏi hoặc đồng ý.',
        trap: 'Luôn số nhiều <span class="kw-trap">hands</span>.',
        tip: 'Cần 2 bàn tay mới bắt nhau được nên có “s”!',
        example: 'The two captains smiled and <span class="kw-collo">shook hands</span>.',
        exampleVi: 'Hai đội trưởng mỉm cười bắt tay nhau.',
        quiz: { q: 'They ___ hands before starting the badminton match.', options: ['shook', 'held', 'made'], answer: 0, explain: '<span class="kw-collo">shake hands</span>.' }
      },
      {
        id: 't14_4', type: 'collo', phrase: 'keep an eye on', ipa: '/kiːp ən aɪ ɒn/',
        meaning: '<span class="kw-key">Để mắt trông chừng</span> ai/cái gì.',
        trap: 'Dùng <span class="kw-trap">an eye</span> + <span class="kw-trap">on</span>.',
        tip: 'Canh chừng nồi súp hoặc bé mèo nghịch ngợm.',
        example: 'Please <span class="kw-collo">keep an eye</span> <span class="kw-trap">on</span> Mochi while I open the door.',
        exampleVi: 'Trông chừng bé Mochi giúp mình lúc mình mở cửa nhé.',
        quiz: { q: 'Can you keep an eye ___ my backpack for a second?', options: ['at', 'on', 'to'], answer: 1, explain: '<span class="kw-collo">keep an eye on</span>.' }
      },
      {
        id: 't14_5', type: 'idiom', phrase: 'lend a hand', ipa: '/lend ə hænd/',
        meaning: '<span class="kw-key">Giúp một tay</span>, hỗ trợ nhiệt tình.',
        literal: 'Cho mượn một bàn tay ✋',
        trap: 'Hay đi với <span class="kw-trap">with</span> + việc cần giúp.',
        tip: 'Người Việt cũng nói “phụ một tay” y chang!',
        example: 'Thanks for <span class="kw-idiom">lending a hand</span> with the class poster.',
        exampleVi: 'Cảm ơn cậu đã phụ một tay làm tấm áp phích của lớp.',
        quiz: { q: 'Could you ___ a hand carrying these books?', options: ['borrow', 'lend', 'take'], answer: 1, explain: '<span class="kw-idiom">lend a hand</span> = giúp đỡ.' }
      },
      {
        id: 't14_6', type: 'idiom', phrase: 'keep your chin up', ipa: '/kiːp jɔː tʃɪn ʌp/',
        meaning: '<span class="kw-key">Vững tin, đừng nản chí</span> nhé!',
        literal: 'Giữ cằm hướng lên cao 😊',
        trap: 'Không dùng raise thay keep trong thành ngữ này.',
        tip: 'Ngẩng cằm lên là nụ cười tự nhiên xuất hiện.',
        example: '<span class="kw-idiom">Keep your chin up</span> — you will ace it next time!',
        exampleVi: 'Vững tin lên nào — lần sau cậu sẽ làm cực tốt thôi!',
        quiz: { q: 'Keep your ___ up! Tomorrow is a brighter day.', options: ['chin', 'nose', 'ear'], answer: 0, explain: '<span class="kw-idiom">keep your chin up</span>.' }
      },
      {
        id: 't14_7', type: 'idiom', phrase: 'all ears', ipa: '/ɔːl ɪəz/',
        meaning: '<span class="kw-key">Chăm chú lắng nghe</span> hết cỡ.',
        literal: 'Toàn là tai 👂',
        trap: 'Chủ ngữ thường đi với <span class="kw-trap">be all ears</span>.',
        tip: 'Như chú mèo vểnh hai tai nghe tiếng mở gói bánh cá!',
        example: 'Tell me about your weekend — I am <span class="kw-idiom">all ears</span>!',
        exampleVi: 'Kể tớ nghe về cuối tuần đi — tớ đang chăm chú nghe đây!',
        quiz: { q: 'When Mochi hears the treat bag, she is all ___.', options: ['eyes', 'ears', 'hands'], answer: 1, explain: '<span class="kw-idiom">all ears</span> = cực kỳ chăm chú.' }
      }
    ]
  },

  15: {
    diaryStarter: 'Today I feel ___ because ___!',
    diary: {
      title: 'Cảm xúc cầu vồng ngày cuối tuần',
      en: 'Yesterday I <span class="kw-collo">felt anxious about</span> a quiz, so I listened to music and tried to <span class="kw-collo">stay calm</span>. When my score came back high, I was <span class="kw-idiom">over the moon</span> and gave Mochi a warm hug!',
      vi: 'Hôm qua mình hơi lo lắng về bài kiểm tra nên nghe nhạc và giữ bình tĩnh. Khi nhận điểm cao, mình vui sướng như bay lên tận mặt trăng và ôm Mochi thật chặt!',
      trapQuiz: {
        q: '“Calm down” vs “Stay calm”: chọn cụm đúng nghĩa “giữ bình tĩnh”.',
        options: ['make calm', 'stay calm', 'do calm'],
        answer: 1,
        explain: '<span class="kw-collo">stay calm</span> hoặc <span class="kw-collo">keep calm</span>.'
      }
    },
    items: [
      {
        id: 't15_1', type: 'collo', phrase: 'stay calm', ipa: '/steɪ kɑːm/',
        meaning: '<span class="kw-key">Giữ bình tĩnh</span>, không hoảng loạn.',
        trap: 'Chữ <span class="kw-trap">l</span> trong calm bị câm (/kɑːm/).',
        tip: 'Hít sâu 3 giây để luôn “stay calm”.',
        example: 'Try to <span class="kw-collo">stay calm</span> when reading a long exam question.',
        exampleVi: 'Hãy giữ bình tĩnh khi đọc câu hỏi thi dài nhé.',
        quiz: { q: 'Please ___ calm and check your answers carefully.', options: ['do', 'stay', 'take'], answer: 1, explain: '<span class="kw-collo">stay calm</span>.' }
      },
      {
        id: 't15_2', type: 'collo', phrase: 'burst into tears', ipa: '/bɜːst ˈɪntuː tɪəz/',
        meaning: '<span class="kw-key">Bật khóc</span> bất ngờ (do buồn hoặc quá xúc động).',
        trap: 'Dùng <span class="kw-trap">into</span> (không dùng in).',
        tip: 'Trái nghĩa vui nhộn là <span class="kw-key">burst out laughing</span>.',
        example: 'She <span class="kw-collo">burst</span> <span class="kw-trap">into</span> <span class="kw-collo">tears</span> of joy at the surprise party.',
        exampleVi: 'Cô ấy bật khóc vì quá hạnh phúc ở bữa tiệc bất ngờ.',
        quiz: { q: 'The little girl burst ___ tears when she dropped her ice cream.', options: ['at', 'into', 'on'], answer: 1, explain: '<span class="kw-collo">burst into tears</span>.' }
      },
      {
        id: 't15_3', type: 'collo', phrase: 'feel proud of', ipa: '/fiːl praʊd əv/',
        meaning: '<span class="kw-key">Cảm thấy tự hào về</span> ai/bản thân.',
        trap: 'Luôn đi với giới từ <span class="kw-trap">of</span>.',
        tip: 'Đừng quên: proud <span class="kw-key">OF</span> (không dùng about).',
        example: 'You should <span class="kw-collo">feel proud</span> <span class="kw-trap">of</span> your daily habit, Minh!',
        exampleVi: 'Minh nên tự hào về thói quen học mỗi ngày của mình!',
        quiz: { q: 'Her parents are very proud ___ her progress.', options: ['about', 'with', 'of'], answer: 2, explain: '<span class="kw-collo">proud of</span>.' }
      },
      {
        id: 't15_4', type: 'collo', phrase: 'lose your temper', ipa: '/luːz jɔː ˈtempə/',
        meaning: '<span class="kw-key">Nổi nóng, mất bình tĩnh</span>.',
        trap: 'Trái nghĩa với <span class="kw-trap">keep your temper</span>.',
        tip: 'Đừng đánh mất (lose) sự dịu dàng nhé.',
        example: 'He rarely <span class="kw-collo">loses his temper</span> even on busy days.',
        exampleVi: 'Anh ấy hiếm khi nổi nóng kể cả những ngày bận rộn.',
        quiz: { q: 'Take a deep breath so you don’t ___ your temper.', options: ['drop', 'lose', 'miss'], answer: 1, explain: '<span class="kw-collo">lose your temper</span>.' }
      },
      {
        id: 't15_5', type: 'idiom', phrase: 'over the moon', ipa: '/ˈəʊvə ðə muːn/',
        meaning: '<span class="kw-key">Vui sướng tột độ</span>.',
        literal: 'Nhảy qua tận mặt trăng 🌙',
        trap: 'Thường đi với động từ <span class="kw-trap">be</span>.',
        tip: 'Vui tới mức bay vọt lên trên mặt trăng luôn!',
        example: 'Minh was <span class="kw-idiom">over the moon</span> when her streak hit 7 days.',
        exampleVi: 'Minh vui phát bay lên trời khi chuỗi học đạt 7 ngày.',
        quiz: { q: 'She was over the ___ after winning the drawing contest.', options: ['sun', 'moon', 'star'], answer: 1, explain: '<span class="kw-idiom">over the moon</span>.' }
      },
      {
        id: 't15_6', type: 'idiom', phrase: 'butterflies in my stomach', ipa: '/ˈbʌtəflaɪz ɪn maɪ ˈstʌmək/',
        meaning: '<span class="kw-key">Hồi hộp, bồn chồn</span> trước việc quan trọng.',
        literal: 'Có đàn bướm bay trong bụng 🦋',
        trap: 'Cảm giác vừa run vừa háo hức.',
        tip: 'Trước khi lên thuyết trình ai cũng có “đàn bướm” bay lượn.',
        example: 'I had <span class="kw-idiom">butterflies in my stomach</span> before the contest.',
        exampleVi: 'Mình thấy bụng hồi hộp rộn ràng trước cuộc thi.',
        quiz: { q: '“Butterflies in my stomach” diễn tả cảm giác gì?', options: ['Đói bụng', 'Hồi hộp, bồn chồn', 'Buồn ngủ'], answer: 1, explain: '<span class="kw-idiom">butterflies in my stomach</span> = hồi hộp.' }
      },
      {
        id: 't15_7', type: 'idiom', phrase: 'down in the dumps', ipa: '/daʊn ɪn ðə dʌmps/',
        meaning: '<span class="kw-key">Buồn rầu, tụt tâm trạng</span>.',
        literal: 'Tụt xuống chỗ ỉu xìu 🌧️',
        trap: 'Nhớ có <span class="kw-trap">s</span> ở dumps.',
        tip: 'Tụt mood thì mở Chế độ Chill 3 phút cùng Mochi nha!',
        example: 'Whenever I feel <span class="kw-idiom">down in the dumps</span>, petting Mochi helps.',
        exampleVi: 'Mỗi khi hơi buồn, vuốt ve Mochi là thấy dễ chịu ngay.',
        quiz: { q: 'A cup of peach tea cheered him up when he was down in the ___.', options: ['dumps', 'jumps', 'clouds'], answer: 0, explain: '<span class="kw-idiom">down in the dumps</span>.' }
      }
    ]
  },

  17: {
    diaryStarter: 'If I could be like a cute cat, I would ___!',
    diary: {
      title: 'Bí kíp ngôn ngữ của Hội Thú Cưng',
      en: 'Yesterday it was <span class="kw-idiom">raining cats and dogs</span>, so Mochi took a cozy <span class="kw-idiom">cat nap</span> on my blanket. I tried not to <span class="kw-idiom">let the cat out of the bag</span> about her new fish toy. My friend said I was the <span class="kw-idiom">early bird</span> because I finished homework at 7 a.m.!',
      vi: 'Hôm qua trời mưa như trút nước nên Mochi chợp mắt ngon lành trên chăn. Mình cố giữ bí mật món đồ chơi cá mới cho bé. Bạn mình khen mình là người dậy sớm siêng năng vì xong bài từ 7 giờ sáng!',
      trapQuiz: {
        q: '“Mưa như trút nước” trong tiếng Anh là thành ngữ nào?',
        options: ['raining cats and dogs', 'cat got your tongue', 'busy as a bee'],
        answer: 0,
        explain: '<span class="kw-idiom">raining cats and dogs</span> = mưa to xối xả.'
      }
    },
    items: [
      {
        id: 't17_1', type: 'idiom', phrase: 'let the cat out of the bag', ipa: '/let ðə kæt aʊt əv ðə bæɡ/',
        meaning: '<span class="kw-key">Vô tình làm lộ bí mật</span>.',
        literal: 'Thả chú mèo ra khỏi chiếc túi 🐱',
        trap: 'Nhớ đủ cụm <span class="kw-trap">out of the bag</span>.',
        tip: 'Bí mật giống mèo con — mở túi là chạy mất!',
        example: 'Oops! I <span class="kw-idiom">let the cat out of the bag</span> about the surprise cake.',
        exampleVi: 'Ôi! Mình lỡ nói lộ chuyện chiếc bánh bất ngờ rồi.',
        quiz: { q: 'Don’t let the ___ out of the bag about Mom’s gift!', options: ['dog', 'cat', 'bird'], answer: 1, explain: '<span class="kw-idiom">let the cat out of the bag</span>.' }
      },
      {
        id: 't17_2', type: 'idiom', phrase: 'take a cat nap', ipa: '/teɪk ə kæt næp/',
        meaning: '<span class="kw-key">Chợp mắt nghỉ trưa thật ngắn</span> (10–20 phút).',
        literal: 'Ngủ trưa kiểu mèo 😴',
        trap: 'Đi với động từ <span class="kw-trap">take</span>.',
        tip: 'Mèo hay lim dim ngắn rồi bật dậy đầy năng lượng.',
        example: 'I will <span class="kw-idiom">take a cat nap</span> for 15 minutes after lunch.',
        exampleVi: 'Mình sẽ chợp mắt 15 phút sau bữa trưa.',
        quiz: { q: 'He took a quick ___ nap before studying.', options: ['cat', 'bear', 'fish'], answer: 0, explain: '<span class="kw-idiom">take a cat nap</span>.' }
      },
      {
        id: 't17_3', type: 'idiom', phrase: 'cat got your tongue?', ipa: '/kæt ɡɒt jɔː tʌŋ/',
        meaning: '<span class="kw-key">Sao tự nhiên im lặng, ngại không nói gì thế?</span>',
        literal: 'Mèo ngoạm mất lưỡi rồi à? 🙊',
        trap: 'Dùng dạng câu hỏi đùa vui với bạn bè.',
        tip: 'Trêu nhẹ nhàng bạn thân khi bạn ấy bỗng dưng đỏ mặt im re.',
        example: 'You are so quiet today — <span class="kw-idiom">cat got your tongue</span>?',
        exampleVi: 'Hôm nay cậu im ắng thế — ngại không nói gì à?',
        quiz: { q: '“Cat got your tongue?” dùng khi nào?', options: ['Khi bạn ăn quá no', 'Khi bạn bỗng im lặng, ngượng ngùng', 'Khi bạn nuôi mèo mới'], answer: 1, explain: 'Hỏi vui khi ai đó tự nhiên im bặt.' }
      },
      {
        id: 't17_4', type: 'idiom', phrase: 'copycat', ipa: '/ˈkɒpikæt/',
        meaning: '<span class="kw-key">Người hay bắt chước</span> người khác.',
        literal: 'Chú mèo sao chép 🐾',
        trap: 'Viết liền 1 từ <span class="kw-trap">copycat</span>.',
        tip: 'Mèo con hay nhìn bạn làm rồi làm y hệt!',
        example: 'Stop being a <span class="kw-idiom">copycat</span> and draw your own sticker!',
        exampleVi: 'Đừng bắt chước nữa, tự vẽ sticker kiểu riêng của cậu đi nào!',
        quiz: { q: 'Someone who always copies others is called a ___.', options: ['copycat', 'lazy dog', 'early bird'], answer: 0, explain: '<span class="kw-idiom">copycat</span> = người hay bắt chước.' }
      },
      {
        id: 't17_5', type: 'idiom', phrase: 'raining cats and dogs', ipa: '/ˈreɪnɪŋ kæts ænd dɒɡz/',
        meaning: '<span class="kw-key">Mưa như trút nước</span>, mưa rất lớn.',
        literal: 'Trời mưa ra mèo và chó ☔',
        trap: 'Không có nghĩa đen về động vật nha.',
        tip: 'Cả chó lẫn mèo rơi ào ào = mưa siêu to!',
        example: 'Bring an umbrella — it is <span class="kw-idiom">raining cats and dogs</span> outside.',
        exampleVi: 'Mang ô đi nhé — ngoài trời đang mưa như trút nước.',
        quiz: { q: 'It’s raining ___ and dogs outside!', options: ['birds', 'cats', 'mice'], answer: 1, explain: '<span class="kw-idiom">raining cats and dogs</span>.' }
      },
      {
        id: 't17_6', type: 'idiom', phrase: 'curiosity killed the cat', ipa: '/ˌkjʊəriˈɒsəti kɪld ðə kæt/',
        meaning: '<span class="kw-key">Tò mò quá dễ gặp rắc rối</span>.',
        literal: 'Tính tò mò hại chú mèo 🔍',
        trap: 'Thường nói vui để khuyên đừng lén xem bí mật.',
        tip: 'Chú mèo hay chui vào hộp lạ → nhớ giữ an toàn nhé.',
        example: 'Don’t peek inside my diary — <span class="kw-idiom">curiosity killed the cat</span>!',
        exampleVi: 'Đừng lén đọc nhật ký tớ nha — tò mò quá không tốt đâu!',
        quiz: { q: 'Thành ngữ nhắc nhở đừng tò mò quá mức:', options: ['Early bird', 'Curiosity killed the cat', 'Busy as a bee'], answer: 1, explain: '<span class="kw-idiom">curiosity killed the cat</span>.' }
      },
      {
        id: 't17_7', type: 'idiom', phrase: 'the early bird catches the worm', ipa: '/ði ˈɜːli bɜːd ˈkætʃɪz ðə wɜːm/',
        meaning: '<span class="kw-key">Ai chăm chỉ, bắt đầu sớm sẽ thành công</span>.',
        literal: 'Chú chim dậy sớm bắt được sâu 🐦',
        trap: 'Gặp dạng ngắn là <span class="kw-trap">an early bird</span> (người dậy sớm).',
        tip: 'Học 5 phút từ sáng giúp cả ngày nhẹ tênh.',
        example: 'Minh reviews English at 6:30 a.m. — <span class="kw-idiom">the early bird catches the worm</span>!',
        exampleVi: 'Minh ôn tiếng Anh lúc 6h30 sáng — đúng kiểu chim sớm bắt sâu!',
        quiz: { q: 'A person who wakes up early and works smart is an early ___.', options: ['cat', 'bird', 'bee'], answer: 1, explain: '<span class="kw-idiom">early bird</span>.' }
      },
      {
        id: 't17_8', type: 'idiom', phrase: 'busy as a bee', ipa: '/ˈbɪzi æz ə biː/',
        meaning: '<span class="kw-key">Bận rộn, chăm chỉ</span> như ong.',
        literal: 'Bận như một chú ong 🐝',
        trap: 'So sánh dùng <span class="kw-trap">as … as</span>.',
        tip: 'Ong chăm chỉ bay hút mật không ngừng nghỉ.',
        example: 'My mom is <span class="kw-idiom">busy as a bee</span> cooking for the festival.',
        exampleVi: 'Mẹ mình bận rộn thoăn thoắt nấu đồ ăn cho lễ hội.',
        quiz: { q: 'She is as busy as a ___ preparing for the school fair.', options: ['bee', 'bear', 'fish'], answer: 0, explain: '<span class="kw-idiom">busy as a bee</span>.' }
      }
    ]
  },

  18: {
    diaryStarter: 'On a rainy afternoon, I feel ___ and like to ___.',
    diary: {
      title: 'Cơn mưa chiều dịu mát',
      en: 'The morning started with <span class="kw-collo">bright sunshine</span>, then suddenly <span class="kw-collo">heavy rain</span> arrived. I felt a bit <span class="kw-idiom">under the weather</span>, so I sipped warm tea and smiled because <span class="kw-idiom">every cloud has a silver lining</span>.',
      vi: 'Buổi sáng nắng rực rỡ, rồi bất chợt có cơn mưa nặng hạt. Mình thấy hơi mệt nhẹ nên nhâm nhi trà ấm và mỉm cười vì sau cơn mưa trời lại sáng.',
      trapQuiz: {
        q: '“Mưa to” tiếng Anh nói là gì?',
        options: ['strong rain', 'heavy rain', 'big rain'],
        answer: 1,
        explain: 'Cụm chuẩn là <span class="kw-collo">heavy rain</span> (không dùng <span class="kw-trap">big/strong</span>).'
      }
    },
    items: [
      {
        id: 't18_1', type: 'collo', phrase: 'heavy rain', ipa: '/ˈhevi reɪn/',
        meaning: '<span class="kw-key">Mưa to, mưa nặng hạt</span>.',
        trap: 'Dùng <span class="kw-trap">heavy</span> (không dùng big/strong).',
        tip: 'Gió mạnh → <span class="kw-key">strong wind</span>; mưa to → <span class="kw-key">heavy rain</span>.',
        example: 'The outdoor game stopped because of <span class="kw-collo">heavy rain</span>.',
        exampleVi: 'Trò chơi ngoài trời phải tạm dừng vì mưa nặng hạt.',
        quiz: { q: 'We stayed home due to ___ rain.', options: ['big', 'heavy', 'tall'], answer: 1, explain: '<span class="kw-collo">heavy rain</span>.' }
      },
      {
        id: 't18_2', type: 'collo', phrase: 'bright sunshine', ipa: '/braɪt ˈsʌnʃaɪn/',
        meaning: '<span class="kw-key">Ánh nắng rực rỡ</span>, tươi sáng.',
        trap: 'Tính từ đẹp nhất đi với sunshine là <span class="kw-trap">bright / warm</span>.',
        tip: 'Đúng tinh thần Bright Pastel luôn!',
        example: 'Waking up to <span class="kw-collo">bright sunshine</span> boosts my mood.',
        exampleVi: 'Thức dậy trong ánh nắng rực rỡ làm tâm trạng vui hẳn.',
        quiz: { q: 'They had a picnic in the bright ___.', options: ['rain', 'sunshine', 'fog'], answer: 1, explain: '<span class="kw-collo">bright sunshine</span>.' }
      },
      {
        id: 't18_3', type: 'collo', phrase: 'strong wind', ipa: '/strɒŋ wɪnd/',
        meaning: '<span class="kw-key">Gió mạnh</span>, gió giật.',
        trap: 'Dùng <span class="kw-trap">strong</span> cho wind, <span class="kw-trap">heavy</span> cho rain.',
        tip: 'Nhớ cặp đối: Heavy Rain 🌧️ ↔ Strong Wind 💨.',
        example: 'The <span class="kw-collo">strong wind</span> blew pastel leaves across the yard.',
        exampleVi: 'Cơn gió mạnh thổi những chiếc lá pastel bay khắp sân.',
        quiz: { q: 'Hold your hat! There is a ___ wind today.', options: ['strong', 'heavy', 'thick'], answer: 0, explain: '<span class="kw-collo">strong wind</span>.' }
      },
      {
        id: 't18_4', type: 'collo', phrase: 'thick fog', ipa: '/θɪk fɒɡ/',
        meaning: '<span class="kw-key">Sương mù dày đặc</span>.',
        trap: 'Dùng <span class="kw-trap">thick</span> (dày), không dùng fat.',
        tip: 'Sương dày như tấm chăn phủ trắng buổi sáng.',
        example: 'Drivers slowed down because of the <span class="kw-collo">thick fog</span>.',
        exampleVi: 'Tài xế đi chậm lại vì sương mù dày đặc.',
        quiz: { q: 'We could barely see the road in the ___ fog.', options: ['thick', 'tall', 'loud'], answer: 0, explain: '<span class="kw-collo">thick fog</span>.' }
      },
      {
        id: 't18_5', type: 'idiom', phrase: 'under the weather', ipa: '/ˈʌndə ðə ˈweðə/',
        meaning: '<span class="kw-key">Cảm thấy hơi mệt, không khỏe</span>.',
        literal: 'Ở phía dưới thời tiết ⛅',
        trap: 'Không dùng inside hay below.',
        tip: 'Thời tiết đổi mùa là dễ “under the weather”!',
        example: 'I felt <span class="kw-idiom">under the weather</span>, so I picked Chill Mode.',
        exampleVi: 'Mình hơi mệt nên bật Chế độ Chill 3 phút.',
        quiz: { q: 'If you feel slightly sick, you are ___ the weather.', options: ['over', 'under', 'on'], answer: 1, explain: '<span class="kw-idiom">under the weather</span>.' }
      },
      {
        id: 't18_6', type: 'idiom', phrase: 'every cloud has a silver lining', ipa: '/ˈevri klaʊd hæz ə ˈsɪlvə ˈlaɪnɪŋ/',
        meaning: '<span class="kw-key">Trong cái rủi luôn có cái may</span>.',
        literal: 'Đám mây nào cũng có viền bạc sáng ✨',
        trap: 'Dùng khi động viên người đang gặp chuyện buồn.',
        tip: 'Sau cơn mưa lại có cầu vồng lung linh.',
        example: 'Don’t be sad about the rain — <span class="kw-idiom">every cloud has a silver lining</span>.',
        exampleVi: 'Đừng buồn vì trời mưa — trong khó khăn luôn ẩn chứa điều tốt đẹp.',
        quiz: { q: 'Thành ngữ tương đương “Trong cái rủi có cái may”:', options: ['Every cloud has a silver lining', 'Thick fog', 'Cat nap'], answer: 0, explain: '<span class="kw-idiom">every cloud has a silver lining</span>.' }
      },
      {
        id: 't18_7', type: 'idiom', phrase: 'come rain or shine', ipa: '/kʌm reɪn ɔː ʃaɪn/',
        meaning: '<span class="kw-key">Dù nắng hay mưa, nhất định vẫn làm</span>.',
        literal: 'Mưa hay nắng tới cũng mặc ☀️🌧️',
        trap: 'Giữ nguyên cặp <span class="kw-trap">rain or shine</span>.',
        tip: 'Thói quen 5 phút mỗi ngày: come rain or shine!',
        example: 'Minh practices 5 minutes daily, <span class="kw-idiom">come rain or shine</span>.',
        exampleVi: 'Dù mưa hay nắng, Minh vẫn vui vẻ học 5 phút mỗi ngày.',
        quiz: { q: 'We will visit Grandma tomorrow, come rain or ___.', options: ['snow', 'shine', 'wind'], answer: 1, explain: '<span class="kw-idiom">come rain or shine</span>.' }
      }
    ]
  },

  20: {
    diaryStarter: 'My favorite part of my daily routine is ___ because ___.',
    diary: {
      title: 'Thói quen nhỏ tạo niềm vui lớn',
      en: 'First, I <span class="kw-collo">make the bed</span> and greet Mochi. Then I <span class="kw-collo">have breakfast</span> with warm milk. Even on weekends, I try to <span class="kw-idiom">call it a day</span> only after my 5-minute English box!',
      vi: 'Đầu tiên mình dọn giường rồi chào Mochi. Sau đó mình ăn sáng với sữa ấm. Dù là cuối tuần, mình vẫn mở Hộp Mù tiếng Anh 5 phút rồi mới nghỉ ngơi trọn vẹn!',
      trapQuiz: {
        q: '“Dọn giường buổi sáng” là cụm nào?',
        options: ['do the bed', 'make the bed', 'take the bed'],
        answer: 1,
        explain: 'Ngoại lệ nổi tiếng! Dùng <span class="kw-collo">make the bed</span> (<span class="kw-trap">make</span> chứ không phải do!).'
      }
    },
    items: [
      {
        id: 't20_1', type: 'collo', phrase: 'make the bed', ipa: '/meɪk ðə bed/',
        meaning: '<span class="kw-key">Dọn giường, gấp chăn gối</span> gọn gàng.',
        trap: 'Cực hay bẫy: dùng <span class="kw-trap">make</span> (không phải do).',
        tip: 'Tạo nên chiếc giường xinh mới mỗi sáng → MAKE.',
        example: 'I always <span class="kw-collo">make the bed</span> right after waking up.',
        exampleVi: 'Mình luôn dọn giường ngay sau khi thức dậy.',
        quiz: { q: 'Don’t forget to ___ your bed before school!', options: ['do', 'make', 'wash'], answer: 1, explain: '<span class="kw-collo">make the bed</span>.' }
      },
      {
        id: 't20_2', type: 'collo', phrase: 'daily routine', ipa: '/ˈdeɪli ruːˈtiːn/',
        meaning: '<span class="kw-key">Thói quen sinh hoạt hằng ngày</span>.',
        trap: 'Từ routine đọc là /ruːˈtiːn/.',
        tip: '5 phút tiếng Anh là điểm sáng trong daily routine!',
        example: 'Reading 5 minutes is now part of my <span class="kw-collo">daily routine</span>.',
        exampleVi: 'Đọc 5 phút giờ đã thành thói quen hằng ngày của mình.',
        quiz: { q: 'Brushing teeth twice is a healthy daily ___.', options: ['routine', 'rule', 'chance'], answer: 0, explain: '<span class="kw-collo">daily routine</span>.' }
      },
      {
        id: 't20_3', type: 'collo', phrase: 'do the shopping', ipa: '/duː ðə ˈʃɒpɪŋ/',
        meaning: '<span class="kw-key">Đi mua sắm</span> đồ dùng hằng ngày.',
        trap: 'Khác nhẹ với <span class="kw-trap">go shopping</span> (đi dạo mua sắm chung).',
        tip: 'Đi chợ mua đồ ăn cho nhà dùng <span class="kw-key">do the shopping</span>.',
        example: 'Mom and I <span class="kw-collo">do the shopping</span> every Saturday morning.',
        exampleVi: 'Mẹ và mình đi chợ mua sắm mỗi sáng thứ Bảy.',
        quiz: { q: 'We need to ___ the shopping before dinner.', options: ['make', 'do', 'take'], answer: 1, explain: '<span class="kw-collo">do the shopping</span>.' }
      },
      {
        id: 't20_4', type: 'collo', phrase: 'take a shower', ipa: '/teɪk ə ˈʃaʊə/',
        meaning: '<span class="kw-key">Tắm vòi sen</span>.',
        trap: 'Cũng có thể nói <span class="kw-trap">have a shower</span> (Anh-Anh).',
        tip: 'Mỹ hay dùng <span class="kw-key">take</span>, Anh hay dùng <span class="kw-key">have</span> — cả hai đều xịn.',
        example: 'After playing badminton, I <span class="kw-collo">take a shower</span>.',
        exampleVi: 'Chơi cầu lông xong mình đi tắm vòi sen.',
        quiz: { q: 'He goes upstairs to ___ a quick shower.', options: ['do', 'take', 'make'], answer: 1, explain: '<span class="kw-collo">take a shower</span>.' }
      },
      {
        id: 't20_5', type: 'idiom', phrase: 'call it a day', ipa: '/kɔːl ɪt ə deɪ/',
        meaning: '<span class="kw-key">Nghỉ tay, kết thúc việc</span> hôm nay.',
        literal: 'Gọi nó là một ngày rồi 🌙',
        trap: 'Không có nghĩa đen là xem lịch.',
        tip: 'Xong Daily Quest 3/3 → vui vẻ “call it a day”!',
        example: 'We finished three exercises — let’s <span class="kw-idiom">call it a day</span>!',
        exampleVi: 'Xong 3 bài rồi — tụi mình nghỉ tay thôi nào!',
        quiz: { q: 'It’s 9:30 p.m.; let’s ___ it a day and rest.', options: ['say', 'call', 'make'], answer: 1, explain: '<span class="kw-idiom">call it a day</span>.' }
      },
      {
        id: 't20_6', type: 'idiom', phrase: 'hit the hay', ipa: '/hɪt ðə heɪ/',
        meaning: '<span class="kw-key">Đi ngủ thôi</span>!',
        literal: 'Đập xuống đống rơm 🛏️',
        trap: 'Cũng gặp <span class="kw-trap">hit the sack</span> nghĩa y hệt.',
        tip: 'Xưa giường nhồi rơm (hay), giờ nói vui là lên giường ngủ.',
        example: 'I am sleepy, so I will <span class="kw-idiom">hit the hay</span> early tonight.',
        exampleVi: 'Mình buồn ngủ rồi, tối nay đi ngủ sớm thôi.',
        quiz: { q: '“Hit the hay” nghĩa là gì?', options: ['Đi tập thể dục', 'Đi ngủ', 'Ăn tối'], answer: 1, explain: '<span class="kw-idiom">hit the hay</span> = đi ngủ.' }
      },
      {
        id: 't20_7', type: 'idiom', phrase: 'rise and shine', ipa: '/raɪz ænd ʃaɪn/',
        meaning: '<span class="kw-key">Dậy đi nào, chào ngày mới rực rỡ!</span>',
        literal: 'Thức dậy và tỏa sáng ☀️',
        trap: 'Dùng để gọi dậy buổi sáng đầy năng lượng.',
        tip: 'Lời chào sáng cực đáng yêu của ba mẹ dành cho Minh.',
        example: '<span class="kw-idiom">Rise and shine</span>, Minh! Mochi is waiting.',
        exampleVi: 'Dậy tỏa sáng nào Minh ơi! Bé Mèo Mochi đang đợi nè.',
        quiz: { q: 'Mom smiled and said “Rise and ___!” at 6:30 a.m.', options: ['sleep', 'shine', 'run'], answer: 1, explain: '<span class="kw-idiom">rise and shine</span>.' }
      }
    ]
  },

  22: {
    diaryStarter: 'My favorite corner of my room feels like ___ because ___.',
    diary: {
      title: 'Góc bàn nhỏ ấm cúng của Minh',
      en: 'Even though my desk is small, I try to <span class="kw-collo">keep it tidy</span> so I feel calm. When I open the window, my bedroom truly makes me feel <span class="kw-idiom">at home</span>. Remember: <span class="kw-idiom">home sweet home</span>!',
      vi: 'Dù bàn học nhỏ xinh nhưng mình luôn giữ ngăn nắp để thấy nhẹ nhàng. Khi mở cửa sổ, căn phòng thực sự làm mình thấy thoải mái như đang ở nơi ấm áp nhất: Nhà vẫn là nhất!',
      trapQuiz: {
        q: '“Chuyển nhà mới” nói là gì?',
        options: ['change house', 'move house', 'take house'],
        answer: 1,
        explain: 'Cụm tự nhiên là <span class="kw-collo">move house</span>.'
      }
    },
    items: [
      {
        id: 't22_1', type: 'collo', phrase: 'keep the room tidy', ipa: '/kiːp ðə ruːm ˈtaɪdi/',
        meaning: '<span class="kw-key">Giữ phòng gọn gàng, ngăn nắp</span>.',
        trap: 'Cấu trúc: <span class="kw-trap">keep + O + adj</span>.',
        tip: 'Góc bàn gọn gàng → tâm trí sáng trong.',
        example: 'It takes 2 minutes to <span class="kw-collo">keep the room tidy</span>.',
        exampleVi: 'Chỉ mất 2 phút để giữ phòng ngăn nắp.',
        quiz: { q: 'Please keep your study desk ___.', options: ['tidily', 'tidy', 'tidying'], answer: 1, explain: 'Sau keep + O dùng tính từ <span class="kw-collo">tidy</span>.' }
      },
      {
        id: 't22_2', type: 'collo', phrase: 'move house', ipa: '/muːv haʊs/',
        meaning: '<span class="kw-key">Chuyển nhà</span> sang nơi ở mới.',
        trap: 'Không nói <span class="kw-trap">change house</span>.',
        tip: 'Di chuyển cả đồ đạc sang nhà mới → MOVE house.',
        example: 'My cousin will <span class="kw-collo">move house</span> next month.',
        exampleVi: 'Em họ mình sẽ chuyển nhà vào tháng tới.',
        quiz: { q: 'They packed boxes because they are going to ___ house.', options: ['change', 'move', 'go'], answer: 1, explain: '<span class="kw-collo">move house</span>.' }
      },
      {
        id: 't22_3', type: 'collo', phrase: 'pay the rent', ipa: '/peɪ ðə rent/',
        meaning: '<span class="kw-key">Trả tiền thuê nhà</span>.',
        trap: 'Phải có <span class="kw-trap">the</span> trong pay the rent.',
        tip: 'Rent = tiền thuê căn hộ / phòng trọ.',
        example: 'Students living far away <span class="kw-collo">pay the rent</span> monthly.',
        exampleVi: 'Sinh viên ở xa trả tiền thuê nhà theo tháng.',
        quiz: { q: 'We ___ the rent on the first day of the month.', options: ['give', 'pay', 'make'], answer: 1, explain: '<span class="kw-collo">pay the rent</span>.' }
      },
      {
        id: 't22_4', type: 'collo', phrase: 'share a room with', ipa: '/ʃeər ə ruːm wɪð/',
        meaning: '<span class="kw-key">Ở chung phòng với</span> ai.',
        trap: 'Nhớ giới từ <span class="kw-trap">with</span>.',
        tip: 'Share a room = chia sẻ không gian cùng nhau.',
        example: 'On the school trip, I <span class="kw-collo">shared a room</span> <span class="kw-trap">with</span> Lan.',
        exampleVi: 'Trong chuyến đi trường, mình ở chung phòng với Lan.',
        quiz: { q: 'She shares a bedroom ___ her younger sister.', options: ['to', 'with', 'for'], answer: 1, explain: '<span class="kw-collo">share a room with</span>.' }
      },
      {
        id: 't22_5', type: 'idiom', phrase: 'make yourself at home', ipa: '/meɪk jɔːˈself æt həʊm/',
        meaning: '<span class="kw-key">Cứ tự nhiên như ở nhà nhé!</span>',
        literal: 'Làm cho bản thân thấy ở nhà 🏡',
        trap: 'Dùng <span class="kw-trap">at home</span> (không thêm the).',
        tip: 'Câu mời khách cực lịch sự và ấm áp.',
        example: 'Welcome in! Please <span class="kw-idiom">make yourself at home</span>.',
        exampleVi: 'Mời vào! Cứ tự nhiên như ở nhà nha.',
        quiz: { q: 'Sit down and make yourself ___ home!', options: ['in', 'at', 'on'], answer: 1, explain: '<span class="kw-idiom">make yourself at home</span>.' }
      },
      {
        id: 't22_6', type: 'idiom', phrase: 'home sweet home', ipa: '/həʊm swiːt həʊm/',
        meaning: '<span class="kw-key">Không đâu bằng nhà mình</span>, về nhà thật ngọt ngào!',
        literal: 'Nhà ơi nhà ngọt ngào 💖',
        trap: 'Thường nói khi vừa về tới nhà sau chuyến đi xa.',
        tip: 'Ngắn gọn, dễ thương, hay in lên thảm chùi chân!',
        example: 'After a long week, we sighed: <span class="kw-idiom">Home sweet home</span>!',
        exampleVi: 'Sau tuần dài, cả nhà reo lên: Về nhà thích quá!',
        quiz: { q: 'Home ___ home!', options: ['nice', 'sweet', 'warm'], answer: 1, explain: '<span class="kw-idiom">home sweet home</span>.' }
      },
      {
        id: 't22_7', type: 'idiom', phrase: 'under one roof', ipa: '/ˈʌndə wʌn ruːf/',
        meaning: '<span class="kw-key">Chung sống dưới một mái nhà</span>.',
        literal: 'Dưới cùng một mái ngói 🏠',
        trap: 'Dùng giới từ <span class="kw-trap">under</span>.',
        tip: 'Ba thế hệ sống cùng nhau = under one roof.',
        example: 'Three generations live happily <span class="kw-idiom">under one roof</span>.',
        exampleVi: 'Ba thế hệ sống hạnh phúc dưới một mái nhà.',
        quiz: { q: 'Our big family lives under one ___.', options: ['wall', 'roof', 'door'], answer: 1, explain: '<span class="kw-idiom">under one roof</span>.' }
      }
    ]
  },

  23: {
    diaryStarter: 'On weekends, my favorite snack is ___ and it tastes ___!',
    diary: {
      title: 'Tiệc trà đào chiều Chủ nhật',
      en: 'Today I wanted to <span class="kw-collo">have a quick snack</span> while reviewing English. I love sweet desserts because I <span class="kw-idiom">have a sweet tooth</span>, but Mom prefers a <span class="kw-collo">balanced diet</span> with lots of veggies!',
      vi: 'Hôm nay mình ăn nhẹ một chút trong lúc ôn tiếng Anh. Mình rất mê đồ ngọt nhưng mẹ luôn nhắc ăn uống cân bằng thật nhiều rau xanh!',
      trapQuiz: {
        q: '“Một bữa ăn nhanh/ăn nhẹ” là cụm nào?',
        options: ['have a quick snack', 'do a quick snack', 'say a snack'],
        answer: 0,
        explain: 'Ăn/uống dùng <span class="kw-collo">have</span>: <span class="kw-collo">have a quick snack</span>.'
      }
    },
    items: [
      {
        id: 't23_1', type: 'collo', phrase: 'balanced diet', ipa: '/ˈbælənst ˈdaɪət/',
        meaning: '<span class="kw-key">Chế độ ăn cân bằng</span> đủ chất.',
        trap: 'Không chỉ nghĩa là “ăn kiêng giảm cân” đâu nhé!',
        tip: 'Cân bằng rau, trái cây, đạm và nước lọc.',
        example: 'A <span class="kw-collo">balanced diet</span> gives students energy all day.',
        exampleVi: 'Chế độ ăn cân bằng giúp học sinh tràn năng lượng cả ngày.',
        quiz: { q: 'Eating fruits and vegetables is part of a ___ diet.', options: ['balanced', 'heavy', 'fast'], answer: 0, explain: '<span class="kw-collo">balanced diet</span>.' }
      },
      {
        id: 't23_2', type: 'collo', phrase: 'have a quick snack', ipa: '/hæv ə kwɪk snæk/',
        meaning: '<span class="kw-key">Ăn vặt / ăn nhẹ nhanh</span>.',
        trap: 'Dùng <span class="kw-trap">have</span> thay eat vẫn rất bản xứ.',
        tip: 'Snack nhẹ chiều giúp não tỉnh táo hơn.',
        example: 'Let’s <span class="kw-collo">have a quick snack</span> before doing the quiz.',
        exampleVi: 'Tụi mình ăn nhẹ một chút trước khi làm trắc nghiệm nha.',
        quiz: { q: 'I had a ___ snack during break time.', options: ['quick', 'tall', 'loud'], answer: 0, explain: '<span class="kw-collo">have a quick snack</span>.' }
      },
      {
        id: 't23_3', type: 'collo', phrase: 'fast food', ipa: '/fɑːst fuːd/',
        meaning: '<span class="kw-key">Đồ ăn nhanh</span> (khoai chiên, gà rán…).',
        trap: 'KHÔNG nói <span class="kw-trap">quick food</span>.',
        tip: 'Đồ ăn nhanh = <span class="kw-key">fast</span>; bữa ăn nhẹ = <span class="kw-key">quick</span>!',
        example: 'We try not to eat too much <span class="kw-collo">fast food</span>.',
        exampleVi: 'Nhà mình cố gắng không ăn quá nhiều đồ ăn nhanh.',
        quiz: { q: 'Burgers and fries are examples of ___ food.', options: ['quick', 'fast', 'speed'], answer: 1, explain: '<span class="kw-collo">fast food</span> (không dùng quick).' }
      },
      {
        id: 't23_4', type: 'collo', phrase: 'home-cooked meal', ipa: '/ˌhəʊm ˈkʊkt miːl/',
        meaning: '<span class="kw-key">Bữa cơm nhà nấu</span> thơm ngon.',
        trap: 'Cả cụm có dấu gạch nối <span class="kw-trap">home-cooked</span>.',
        tip: 'Không có gì ngon hơn cơm mẹ nấu!',
        example: 'Nothing beats a warm <span class="kw-collo">home-cooked meal</span>.',
        exampleVi: 'Không gì sánh bằng một bữa cơm nhà nóng hổi.',
        quiz: { q: 'She missed her mom’s ___ meals at camp.', options: ['home-cooked', 'fast-made', 'house-did'], answer: 0, explain: '<span class="kw-collo">home-cooked meal</span>.' }
      },
      {
        id: 't23_5', type: 'idiom', phrase: 'have a sweet tooth', ipa: '/hæv ə swiːt tuːθ/',
        meaning: '<span class="kw-key">Hảo ngọt</span>, cực thích bánh kẹo trà sữa.',
        literal: 'Có một chiếc răng ngọt 🍭',
        trap: 'Số ít <span class="kw-trap">tooth</span> (không dùng teeth).',
        tip: 'Mê trà đào bánh flan = chắc chắn có “sweet tooth”!',
        example: 'Minh <span class="kw-idiom">has a sweet tooth</span> — she loves strawberry cake!',
        exampleVi: 'Minh rất hảo ngọt — bạn ấy mê bánh dâu lắm!',
        quiz: { q: 'She has a sweet ___ and adores chocolate.', options: ['teeth', 'tooth', 'tongue'], answer: 1, explain: '<span class="kw-idiom">have a sweet tooth</span> (số ít).' }
      },
      {
        id: 't23_6', type: 'idiom', phrase: 'a piece of cake', ipa: '/ə piːs əv keɪk/',
        meaning: '<span class="kw-key">Dễ ợt</span>, làm cái vèo là xong.',
        literal: 'Một miếng bánh kem 🍰',
        trap: 'Không thay cake bằng bread hay cookie.',
        tip: 'Bánh ngon ăn nhanh → việc dễ làm nhanh!',
        example: 'After practicing 5 minutes a day, this quiz is <span class="kw-idiom">a piece of cake</span>.',
        exampleVi: 'Luyện 5 phút mỗi ngày nên bài kiểm tra này dễ ợt luôn.',
        quiz: { q: 'The spelling test was a piece of ___.', options: ['pie', 'cake', 'bread'], answer: 1, explain: '<span class="kw-idiom">a piece of cake</span>.' }
      },
      {
        id: 't23_7', type: 'idiom', phrase: 'cup of tea', ipa: '/kʌp əv tiː/',
        meaning: '<span class="kw-key">Sở thích / gu đúng điệu</span> (thường dùng phủ định: not my cup of tea).',
        literal: 'Tách trà của tôi 🍵',
        trap: 'Hay đi với dạng <span class="kw-trap">not someone’s cup of tea</span>.',
        tip: 'Không hợp gu = “not my cup of tea”.',
        example: 'Horror movies are really <span class="kw-trap">not</span> my <span class="kw-idiom">cup of tea</span>.',
        exampleVi: 'Phim kinh dị thực sự không phải gu của mình đâu.',
        quiz: { q: 'Spicy noodles aren’t my cup of ___.', options: ['milk', 'tea', 'juice'], answer: 1, explain: '<span class="kw-idiom">cup of tea</span> = hợp gu.' }
      }
    ]
  },

  28: {
    diaryStarter: 'To relax after school, I like to ___ because ___.',
    diary: {
      title: 'Buổi tối nghe nhạc chill',
      en: 'After finishing homework, I <span class="kw-collo">listen to music</span> and <span class="kw-collo">unwind after a long day</span>. On Fridays, my family watches a comedy that makes us <span class="kw-idiom">laugh our heads off</span>!',
      vi: 'Làm xong bài tập mình nghe nhạc thư giãn sau ngày dài. Tối thứ Sáu cả nhà xem phim hài cười nghiêng ngả!',
      trapQuiz: {
        q: '“Nghe nhạc” luôn cần giới từ nào?',
        options: ['listen music', 'listen to music', 'listen at music'],
        answer: 1,
        explain: 'Bắt buộc có <span class="kw-trap">to</span>: <span class="kw-collo">listen to music</span>.'
      }
    },
    items: [
      {
        id: 't28_1', type: 'collo', phrase: 'listen to music', ipa: '/ˈlɪsn tə ˈmjuːzɪk/',
        meaning: '<span class="kw-key">Nghe nhạc</span> thư giãn.',
        trap: 'Luôn nhớ <span class="kw-trap">to</span> sau listen (nhiều bạn hay quên!).',
        tip: 'Chữ <span class="kw-key">t</span> trong listen bị câm.',
        example: 'I love to <span class="kw-collo">listen</span> <span class="kw-trap">to</span> <span class="kw-collo">music</span> while drawing.',
        exampleVi: 'Mình thích nghe nhạc trong lúc vẽ tranh.',
        quiz: { q: 'She listens ___ soft lo-fi music every night.', options: ['at', 'to', 'for'], answer: 1, explain: '<span class="kw-collo">listen to music</span>.' }
      },
      {
        id: 't28_2', type: 'collo', phrase: 'go to the cinema', ipa: '/ɡəʊ tə ðə ˈsɪnəmə/',
        meaning: '<span class="kw-key">Đi xem phim chiếu rạp</span>.',
        trap: 'Nhớ mạo từ <span class="kw-trap">the</span> trước cinema.',
        tip: 'Mỹ hay dùng “go to the movies” cũng tương đương.',
        example: 'We plan to <span class="kw-collo">go to the cinema</span> this weekend.',
        exampleVi: 'Tụi mình định cuối tuần đi rạp xem phim.',
        quiz: { q: 'Let’s go to ___ cinema on Saturday!', options: ['a', 'the', 'Ø'], answer: 1, explain: '<span class="kw-collo">go to the cinema</span>.' }
      },
      {
        id: 't28_3', type: 'collo', phrase: 'catchy tune', ipa: '/ˈkætʃi tjuːn/',
        meaning: '<span class="kw-key">Giai điệu bắt tai</span>, dễ ngân nga.',
        trap: 'Khác với lyrics (lời bài hát).',
        tip: 'Catchy = “bắt dính” vào tai luôn!',
        example: 'That cartoon song has such a <span class="kw-collo">catchy tune</span>.',
        exampleVi: 'Bài hát phim hoạt hình đó có giai điệu cực bắt tai.',
        quiz: { q: 'I can’t stop humming this ___ tune!', options: ['catchy', 'heavy', 'tall'], answer: 0, explain: '<span class="kw-collo">catchy tune</span>.' }
      },
      {
        id: 't28_4', type: 'collo', phrase: 'have a good time', ipa: '/hæv ə ɡʊd taɪm/',
        meaning: '<span class="kw-key">Có khoảng thời gian thật vui</span>.',
        trap: 'Dùng <span class="kw-trap">have</span> + a good time (không bỏ mạo từ a).',
        tip: 'Chúc bạn đi chơi vui: “Have a good time!”.',
        example: 'Did you <span class="kw-collo">have a good time</span> at the music club?',
        exampleVi: 'Bạn có chơi vui ở câu lạc bộ âm nhạc không?',
        quiz: { q: 'Hope you ___ a good time at the concert!', options: ['make', 'do', 'have'], answer: 2, explain: '<span class="kw-collo">have a good time</span>.' }
      },
      {
        id: 't28_5', type: 'idiom', phrase: 'laugh your head off', ipa: '/lɑːf jɔː hed ɒf/',
        meaning: '<span class="kw-key">Cười nghiêng ngả</span>, cười vỡ bụng.',
        literal: 'Cười rơi cả đầu 🤣',
        trap: 'Nói phóng đại vui vẻ với bạn bè.',
        tip: 'Xem mèo nghịch hộp giấy là cười “laugh my head off”!',
        example: 'We <span class="kw-idiom">laughed our heads off</span> watching Mochi chase a ribbon.',
        exampleVi: 'Cả nhà cười lăn khi xem Mochi vờn dải ruy băng.',
        quiz: { q: 'The comedy was so funny we laughed our ___ off.', options: ['hands', 'heads', 'ears'], answer: 1, explain: '<span class="kw-idiom">laugh your head off</span>.' }
      },
      {
        id: 't28_6', type: 'idiom', phrase: 'let your hair down', ipa: '/let jɔː heə daʊn/',
        meaning: '<span class="kw-key">Thoải mái xõa stress, thư giãn</span> hết cỡ.',
        literal: 'Xõa tóc xuống sau giờ học 🎀',
        trap: 'Không có nghĩa đen là phải bỏ kẹp tóc.',
        tip: 'Hết giờ học rồi, thư giãn thôi!',
        example: 'It’s Sunday — time to <span class="kw-idiom">let your hair down</span>!',
        exampleVi: 'Chủ nhật rồi — đến lúc thư giãn thoải mái nhé!',
        quiz: { q: '“Let your hair down” nghĩa là gì?', options: ['Đi cắt tóc', 'Thư giãn thoải mái', 'Học bài khuya'], answer: 1, explain: '<span class="kw-idiom">let your hair down</span> = thư giãn.' }
      },
      {
        id: 't28_7', type: 'idiom', phrase: 'couch potato', ipa: '/kaʊtʃ pəˈteɪtəʊ/',
        meaning: '<span class="kw-key">Người lười vận động</span>, chỉ nằm ghế sofa xem TV.',
        literal: 'Củ khoai tây nằm trên sofa 🥔',
        trap: 'Từ vui để tự nhắc mình đứng dậy vươn vai!',
        tip: 'Hết giờ Pomodoro nhớ vươn vai đừng thành couch potato nha.',
        example: 'Don’t be a <span class="kw-idiom">couch potato</span> all afternoon — let’s stretch!',
        exampleVi: 'Đừng ngồi lì trên sofa cả chiều — đứng dậy vươn vai nào!',
        quiz: { q: 'Someone who sits watching TV all day is a couch ___.', options: ['tomato', 'potato', 'carrot'], answer: 1, explain: '<span class="kw-idiom">couch potato</span>.' }
      }
    ]
  },

  30: {
    diaryStarter: 'My favorite pastel outfit is ___ because it makes me feel ___.',
    diary: {
      title: 'Phối đồ pastel đi chơi cuối tuần',
      en: 'Minh loves to <span class="kw-collo">dress up</span> in a butter-yellow cardigan and cute sneakers. She knows what <span class="kw-collo">goes well with</span> pastel pink! Remember, clothes should be comfy and make you feel <span class="kw-idiom">fit like a glove</span>.',
      vi: 'Minh thích diện chiếc cardigan vàng bơ và giày thể thao xinh xắn. Bạn ấy biết rõ màu nào hợp với hồng pastel! Quần áo đẹp nhất là khi vừa vặn như in và thoải mái.',
      trapQuiz: {
        q: '“Thử quần áo trước khi mua” là cụm nào?',
        options: ['try on', 'put up', 'take off'],
        answer: 0,
        explain: '<span class="kw-collo">try on</span> = mặc thử.'
      }
    },
    items: [
      {
        id: 't30_1', type: 'collo', phrase: 'dress up', ipa: '/dres ʌp/',
        meaning: '<span class="kw-key">Ăn diện thật đẹp</span> cho dịp đặc biệt.',
        trap: 'Khác với <span class="kw-trap">get dressed</span> (mặc đồ bình thường).',
        tip: 'Up = nâng cấp phong cách lên lung linh hơn!',
        example: 'We like to <span class="kw-collo">dress up</span> for the New Year photo.',
        exampleVi: 'Tụi mình thích ăn diện xinh xắn để chụp ảnh năm mới.',
        quiz: { q: 'She wants to ___ up in her mint dress for the party.', options: ['wear', 'dress', 'put'], answer: 1, explain: '<span class="kw-collo">dress up</span>.' }
      },
      {
        id: 't30_2', type: 'collo', phrase: 'go well with', ipa: '/ɡəʊ wel wɪð/',
        meaning: '<span class="kw-key">Hợp màu / phối hợp đẹp với</span>.',
        trap: 'Luôn đi với <span class="kw-trap">well with</span>.',
        tip: 'Hồng pastel + trắng kem → goes well with!',
        example: 'This hair ribbon <span class="kw-collo">goes well</span> <span class="kw-trap">with</span> your cardigan.',
        exampleVi: 'Chiếc nơ tóc này cực kỳ hợp với áo cardigan của bạn.',
        quiz: { q: 'White sneakers go ___ with almost every outfit.', options: ['good', 'well', 'nice'], answer: 1, explain: '<span class="kw-collo">go well with</span>.' }
      },
      {
        id: 't30_3', type: 'collo', phrase: 'try on clothes', ipa: '/traɪ ɒn kləʊðz/',
        meaning: '<span class="kw-key">Mặc thử quần áo</span>.',
        trap: 'Nhớ giới từ <span class="kw-trap">on</span> (đừng nhầm with).',
        tip: 'Đặt lên người thử (on) trước khi mua.',
        example: 'Can I <span class="kw-collo">try</span> <span class="kw-trap">on</span> this hoodie in size M?',
        exampleVi: 'Mình có thể mặc thử chiếc áo hoodie cỡ M này không?',
        quiz: { q: 'I went to the fitting room to try ___ the jacket.', options: ['in', 'on', 'up'], answer: 1, explain: '<span class="kw-collo">try on</span>.' }
      },
      {
        id: 't30_4', type: 'collo', phrase: 'in fashion', ipa: '/ɪn ˈfæʃn/',
        meaning: '<span class="kw-key">Đang thịnh hành, hợp mốt</span>.',
        trap: 'Trái nghĩa là <span class="kw-trap">out of fashion</span> (lỗi mốt).',
        tip: 'In = đang ở trong làn sóng xu hướng.',
        example: 'Bright pastel colors are <span class="kw-collo">in fashion</span> this spring.',
        exampleVi: 'Tông màu pastel tươi sáng đang rất hợp mốt mùa xuân này.',
        quiz: { q: 'Cute cat hairpins are really ___ fashion right now.', options: ['at', 'in', 'on'], answer: 1, explain: '<span class="kw-collo">in fashion</span>.' }
      },
      {
        id: 't30_5', type: 'idiom', phrase: 'fit like a glove', ipa: '/fɪt laɪk ə ɡlʌv/',
        meaning: '<span class="kw-key">Vừa vặn như in</span>, cực chuẩn dáng.',
        literal: 'Vừa khít như chiếc găng tay 🧤',
        trap: 'Dùng với quần áo, giày dép vừa đẹp.',
        tip: 'Chiếc găng tay ôm vừa vặn từng ngón tay.',
        example: 'The mint overalls <span class="kw-idiom">fit like a glove</span>!',
        exampleVi: 'Bộ váy yếm xanh mint vừa vặn như in luôn!',
        quiz: { q: 'These new shoes fit like a ___.', options: ['hat', 'glove', 'sock'], answer: 1, explain: '<span class="kw-idiom">fit like a glove</span>.' }
      },
      {
        id: 't30_6', type: 'idiom', phrase: 'dressed to the nines', ipa: '/drest tə ðə naɪnz/',
        meaning: '<span class="kw-key">Ăn diện lộng lẫy từ đầu đến chân</span>.',
        literal: 'Mặc đẹp đến tận số 9 ✨',
        trap: 'Luôn có số nhiều <span class="kw-trap">nines</span>.',
        tip: 'Số 9 = mức điểm gần tuyệt đối, đẹp xuất sắc!',
        example: 'Everyone was <span class="kw-idiom">dressed to the nines</span> for graduation.',
        exampleVi: 'Ai cũng diện lộng lẫy trong buổi lễ tốt nghiệp.',
        quiz: { q: 'She came dressed to the ___ for the school gala.', options: ['tens', 'nines', 'fives'], answer: 1, explain: '<span class="kw-idiom">dressed to the nines</span>.' }
      },
      {
        id: 't30_7', type: 'idiom', phrase: 'at the drop of a hat', ipa: '/æt ðə drɒp əv ə hæt/',
        meaning: '<span class="kw-key">Ngay lập tức</span>, không chần chừ.',
        literal: 'Ngay khoảnh khắc chiếc mũ rơi xuống 👒',
        trap: 'Nhớ giới từ <span class="kw-trap">at</span> đầu cụm.',
        tip: 'Chiếc mũ vừa thả xuống là đi ngay tức thì!',
        example: 'Minh would buy cute cat stickers <span class="kw-idiom">at the drop of a hat</span>.',
        exampleVi: 'Cứ thấy sticker mèo xinh là Minh mê mua ngay tức thì.',
        quiz: { q: 'He is ready to help friends at the drop of a ___.', options: ['shoe', 'hat', 'bag'], answer: 1, explain: '<span class="kw-idiom">at the drop of a hat</span>.' }
      }
    ]
  },

  31: {
    diaryStarter: 'My lucky pastel color is ___ because it makes me think of ___.',
    diary: {
      title: 'Thế giới màu sắc kỳ diệu',
      en: 'Only <span class="kw-idiom">once in a blue moon</span> do I stay up late. When I got a <span class="kw-idiom">green light</span> from Mom to decorate my desk, I felt <span class="kw-idiom">in the pink</span> and even passed my test <span class="kw-idiom">with flying colors</span>!',
      vi: 'Hiếm lắm mình mới thức khuya. Khi được mẹ bật đèn xanh cho tự trang trí bàn học, mình vui khỏe tràn đầy và còn vượt qua bài kiểm tra cực kỳ xuất sắc!',
      trapQuiz: {
        q: '“Vượt qua bài thi xuất sắc” là thành ngữ màu sắc nào?',
        options: ['with flying colors', 'out of the blue', 'green thumb'],
        answer: 0,
        explain: '<span class="kw-idiom">with flying colors</span> = thành công rực rỡ.'
      }
    },
    items: [
      {
        id: 't31_1', type: 'idiom', phrase: 'with flying colors', ipa: '/wɪð ˈflaɪɪŋ ˈkʌləz/',
        meaning: '<span class="kw-key">Thành công rực rỡ</span>, điểm số cực cao.',
        literal: 'Với những lá cờ bay phấp phới 🎏',
        trap: 'Thường đi với động từ <span class="kw-trap">pass</span>.',
        tip: 'Tưởng tượng cờ sắc màu bay rợp trời chúc mừng Minh!',
        example: 'Minh passed the English quiz <span class="kw-idiom">with flying colors</span>.',
        exampleVi: 'Minh đã vượt qua bài kiểm tra tiếng Anh thật xuất sắc.',
        quiz: { q: 'She passed her exam with flying ___.', options: ['ribbons', 'colors', 'flags'], answer: 1, explain: '<span class="kw-idiom">with flying colors</span>.' }
      },
      {
        id: 't31_2', type: 'idiom', phrase: 'once in a blue moon', ipa: '/wʌns ɪn ə bluː muːn/',
        meaning: '<span class="kw-key">Hiếm khi lắm</span> mới xảy ra.',
        literal: 'Một lần vào đêm trăng xanh 🌙',
        trap: 'Không có nghĩa đen là mặt trăng màu xanh.',
        tip: 'Trăng xanh cực hiếm → sự việc ít gặp!',
        example: 'We eat fast food <span class="kw-idiom">once in a blue moon</span>.',
        exampleVi: 'Hiếm lắm nhà mình mới ăn đồ ăn nhanh.',
        quiz: { q: 'My cat sleeps on the floor once in a ___ moon.', options: ['pink', 'blue', 'yellow'], answer: 1, explain: '<span class="kw-idiom">once in a blue moon</span>.' }
      },
      {
        id: 't31_3', type: 'idiom', phrase: 'out of the blue', ipa: '/aʊt əv ðə bluː/',
        meaning: '<span class="kw-key">Bất ngờ, đột ngột</span> không báo trước.',
        literal: 'Từ bầu trời xanh rơi xuống ☁️',
        trap: 'Đi với <span class="kw-trap">out of the blue</span>.',
        tip: 'Tin vui xuất hiện đột ngột như nắng giữa trời xanh.',
        example: 'A cute postcard arrived <span class="kw-idiom">out of the blue</span>.',
        exampleVi: 'Một tấm bưu thiếp xinh xắn bất ngờ gửi đến.',
        quiz: { q: 'My old friend texted me out of the ___.', options: ['red', 'blue', 'green'], answer: 1, explain: '<span class="kw-idiom">out of the blue</span> = đột ngột.' }
      },
      {
        id: 't31_4', type: 'idiom', phrase: 'give the green light', ipa: '/ɡɪv ðə ɡriːn laɪt/',
        meaning: '<span class="kw-key">Cho phép, bật đèn xanh</span> để bắt đầu.',
        literal: 'Bật đèn giao thông xanh 🚦',
        trap: 'Đi kèm động từ <span class="kw-trap">give / get</span>.',
        tip: 'Đèn xanh là được phép chạy ngay!',
        example: 'The teacher <span class="kw-idiom">gave us the green light</span> for the art project.',
        exampleVi: 'Cô giáo đã đồng ý cho tụi mình làm dự án vẽ tranh.',
        quiz: { q: 'Dad gave me the ___ light to adopt a kitten.', options: ['red', 'green', 'yellow'], answer: 1, explain: '<span class="kw-idiom">green light</span> = cho phép.' }
      },
      {
        id: 't31_5', type: 'idiom', phrase: 'in the pink', ipa: '/ɪn ðə pɪŋk/',
        meaning: '<span class="kw-key">Rất khỏe mạnh, rạng rỡ</span> tràn sức sống.',
        literal: 'Ở trong sắc hồng tươi 💗',
        trap: 'Không phải nghĩa đen là mặc áo hồng.',
        tip: 'Má hồng phúng phính là dấu hiệu đang khỏe re!',
        example: 'After resting well, Minh is back <span class="kw-idiom">in the pink</span>.',
        exampleVi: 'Sau khi nghỉ ngơi ngon giấc, Minh đã khỏe khoắn rạng rỡ.',
        quiz: { q: '“In the pink” diễn tả tình trạng gì?', options: ['Buồn bã', 'Khỏe mạnh, tràn sức sống', 'Tức giận'], answer: 1, explain: '<span class="kw-idiom">in the pink</span> = rất khỏe.' }
      },
      {
        id: 't31_6', type: 'idiom', phrase: 'have a green thumb', ipa: '/hæv ə ɡriːn θʌm/',
        meaning: '<span class="kw-key">Khéo tay trồng cây</span>, cây nào cũng xanh tốt.',
        literal: 'Có ngón cái màu xanh lá 🌱',
        trap: 'Anh-Anh hay nói <span class="kw-trap">green fingers</span>.',
        tip: 'Đụng đâu cây mọc xanh mướt tới đó!',
        example: 'Grandma <span class="kw-idiom">has a green thumb</span> — her tulips always bloom!',
        exampleVi: 'Bà ngoại cực khéo trồng cây — hoa tulip lúc nào cũng nở rộ!',
        quiz: { q: 'Her succulent garden thrives because she has a green ___.', options: ['thumb', 'nose', 'foot'], answer: 0, explain: '<span class="kw-idiom">green thumb</span>.' }
      },
      {
        id: 't31_7', type: 'idiom', phrase: 'golden opportunity', ipa: '/ˈɡəʊldən ˌɒpəˈtjuːnəti/',
        meaning: '<span class="kw-key">Cơ hội vàng</span>, cực kỳ quý giá.',
        literal: 'Cơ hội bằng vàng ✨',
        trap: 'Thường đi với <span class="kw-trap">miss a / seize a</span>.',
        tip: 'Học tiếng Anh lớp 9 nhẹ nhàng là cơ hội vàng cho lớp 10!',
        example: 'Grade 9 is a <span class="kw-idiom">golden opportunity</span> to build daily habits.',
        exampleVi: 'Lớp 9 là cơ hội vàng để xây dựng thói quen tự học mỗi ngày.',
        quiz: { q: 'Don’t miss this ___ opportunity to practice speaking!', options: ['golden', 'silver', 'white'], answer: 0, explain: '<span class="kw-idiom">golden opportunity</span>.' }
      }
    ]
  }
});
