/* ===========================
   劇情數據 — story.js
   =========================== */

const STORY = {

    // ========== 序章：穿越 ==========
    prologue_1: {
        speaker: '旁白',
        speakerClass: 'narrator',
        showCompanion: false,
        text: '西元 2026 年，情人節。\n台大醫學院某間研究室裡，一位法醫學研究生正在與她的論文搏鬥…',
        next: 'prologue_2'
    },
    prologue_2: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '（揉眼睛）這個段落改了第 87 次了…\n再這樣下去我畢業前會先變成自己的研究對象…',
        next: 'prologue_3'
    },
    prologue_3: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '突然，電腦螢幕開始劇烈閃爍——\n一道神秘的光芒從螢幕中射出！',
        next: 'prologue_4',
        screenShake: true
    },
    prologue_4: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '什麼！？我的論文！！\n（被吸入螢幕）\n啊啊啊啊啊啊——',
        next: 'prologue_5'
    },
    prologue_5: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '當小茜再次睜開眼睛，發現自己身處一片虛空之中。\n一個毛茸茸的白色身影正飄在她面前…',
        next: 'prologue_6'
    },
    prologue_6: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '小主，您醒啦～\n本怪等您好久了呢！',
        next: 'prologue_7'
    },
    prologue_7: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '你…你是…雪怪？！\n等等，你怎麼會說話？而且為什麼叫我小主？',
        next: 'prologue_8'
    },
    prologue_8: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '回小主的話，奴怪奉旨前來引路～\n您被困在了「回憶裂縫」之中。\n想要回到現實世界，需要穿越三段記憶，\n收集三塊「愛心碎片」才行！',
        next: 'prologue_9'
    },
    prologue_9: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '愛心碎片…？這什麼少女漫畫的設定…',
        choices: [
            { text: '🌋 「好吧，那就出發吧！反正論文也存檔了…大概。」', next: 'prologue_10a' },
            { text: '📝 「不行！我要回去寫論文！deadline 要到了！」', next: 'prologue_10b' }
        ]
    },
    prologue_10a: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '小主果然爽快！那我們出發吧～\n第一站，是一個充滿火與海的記憶！',
        next: 'ch1_intro'
    },
    prologue_10b: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '小主…這裡沒有 Word 也沒有 WiFi…\n而且這裡的時間是靜止的，不用擔心 deadline 啦！\n（小聲）其實也沒得選…',
        next: 'prologue_10b2'
    },
    prologue_10b2: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '……行吧。走。',
        next: 'ch1_intro'
    },

    // ========== 第一章：火山與海 ==========
    ch1_intro: {
        chapter: { number: '第一章', title: '🌋 火山與海' },
        speaker: '旁白',
        speakerClass: 'narrator',
        mood: 'volcano',
        text: '場景轉換——\n炎熱的空氣撲面而來，腳下是火山岩，\n遠方的天空還是黑的…是凌晨。\n\n小茜發現自己站在一座火山的山腳下。',
        next: 'ch1_1'
    },
    ch1_1: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '小主，這裡是…伊真火山！\n記得嗎？凌晨兩點爬火山看藍色火焰，\n那個跟土撥鼠一起的瘋狂之旅！',
        next: 'ch1_2'
    },
    ch1_2: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '峇厘島…！我記得！\n那時候半夜被挖起來爬山，\n腿差點不是自己的…',
        next: 'ch1_3'
    },
    ch1_3: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '前方出現一個岔路。\n一條看起來平坦但繞遠路，\n另一條很陡但能看到遠處的藍色光芒。',
        choices: [
            { text: '🔵 「走陡的！我要看藍色火焰！都來了還怕什麼！」', next: 'ch1_4a' },
            { text: '🚶 「走平坦的吧，安全第一。」', next: 'ch1_4b' }
        ]
    },
    ch1_4a: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '不愧是小主！跟當初一樣勇敢！\n（雖然本怪的腿已經在發抖了）\n\n前方的藍色火焰越來越近了…好美啊！',
        next: 'ch1_5'
    },
    ch1_4b: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '小主，安全是很重要…\n但是！當初你可不是這麼選的喔～\n土撥鼠說過：「都飛來印尼了，不看藍色火焰對得起機票嗎？」\n\n（直男式浪漫 #1：用機票價格衡量浪漫 ✓）',
        next: 'ch1_5'
    },
    ch1_5: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '攀爬之後，你們終於看到了壯觀的藍色火焰。\n硫磺的氣味雖然嗆鼻，但那片藍光美得不真實。\n\n突然，雪怪發現了什麼——',
        next: 'ch1_6'
    },
    ch1_6: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '小主！前面有個潛水面鏡卡在岩石裡！\n上面寫著一道謎題，解開就能得到愛心碎片！',
        next: 'ch1_quiz'
    },
    ch1_quiz: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '🤿 潛水員謎題：\n\n在水下，當你想告訴潛伴「我沒事 / OK」，\n應該比什麼手勢？',
        choices: [
            { text: '👍 比讚', next: 'ch1_quiz_wrong1' },
            { text: '👌 OK 手勢（拇指和食指成圈）', next: 'ch1_quiz_right' },
            { text: '✌️ 比 YA', next: 'ch1_quiz_wrong2' }
        ]
    },
    ch1_quiz_wrong1: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '小主，比讚在水下是「上升」的意思啦！\n亂比的話教練會以為你要浮上去喔～\n再想想？',
        next: 'ch1_quiz'
    },
    ch1_quiz_wrong2: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '比 YA…是在水下自拍嗎小主？😂\n雖然你們確實有在水下自拍啦～\n再試一次吧！',
        next: 'ch1_quiz'
    },
    ch1_quiz_right: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '答對了！👌 就是這個手勢！\n小主果然沒有忘記潛水的知識～\n\n那次在峇厘島潛水，土撥鼠緊張兮兮的，\n一直用 OK 手勢確認你有沒有事…',
        next: 'ch1_7'
    },
    ch1_7: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '（小聲碎念）雖然他嘴上說的是「確認安全」，\n但其實就是在找藉口牽你的手吧…\n\n直男式浪漫 #2：用安全檢查當藉口靠近你 ✓',
        next: 'ch1_heart',
        collectHeart: 1
    },
    ch1_heart: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '✨ 第一塊愛心碎片在火光中浮現！\n\n它承載著你們一起冒險的勇氣——\n凌晨的火山、深海的潛水、\n峇厘島灑滿陽光的每一天。\n\n💗 愛心碎片 1/3 已收集！',
        next: 'ch2_intro',
        heartAnimation: true
    },

    // ========== 第二章：雪與日常 ==========
    ch2_intro: {
        chapter: { number: '第二章', title: '🏔️ 雪與日常' },
        speaker: '旁白',
        speakerClass: 'narrator',
        mood: 'snow',
        text: '場景再次轉換——\n溫度驟降，漫天飄雪。\n眼前是一片銀白色的世界。\n\n「歡迎來到輕井澤！」車站的招牌閃爍著。',
        next: 'ch2_1',
        startSnow: true
    },
    ch2_1: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '哇～這裡好舒服！\n（在雪地裡打滾）\n終於來到適合本怪的場景了！\n\n一月的輕井澤＆東京之旅，記得嗎？',
        next: 'ch2_2'
    },
    ch2_2: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '怎麼可能不記得！\n一月才剛去過呢…\n那時候冷到不行，但超開心的。',
        next: 'ch2_3'
    },
    ch2_3: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '前方出現一個滑雪場的入口。\n看起來有不同難度的雪道可以選擇。',
        choices: [
            { text: '⛷️ 「直接上黑線！人生就是要挑戰極限！」', next: 'ch2_4a' },
            { text: '🎿 「先從綠線開始吧，循序漸進。」', next: 'ch2_4b' },
            { text: '☕ 「我選擇在小屋裡喝熱可可看別人摔。」', next: 'ch2_4c' }
        ]
    },
    ch2_4a: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '小主好勇！\n不過本怪提醒您，土撥鼠上次在雪場的名言是：\n「我不是摔倒，我是在用身體探索雪的觸感。」\n\n直男式浪漫 #3：把丟臉的事說得很文藝 ✓',
        next: 'ch2_5'
    },
    ch2_4b: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '穩健的選擇！\n不過根據本怪的觀察，\n不管選哪條雪道，土撥鼠最後都會摔成一個雪球…',
        next: 'ch2_5'
    },
    ch2_4c: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '熱可可配別人摔跤表演，\n這才是最頂級的享受！\n本怪完全贊同小主的品味！☕',
        next: 'ch2_5'
    },
    ch2_5: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '場景漸漸從輕井澤的雪景，\n融化成一個溫暖的空間——\n\n這是…新竹的家。熟悉的沙發。\n電視上正在播放什麼…',
        next: 'ch2_6',
        stopSnow: true
    },
    ch2_6: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '欸小主，你跟土撥鼠是不是最近很常窩在這張沙發上？\n看的是…《絕命毒師》跟《乖乖女是大明星》？',
        next: 'ch2_6b'
    },
    ch2_6b: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '是《律師》啦！不是《乖乖女是大明星》！\n雪怪你是不是搞混了？',
        next: 'ch2_7'
    },
    ch2_7: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '好啦好啦，本怪知識有限嘛～\n那考考小主——\n關於《絕命毒師》的小問題！',
        next: 'ch2_quiz'
    },
    ch2_quiz: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '🧪 沙發知識問答：\n\nWalter White 原本的職業是什麼？',
        choices: [
            { text: '👨‍🔬 高中化學老師', next: 'ch2_quiz_right' },
            { text: '👨‍⚕️ 法醫（跟小茜一樣）', next: 'ch2_quiz_wrong1' },
            { text: '👨‍🍳 廚師', next: 'ch2_quiz_wrong2' }
        ]
    },
    ch2_quiz_wrong1: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '法醫…小主你是不是把自己代入了？😂\n如果 Walter White 是法醫的話，\n那他大概會研發「完美的不在場證明」而不是冰毒吧…\n再想想！',
        next: 'ch2_quiz'
    },
    ch2_quiz_wrong2: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '廚師？那是《乖乖女是大明星》…不對，\n那是什麼來著…\n總之不是廚師啦！再想想！',
        next: 'ch2_quiz'
    },
    ch2_quiz_right: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '答對了！高中化學老師，然後開始了他的 Breaking Bad 之路～\n\n說起來，小主你是法醫學生，\n如果要 breaking bad 的話大概會變成什麼啊？',
        next: 'ch2_8'
    },
    ch2_8: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '…我大概會寫一本《如何讓死因看起來很自然》暢銷書吧。\n\n開玩笑的啦。👀',
        next: 'ch2_9'
    },
    ch2_9: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '（抖）本怪決定以後對小主更好一點。\n\n話說，土撥鼠每次跟你看劇的時候，\n是不是都會在關鍵劇情的時候問：\n「等等，這個人是誰？他之前出現過嗎？」',
        next: 'ch2_10'
    },
    ch2_10: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '哈哈哈哈你怎麼知道！\n他每次都在最重要的時候問這種問題…\n然後我就要幫他 thread 整個前情提要。\n\n等等…thread？',
        next: 'ch2_11'
    },
    ch2_11: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '對！Thread！就是那個 thread！\n你們的聊天紀錄大概也是一個超長的 thread 吧～\n從早安到晚安，從論文進度到今天吃什麼…\n\n直男式浪漫 #4：\n每天傳「吃了嗎」就是最極致的告白 ✓',
        next: 'ch2_heart',
        collectHeart: 2
    },
    ch2_heart: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '✨ 第二塊愛心碎片在沙發墊下浮現！\n\n它承載著你們平凡卻珍貴的日常——\n窩在沙發上追劇的夜晚、\n新竹到台北的高鐵來回、\n以及每一天看似普通的陪伴。\n\n💗 愛心碎片 2/3 已收集！',
        next: 'ch3_intro',
        heartAnimation: true
    },

    // ========== 第三章：後宮風雲 ==========
    ch3_intro: {
        chapter: { number: '第三章', title: '📜 後宮風雲' },
        speaker: '旁白',
        speakerClass: 'narrator',
        mood: 'palace',
        text: '場景再次劇變——\n紅牆黃瓦，宮燈搖曳。\n空氣中瀰漫著檀香。\n\n這裡是…紫禁城？！',
        next: 'ch3_1'
    },
    ch3_1: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '（穿上小太監服裝）\n嬛嬛…不是，小主！歡迎來到後宮！\n在這裡，您是新晉的茜貴人～\n\n太醫院那邊說您精通…驗屍之術？\n在宮裡可是大有用處呢！',
        next: 'ch3_2'
    },
    ch3_2: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '茜貴人…？驗屍之術…？\n所以我在這個世界裡是後宮太醫嗎？\n\n等等，那我的論文呢——',
        next: 'ch3_3'
    },
    ch3_3: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '這裡沒有論文，只有抄經書！\n而且皇上（某位直男土撥鼠）剛下了一道旨：\n「茜貴人今日需抄寫《法醫學概論》三百遍。」',
        next: 'ch3_4'
    },
    ch3_4: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '……這跟寫論文有什麼差別？！\n臣妾做不到啊！！',
        next: 'ch3_5'
    },
    ch3_5: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '就在這時，華妃（其實是論文 deadline 的化身）\n帶著一群宮女氣勢洶洶地走了過來——\n\n「茜貴人，聽說你的經書…還沒抄完？」',
        choices: [
            { text: '📜 「回華妃娘娘，臣妾正在趕工…差不多完成第一章了。」', next: 'ch3_6a' },
            { text: '😤 「賤人就是矯情！我的進度不用你管！」', next: 'ch3_6b' },
            { text: '🧠 「稟報娘娘，臣妾發現經書中的屍檢報告有誤，需要重新校對。」', next: 'ch3_6c' }
        ]
    },
    ch3_6a: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '（小聲）小主，「差不多完成第一章」\n這句話你在現實中好像也說過？\n\n那是三個月前的事了…\n論文第一章到現在…改了幾版了來著？',
        next: 'ch3_7'
    },
    ch3_6b: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '哈哈哈哈小主威武！！\n華妃（deadline）被你嚇到了！\n\n不過她放話了：\n「本宮三天後再來，你最好寫完。」\n\n…這不就是指導教授的語氣嗎？',
        next: 'ch3_7'
    },
    ch3_6c: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '高招！用專業知識反將一軍！\n華妃聽到「屍檢報告」三個字就臉綠了～\n\n果然，法醫就是後宮最強職業。\n誰敢惹你，你就驗誰。👀',
        next: 'ch3_7'
    },
    ch3_7: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '華妃退去後，皇上（土撥鼠）派人送來了一道聖旨…',
        next: 'ch3_8'
    },
    ch3_8: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '（展開聖旨）\n\n「奉天承運，皇帝詔曰：\n　茜貴人辛苦了！\n　朕特賜御膳房外賣一份，\n　附贈珍珠奶茶一杯。欽此。」\n\n…這真的是聖旨嗎？',
        next: 'ch3_9'
    },
    ch3_9: {
        speaker: '小茜',
        speakerClass: 'protagonist',
        text: '哈哈哈哈哈！\n這很明顯是土撥鼠會做的事！\n不會安慰人就送吃的…\n\n不過確實有被安慰到就是了。☺️',
        next: 'ch3_10'
    },
    ch3_10: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '📜 後宮終極考驗！\n\n以下哪句是甄嬛傳的經典台詞？',
        choices: [
            { text: '「這甄嬛，不過是個破落戶的女兒罷了。」', next: 'ch3_quiz_wrong1' },
            { text: '「願得一心人，白首不相離。」', next: 'ch3_quiz_right' },
            { text: '「我要這天，再遮不住我眼！」', next: 'ch3_quiz_wrong2' }
        ]
    },
    ch3_quiz_wrong1: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '這個嘛…好像是？但不是最經典的那句！\n小主身為甄嬛傳資深粉絲，\n應該知道最浪漫的是哪句吧？再想想～',
        next: 'ch3_10'
    },
    ch3_quiz_wrong2: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '這是悟空嗎…？😂\n小主你串戲了！\n再想想甄嬛最經典的浪漫台詞是什麼？',
        next: 'ch3_10'
    },
    ch3_quiz_right: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '沒錯！「願得一心人，白首不相離。」\n\n雖然甄嬛最後沒等到這個結局…\n但本怪覺得，小主你一定會的。',
        next: 'ch3_heart',
        collectHeart: 3
    },
    ch3_heart: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '✨ 第三塊愛心碎片在聖旨中浮現！\n\n它承載著你們之間的默契——\n那些會心一笑的瞬間、\n用外賣代替甜言蜜語的笨拙溫柔、\n還有「願得一心人」的簡單心願。\n\n💗 愛心碎片 3/3 已收集！',
        next: 'ending_1',
        heartAnimation: true
    },

    // ========== 終章：一直走下去 ==========
    ending_1: {
        speaker: '雪怪',
        speakerClass: 'companion-speak',
        showCompanion: true,
        text: '小主！三塊愛心碎片都收集到了！\n它們在發光…在合體！',
        next: 'ending_2'
    },
    ending_2: {
        speaker: '旁白',
        speakerClass: 'narrator',
        text: '三塊碎片緩緩升起，\n旋轉、靠近、融合——\n化成一顆完整的、溫暖的心。\n\n光芒漸漸散去，\n小茜發現自己回到了熟悉的研究室。\n\n電腦螢幕上，多了一則訊息…',
        next: 'ending_3'
    },
    ending_3: {
        speaker: '土撥鼠',
        speakerClass: 'narrator',
        text: '來自土撥鼠的訊息 💌',
        next: 'ending_final',
        triggerEnding: true
    },

    // 結局訊息（特殊處理）
    ending_final: {
        type: 'ending',
        lines: [
            '小茜，情人節快樂。',
            '',
            '從峇厘島的火山到輕井澤的雪地，',
            '從凌晨兩點的爬山到沙發上的追劇，',
            '每一段回憶都是我們一起走過的路。',
            '',
            '我知道你現在正在努力寫論文，',
            '明年就要畢業了。',
            '不管未來你在台南、新竹、台北，',
            '還是世界的任何角落——',
            '',
            '我們都會一直走下去。',
            '',
            '像是 thread 一樣，',
            '不管多長，我都會一直往下看。 🧵',
        ],
        signature: '—— 你的土撥鼠 🐹',
        finalChoice: {
            text: '💗 我們會一直走下去。',
            next: 'true_ending'
        }
    },

    true_ending: {
        type: 'true_ending'
    }
};
