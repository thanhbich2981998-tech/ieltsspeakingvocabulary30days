import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  LayoutDashboard, Map, BookOpen, MessageSquare, Clock, Brain,
  BookMarked, Languages, Mic, Volume2, Award, Settings, Play,
  Pause, RotateCcw, CheckCircle2, Circle, ChevronRight, ChevronLeft,
  Sparkles, Search, Filter, Star, Eye, EyeOff, Maximize2, Minimize2,
  Menu, X, AlertCircle, TrendingUp, HelpCircle, FileText, Zap,
  Target, ShieldAlert, Check, RefreshCw, Sliders, Headphones, Globe,
  Lightbulb, Trophy, Layers, Compass, BarChart3, Send, UserCheck
} from 'lucide-react';

// ============================================================================
// 1. DỮ LIỆU CỐT LÕI (CURRICULUM 30 DAYS, SAMPLE ANSWERS WITH VIETNAMESE TRANSLATION, VOCAB, GRAMMAR, MOCK TESTS)
// ============================================================================

const PHASES = [
  { id: 1, name: "PHASE 1: FOUNDATION", days: [1, 2, 3, 4, 5], color: "#2878E5", desc: "Nền tảng tiêu chí chấm điểm, cấu trúc thi & phản xạ cơ bản" },
  { id: 2, name: "PHASE 2: FLUENCY & PART 1", days: [6, 7, 8, 9, 10, 11, 12], color: "#FF923D", desc: "Phát triển độ trôi chảy, từ vựng tự nhiên & làm chủ Part 1" },
  { id: 3, name: "PHASE 3: PART 2 STORYTELLING", days: [13, 14, 15, 16, 17, 18], color: "#28B77A", desc: "Nghệ thuật kể chuyện 2 phút & chiến thuật ghi chú Cue Card" },
  { id: 4, name: "PHASE 4: PART 3 CRITICAL THINKING", days: [19, 20, 21, 22, 23, 24, 25], color: "#FFC94A", desc: "Tư duy phản biện, lập luận trừu tượng & thảo luận chuyên sâu" },
  { id: 5, name: "PHASE 5: EXAM MASTERY", days: [26, 27, 28, 29, 30], color: "#F05D62", desc: "Khắc phục điểm yếu, thi thử Full Mock Test & bứt phá Band 8.0" }
];

const SAMPLE_QUESTIONS_BANK = {
  part1: [
    {
      id: "p1-1",
      topic: "Technology & AI",
      difficulty: "Medium",
      question: "Do you use artificial intelligence tools in your daily life or work?",
      structure: "Direct Answer → Specific Examples → Personal Evaluation/Impact",
      answers: {
        band6: {
          en: "Yes, I use AI tools every day. For example, I use ChatGPT to help me write emails and translate English words. It is very fast and helpful for my job, so I think AI is very good for people nowadays.",
          vi: "Có, tôi sử dụng các công cụ AI mỗi ngày. Ví dụ, tôi dùng ChatGPT để giúp viết email và dịch từ vựng tiếng Anh. Nó rất nhanh và hữu ích cho công việc của tôi, vì vậy tôi nghĩ AI rất tốt cho mọi người ngày nay."
        },
        band7: {
          en: "Definitely, yes. AI has become an essential part of my daily routine. I regularly rely on AI-powered assistants to brainstorm ideas, summarize long articles, and refine my writing. It saves me a tremendous amount of time and boosts my productivity significantly.",
          vi: "Chắc chắn là có. AI đã trở thành một phần thiết yếu trong thói quen hàng ngày của tôi. Tôi thường xuyên dựa vào các trợ lý tích hợp AI để lên ý tưởng, tóm tắt các bài báo dài và trau chuốt câu chữ. Nó giúp tôi tiết kiệm rất nhiều thời gian và tăng năng suất đáng kể."
        },
        band8: {
          en: "Without a doubt. AI tools have seamlessly integrated into both my workflow and personal life. Beyond using language models to streamline mundane tasks like drafting emails or summarizing dense reports, I also rely on AI-driven algorithms for personalized learning. While I'm mindful not to become overly dependent on them, they undoubtedly act as a massive productivity multiplier.",
          vi: "Không còn nghi ngờ gì nữa. Các công cụ AI đã hòa nhập một cách liền mạch vào cả quy trình làm việc lẫn đời sống cá nhân của tôi. Ngoài việc dùng các mô hình ngôn ngữ để tinh gọn những tác vụ lặp lại như soạn email hay tóm tắt báo cáo dày đặc, tôi còn tận dụng thuật toán AI cho việc học tập cá nhân hóa. Dù luôn ý thức không để bản thân quá lệ thuộc vào chúng, rõ ràng chúng đóng vai trò như một công cụ nhân đôi năng suất."
        }
      },
      vocab: ["seamlessly integrate", "streamline mundane tasks", "productivity multiplier", "overly dependent"],
      analysis: "Band 8.0 nâng cấp từ 'very fast and helpful' thành 'streamline mundane tasks' và 'productivity multiplier', đồng thời đưa ra góc nhìn cân bằng ('While I'm mindful...').",
      followUp: "Do you think people are becoming too reliant on AI?"
    },
    {
      id: "p1-2",
      topic: "Hometown & Living",
      difficulty: "Easy",
      question: "What do you like most about your hometown?",
      structure: "Direct Point → Sensory/Cultural Details → Emotional Connection",
      answers: {
        band6: {
          en: "I like the food in my hometown most. There are many delicious street foods like pho and banh mi, and they are very cheap. Also, the people there are very friendly and always help visitors.",
          vi: "Tôi thích đồ ăn ở quê hương mình nhất. Có rất nhiều món ăn đường phố ngon như phở và bánh mì, và chúng rất rẻ. Ngoài ra, người dân ở đó rất thân thiện và luôn giúp đỡ du khách."
        },
        band7: {
          en: "What I love most about my hometown is definitely its vibrant culinary scene and warm hospitality. You can find incredible street food on almost every corner at very affordable prices. On top of that, the locals are genuinely welcoming, which creates a very comforting atmosphere.",
          vi: "Điều tôi yêu thích nhất ở quê hương chắc chắn là nền ẩm thực sôi động và sự hiếu khách nồng hậu. Bạn có thể tìm thấy những món ăn đường phố tuyệt vời ở hầu hết mọi góc phố với mức giá rất phải chăng. Hơn thế nữa, người dân địa phương thực sự mến khách, điều này tạo nên một bầu không khí vô cùng ấm áp."
        },
        band8: {
          en: "If I had to narrow it down to one thing, it would be the dynamic blend of rich culinary heritage and genuine community spirit. The streets are constantly buzzing with life, offering authentic local delicacies that you simply can't replicate elsewhere. Even though the city is modernizing rapidly, it has managed to retain that close-knit, hospitable charm that makes me feel right at home.",
          vi: "Nếu phải thu hẹp lại một điều duy nhất, đó sẽ là sự giao thoa sống động giữa di sản ẩm thực phong phú và tinh thần cộng đồng chân thành. Đường phố lúc nào cũng nhộn nhịp sức sống, mang đến những đặc sản địa phương chuẩn vị mà bạn khó lòng tìm thấy ở nơi khác. Dù thành phố đang hiện đại hóa nhanh chóng, nơi đây vẫn giữ được nét duyên dáng gắn kết và hiếu khách khiến tôi luôn cảm thấy thực sự thuộc về."
        }
      },
      vocab: ["culinary heritage", "buzzing with life", "authentic delicacies", "close-knit charm"],
      analysis: "Sử dụng câu điều kiện giả định 'If I had to narrow it down...' mở đầu tự nhiên như người bản xứ, kết hợp tính từ giàu hình ảnh.",
      followUp: "Has your hometown changed much since you were a child?"
    },
    {
      id: "p1-3",
      topic: "Work & Study",
      difficulty: "Medium",
      question: "Do you prefer working independently or as part of a team?",
      structure: "Nuanced Preference → Reason for Preference → Acknowledgment of the Alternative",
      answers: {
        band6: {
          en: "I prefer working in a team because we can share ideas and help each other when there is a problem. Working alone is sometimes boring and stressful if the work is too difficult.",
          vi: "Tôi thích làm việc nhóm hơn vì chúng tôi có thể chia sẻ ý tưởng và giúp đỡ lẫn nhau khi có vấn đề. Làm việc một mình đôi khi khá chán và căng thẳng nếu công việc quá khó."
        },
        band7: {
          en: "I generally lean towards working in a team, especially for complex projects. Collaborating with others allows us to bounce ideas off each other and combine different strengths. That said, I still appreciate having some quiet time to focus on my individual tasks.",
          vi: "Tôi thường nghiêng về làm việc nhóm hơn, đặc biệt là với các dự án phức tạp. Việc hợp tác với người khác cho phép chúng tôi trao đổi ý tưởng qua lại và kết hợp các thế mạnh khác nhau. Nói vậy nhưng tôi vẫn trân trọng việc có khoảng thời gian yên tĩnh để tập trung vào nhiệm vụ cá nhân."
        },
        band8: {
          en: "It really depends on the nature of the task, though I generally thrive in a collaborative environment. Brainstorming with colleagues often sparks innovative perspectives that I might overlook on my own. However, when it comes to deep analytical work or execution, I value the autonomy of working solo without interruptions.",
          vi: "Điều đó thực sự phụ thuộc vào tính chất công việc, mặc dù nhìn chung tôi phát triển tốt nhất trong môi trường hợp tác. Việc cùng đồng nghiệp lên ý tưởng thường khơi gợi những góc nhìn sáng tạo mà tự mình tôi có thể bỏ sót. Tuy nhiên, khi bước vào giai đoạn phân tích sâu hoặc thực thi, tôi lại đề cao sự tự chủ khi làm việc độc lập mà không bị gián đoạn."
        }
      },
      vocab: ["thrive in", "sparks innovative perspectives", "autonomy", "working solo"],
      analysis: "Cấu trúc 'It really depends on..., though...' thể hiện tư duy linh hoạt và tránh câu trả lời một chiều.",
      followUp: "What qualities make someone a good team player?"
    },
    {
      id: "p1-4",
      topic: "Daily Routine & Lifestyle",
      difficulty: "Easy",
      question: "Are you a morning person or a night owl?",
      structure: "Direct Identity → Peak Productivity Time → Evening Habits",
      answers: {
        band6: {
          en: "I am definitely a night owl. I usually feel very tired in the morning, so I wake up late. At night, it is very quiet and I can study or work better until 1 or 2 AM.",
          vi: "Tôi chắc chắn là một cú đêm. Tôi thường cảm thấy rất mệt vào buổi sáng nên hay dậy muộn. Vào ban đêm, không gian rất yên tĩnh và tôi có thể học hoặc làm việc tốt hơn cho đến 1 hoặc 2 giờ sáng."
        },
        band7: {
          en: "I'd definitely classify myself as a night owl. My brain doesn't seem to function properly until late morning, whereas at night I get a sudden burst of energy. The peace and quiet after midnight make it much easier for me to concentrate.",
          vi: "Tôi chắc chắn xếp mình vào nhóm cú đêm. Não bộ của tôi dường như không hoạt động trơn tru cho đến tận cuối buổi sáng, trong khi vào ban đêm tôi lại có một nguồn năng lượng bùng nổ bất ngờ. Sự yên bình và tĩnh lặng sau nửa đêm giúp tôi tập trung dễ dàng hơn nhiều."
        },
        band8: {
          en: "Without a shred of doubt, I'm a quintessential night owl. Early mornings tend to leave me feeling groggy, no matter how much coffee I drink. Conversely, once the sun goes down and external distractions fade away, my cognitive focus hits its peak, making late evenings my prime time for creative problem-solving.",
          vi: "Không chút nghi ngờ gì, tôi là một 'cú đêm' chính hiệu. Buổi sáng sớm thường khiến tôi cảm thấy uể oải, bất kể tôi uống bao nhiêu cà phê. Ngược lại, một khi mặt trời lặn và những xao nhãng bên ngoài lắng xuống, khả năng tập trung nhận thức của tôi đạt đỉnh điểm, biến đêm muộn thành khung giờ vàng để giải quyết các vấn đề sáng tạo."
        }
      },
      vocab: ["quintessential night owl", "feeling groggy", "cognitive focus hits its peak", "prime time"],
      analysis: "Sử dụng từ vựng miêu tả trạng thái tinh thần chính xác ('groggy', 'cognitive focus') giúp bài nói tự nhiên và giàu biểu cảm.",
      followUp: "Would you like to change your daily routine in the future?"
    }
  ],
  part2: [
    {
      id: "p2-1",
      topic: "Technology & AI",
      title: "Describe a piece of technology (not a phone) that you find very useful",
      bullets: [
        "What it is",
        "When and where you got it",
        "How you use it in your daily life",
        "And explain why you find it so useful"
      ],
      ideaMap: {
        intro: "Noise-cancelling wireless headphones (Sony WH-1000XM5)",
        background: "Bought last year before starting an intensive remote work & IELTS study schedule",
        mainStory: "Used daily in noisy coffee shops and during long commutes to create an instant quiet zone",
        reflection: "Not just an audio gadget, but a mental sanctuary that protects focus and reduces sensory overload"
      },
      answers: {
        band6: {
          en: "I want to talk about my wireless headphones, which I bought about a year ago from an electronics store in my city. They are black, very light, and have a noise-cancelling function. I use them almost every day when I study English or work on my laptop. Because my neighborhood is quite noisy with traffic and construction, these headphones help me block out all the sounds around me. I also use them to listen to English podcasts and music when I walk to the park. I think they are super useful because they help me focus better and feel more relaxed after a stressful day. Without them, I would find it very hard to concentrate on my studies.",
          vi: "Tôi muốn nói về chiếc tai nghe không dây của mình, thứ mà tôi đã mua khoảng một năm trước tại một cửa hàng điện tử trong thành phố. Nó có màu đen, rất nhẹ và có chức năng chống ồn. Tôi sử dụng nó hầu như mỗi ngày khi học tiếng Anh hoặc làm việc trên laptop. Vì khu phố của tôi khá ồn ào với tiếng xe cộ và xây dựng, chiếc tai nghe này giúp tôi chặn đứng mọi âm thanh xung quanh. Tôi cũng dùng nó để nghe podcast tiếng Anh và nhạc khi đi bộ ra công viên. Tôi nghĩ nó cực kỳ hữu ích vì giúp tôi tập trung tốt hơn và cảm thấy thư giãn hơn sau một ngày căng thẳng. Nếu không có nó, tôi sẽ thấy rất khó để tập trung vào việc học."
        },
        band7: {
          en: "A piece of technology that I genuinely can't live without is my pair of active noise-cancelling headphones. I picked them up around a year ago at a local tech store after realizing how distracted I was getting while working from home. At first, I hesitated because they were quite pricey, but looking back, it was worth every penny. I use them on a daily basis, primarily when I'm studying for my IELTS exam or doing deep work in bustling coffee shops. With just the press of a button, the background chatter and traffic noise practically vanish, allowing me to immerse myself completely in whatever I'm doing. Apart from studying, I also wear them during evening walks to listen to audiobooks and unwind. What makes them indispensable to me is how effectively they protect my concentration and reduce daily stress in a noisy urban environment.",
          vi: "Một món đồ công nghệ mà tôi thực sự không thể sống thiếu chính là chiếc tai nghe chống ồn chủ động của mình. Tôi đã mua nó khoảng một năm trước tại một cửa hàng công nghệ địa phương sau khi nhận ra mình bị xao nhãng thế nào khi làm việc tại nhà. Ban đầu, tôi cũng đắn đo vì giá của nó khá đắt, nhưng nhìn lại thì nó đáng giá từng xu. Tôi sử dụng nó hàng ngày, chủ yếu là khi ôn thi IELTS hoặc làm việc tập trung cao độ trong các quán cà phê đông đúc. Chỉ với một nút bấm, tiếng trò chuyện xung quanh và tiếng xe cộ gần như biến mất, cho phép tôi đắm chìm hoàn toàn vào việc mình đang làm. Ngoài việc học, tôi còn đeo nó khi đi dạo buổi tối để nghe sách nói và thư giãn. Điều khiến nó trở nên không thể thiếu đối với tôi là cách nó bảo vệ sự tập trung và giảm căng thẳng hàng ngày một cách hiệu quả trong một môi trường đô thị ồn ào."
        },
        band8: {
          en: "One piece of technology that has completely transformed my daily productivity is my pair of active noise-cancelling headphones. I actually invested in them about a year ago when I started working remotely and preparing for my IELTS exam. Living in a bustling metropolitan area, constant background noise—from honking traffic to nearby construction—used to severely disrupt my train of thought. Although they came with a rather hefty price tag, they have proven to be worth their weight in gold. I rely on them almost religiously every single day. Whenever I sit down at a crowded café to tackle demanding tasks, activating the noise cancellation feels like stepping into a soundproof sanctuary. Beyond creating an optimal environment for deep focus, I also use them to listen to educational podcasts during my daily commute, which turns otherwise wasted transit time into productive learning sessions. Ultimately, what makes this gadget so indispensable isn't just its sleek design or crystal-clear audio quality, but the fact that it gives me complete control over my acoustic environment, preserving both my concentration and my peace of mind.",
          vi: "Một thiết bị công nghệ đã thay đổi hoàn toàn năng suất hàng ngày của tôi chính là chiếc tai nghe chống ồn chủ động. Thực ra tôi đã đầu tư mua nó khoảng một năm trước khi bắt đầu làm việc từ xa và ôn luyện cho kỳ thi IELTS. Sống ở một khu đô thị sầm uất, tiếng ồn nền liên tục—từ tiếng còi xe cho đến công trình xây dựng gần nhà—từng làm gián đoạn nghiêm trọng mạch suy nghĩ của tôi. Mặc dù nó có mức giá khá đắt đỏ, nhưng nó đã chứng minh được giá trị quý như vàng của mình. Tôi sử dụng nó gần như đều đặn mỗi ngày. Bất cứ khi nào tôi ngồi xuống một quán cà phê đông đúc để giải quyết những công việc đòi hỏi sự tập trung cao, việc bật chế độ chống ồn mang lại cảm giác như bước vào một không gian tĩnh lặng cách âm hoàn toàn. Ngoài việc tạo ra môi trường tối ưu cho sự tập trung sâu, tôi còn dùng nó để nghe các podcast giáo dục trên đường đi làm hàng ngày, biến khoảng thời gian di chuyển vốn lãng phí thành những buổi học tập hiệu quả. Sau cùng, điều khiến thiết bị này trở nên không thể thiếu không chỉ nằm ở thiết kế tinh tế hay chất lượng âm thanh trong trẻo, mà ở chỗ nó cho phép tôi kiểm soát hoàn toàn môi trường âm thanh của mình, bảo vệ cả sự tập trung lẫn sự bình yên trong tâm trí."
        }
      },
      vocab: ["disrupt my train of thought", "hefty price tag", "worth their weight in gold", "soundproof sanctuary", "acoustic environment"],
      commonMistakes: "Tránh kể lan man về thông số kỹ thuật (pin bao nhiêu giờ, bluetooth mấy chấm). Hãy tập trung vào tác động thực tế đến cuộc sống và cảm xúc của bạn.",
      followUpQuestions: [
        "Do you think people spend too much money on electronic devices?",
        "How has technology changed the way people study compared to the past?"
      ]
    },
    {
      id: "p2-2",
      topic: "Education & Personal Growth",
      title: "Describe a skill you learned that took a lot of effort",
      bullets: [
        "What the skill was",
        "When and why you decided to learn it",
        "How you went about learning it",
        "And explain how you felt when you finally mastered it"
      ],
      ideaMap: {
        intro: "Public speaking and delivering structured presentations in English",
        background: "University sophomore year; suffered from severe stage fright",
        mainStory: "Joined a debate club, recorded practice speeches daily, and analyzed body language",
        reflection: "Transformed fear into confidence; realized communication is a learnable craft, not an innate talent"
      },
      answers: {
        band6: {
          en: "I would like to describe public speaking in English, which is a skill I worked very hard to learn two years ago. At that time, I was a university student and had to give many presentations in class. I used to be very shy and nervous whenever I stood in front of many people. To improve, I joined an English speaking club every weekend and practiced speaking in front of a mirror at home. It was difficult at first because I often forgot my words. However, after six months of regular practice, I became much more confident and gave a successful presentation in front of 100 students. I felt very proud of myself because I overcame my fear.",
          vi: "Tôi muốn miêu tả kỹ năng nói trước công chúng bằng tiếng Anh, một kỹ năng mà tôi đã nỗ lực rất nhiều để học hai năm trước. Vào thời điểm đó, tôi là sinh viên đại học và phải thực hiện nhiều bài thuyết trình trên lớp. Tôi từng rất nhút nhát và lo lắng mỗi khi đứng trước nhiều người. Để cải thiện, tôi đã tham gia một câu lạc bộ nói tiếng Anh vào mỗi cuối tuần và luyện nói trước gương ở nhà. Ban đầu rất khó khăn vì tôi thường xuyên quên từ. Tuy nhiên, sau sáu tháng luyện tập đều đặn, tôi đã tự tin hơn nhiều và có một bài thuyết trình thành công trước 100 sinh viên. Tôi cảm thấy rất tự hào về bản thân vì đã vượt qua nỗi sợ hãi của mình."
        },
        band7: {
          en: "A skill that required immense dedication on my part was mastering public speaking in English. I decided to tackle this about two years ago during my second year at university, mainly because I suffered from severe stage fright whenever I had to present in front of my classmates. To overcome this hurdle, I took a systematic approach. I joined a local Toastmasters club where I could practice in a supportive environment, and I also started recording myself speaking at home to spot awkward pauses and filler words. The initial stages were honestly frustrating, as my mind would often go blank under pressure. Nevertheless, by pushing through the discomfort week after week, I eventually delivered a ten-minute keynote speech without relying on notes. Feeling that sense of accomplishment when the audience applauded was truly unforgettable.",
          vi: "Một kỹ năng đòi hỏi sự cống hiến to lớn từ phía tôi chính là làm chủ nghệ thuật nói trước công chúng bằng tiếng Anh. Tôi quyết định chinh phục kỹ năng này khoảng hai năm trước vào năm thứ hai đại học, chủ yếu vì tôi mắc chứng sợ sân khấu nghiêm trọng mỗi khi phải thuyết trình trước các bạn cùng lớp. Để vượt qua rào cản này, tôi đã áp dụng một phương pháp có hệ thống. Tôi tham gia một câu lạc bộ Toastmasters địa phương nơi tôi có thể luyện tập trong môi trường giàu sự khích lệ, đồng thời bắt đầu tự ghi hình lại bài nói ở nhà để phát hiện những khoảng dừng gượng gạo và từ đệm. Giai đoạn đầu thực sự rất nản lòng vì đầu óc tôi thường xuyên trống rỗng dưới áp lực. Tuy nhiên, bằng cách kiên trì vượt qua sự khó chịu hết tuần này qua tuần khác, cuối cùng tôi đã thực hiện được một bài diễn thuyết dài mười phút mà không cần nhìn giấy. Cảm giác thành tựu khi khán giả vỗ tay thực sự là một kỷ niệm khó quên."
        },
        band8: {
          en: "One skill that demanded an extraordinary amount of perseverance from me was learning how to deliver persuasive presentations in English. I embarked on this journey roughly two years ago during my sophomore year, triggered by a rather humiliating experience where I froze completely during a class seminar. Determined not to let stage fright hold me back academically, I devised a rigorous training routine. I enrolled in a weekly public speaking workshop, shadowed seasoned speakers online to analyze their vocal pacing and body language, and forced myself to record a two-minute impromptu speech every single evening. There were certainly moments when I felt discouraged, especially when reviewing my early recordings and noticing how stiff I looked. Yet, through sheer consistency, those nerves gradually turned into poised energy. The defining moment came six months later when I pitched a project to a panel of professors and over a hundred peers without a single cue card. Walking off that stage, I felt an overwhelming sense of empowerment—not just because the speech went well, but because I proved to myself that charisma is a skill that can be engineered through deliberate practice.",
          vi: "Một kỹ năng đòi hỏi sự kiên trì phi thường từ tôi chính là học cách thực hiện những bài thuyết trình đầy tính thuyết phục bằng tiếng Anh. Tôi bắt đầu hành trình này khoảng hai năm trước vào năm thứ hai đại học, bắt nguồn từ một trải nghiệm khá bẽ bàng khi tôi hoàn toàn đứng hình trong một buổi hội thảo trên lớp. Quyết tâm không để chứng sợ sân khấu kìm hãm con đường học tập, tôi đã vạch ra một lịch trình rèn luyện nghiêm ngặt. Tôi đăng ký một lớp thực hành nói trước công chúng hàng tuần, học theo các diễn giả dày dạn kinh nghiệm trên mạng để phân tích nhịp độ giọng nói cũng như ngôn ngữ cơ thể của họ, và ép bản thân tự quay một bài nói ngẫu hứng dài hai phút mỗi tối. Chắc chắn đã có những lúc tôi cảm thấy nản chí, đặc biệt là khi xem lại những video đầu tiên và nhận ra mình trông cứng nhắc đến mức nào. Thế nhưng, nhờ sự kiên trì bền bỉ, nỗi lo âu ấy dần chuyển hóa thành nguồn năng lượng điềm tĩnh. Khoảnh khắc bước ngoặt đến sáu tháng sau đó khi tôi trình bày một dự án trước hội đồng giáo sư và hơn một trăm sinh viên mà không cần đến một mảnh giấy nhắc nào. Bước xuống khỏi sân khấu đó, tôi cảm nhận được một sự tự tin mạnh mẽ—không chỉ vì bài nói diễn ra suôn sẻ, mà bởi tôi đã tự chứng minh cho bản thân rằng sức hút khi giao tiếp là một kỹ năng hoàn toàn có thể rèn giũa thông qua sự luyện tập có chủ đích."
        }
      },
      vocab: ["extraordinary perseverance", "stage fright", "devised a rigorous training routine", "poised energy", "deliberate practice"],
      commonMistakes: "Dùng sai thì quá khứ khi kể chuyện hoặc thiếu các từ nối thể hiện tiến trình thời gian (In the initial stages, Gradually, The defining moment came...).",
      followUpQuestions: [
        "Why do some people find it harder to learn new skills as they get older?",
        "What skills do you think will be most important in the future?"
      ]
    }
  ],
  part3: [
    {
      id: "p3-1",
      topic: "Technology & AI",
      level: "Level 3: Evaluate",
      question: "How might artificial intelligence affect employment in the next decade?",
      formula: "Balanced Position → Short-term Displacement (Automatable jobs) → Long-term Creation (New roles & human-centric skills)",
      answers: {
        band6: {
          en: "I think AI will replace many jobs in the future, especially factory workers and office staff who do simple tasks. However, it will also create new jobs for people who know how to use technology. So workers need to learn new skills to keep their jobs.",
          vi: "Tôi nghĩ AI sẽ thay thế nhiều công việc trong tương lai, đặc biệt là công nhân nhà máy và nhân viên văn phòng làm các công việc đơn giản. Tuy nhiên, nó cũng sẽ tạo ra những công việc mới cho những người biết cách sử dụng công nghệ. Vì vậy, người lao động cần học các kỹ năng mới để giữ việc làm."
        },
        band7: {
          en: "In my view, AI is going to reshape the job market rather than completely eliminate human labor. Routine and repetitive roles, such as basic data entry or customer support, are definitely at high risk of automation. On the other hand, this shift will generate demand for new careers in AI ethics, data analysis, and creative problem-solving, where human empathy and judgment remain irreplaceable.",
          vi: "Theo quan điểm của tôi, AI sẽ định hình lại thị trường lao động thay vì xóa sổ hoàn toàn sức lao động của con người. Các vai trò mang tính lặp đi lặp lại theo quy trình, như nhập liệu cơ bản hay hỗ trợ khách hàng, chắc chắn có nguy cơ tự động hóa cao. Mặt khác, sự chuyển dịch này sẽ tạo ra nhu cầu cho các ngành nghề mới về đạo đức AI, phân tích dữ liệu và giải quyết vấn đề sáng tạo, nơi sự đồng cảm và phán đoán của con người vẫn là không thể thay thế."
        },
        band8: {
          en: "I believe we're looking at a profound structural transformation of the workforce rather than sheer mass unemployment. Inevitably, roles heavily reliant on predictable, repetitive cognitive or manual tasks—such as basic bookkeeping or routine diagnostics—will face significant displacement as algorithms become more sophisticated. Conversely, history suggests that technological revolutions ultimately augment human potential by creating entirely new industries. Consequently, the true competitive advantage will belong to professionals who can blend technological literacy with uniquely human traits like emotional intelligence, strategic thinking, and ethical oversight.",
          vi: "Tôi tin rằng chúng ta đang đứng trước một sự chuyển đổi cơ cấu sâu sắc của lực lượng lao động hơn là tình trạng thất nghiệp hàng loạt đơn thuần. Tất yếu, những vai trò phụ thuộc nhiều vào các tác vụ nhận thức hoặc thủ công có tính lặp lại và dễ đoán trước—như kế toán cơ bản hay chẩn đoán thông thường—sẽ đối mặt với sự thay thế đáng kể khi các thuật toán ngày càng tinh vi hơn. Ngược lại, lịch sử cho thấy các cuộc cách mạng công nghệ sau cùng đều mở rộng tiềm năng của con người bằng cách tạo ra những ngành công nghiệp hoàn toàn mới. Hệ quả là, lợi thế cạnh tranh thực sự sẽ thuộc về những người lao động biết kết hợp sự am hiểu công nghệ với những phẩm chất độc bản của con người như trí tuệ cảm xúc, tư duy chiến lược và khả năng giám sát đạo đức."
        }
      },
      vocab: ["structural transformation", "face significant displacement", "augment human potential", "technological literacy", "ethical oversight"],
      analysis: "Nâng cấp từ góc nhìn đơn giản (mất việc vs có việc) lên phân tích mang tính hệ thống và lịch sử ('history suggests that technological revolutions...')."
    },
    {
      id: "p3-2",
      topic: "Education & Future Skills",
      level: "Level 2: Compare",
      question: "What are the main differences between traditional classroom learning and online education?",
      formula: "Core Distinction → Social & Accountability aspect of Traditional → Flexibility & Accessibility of Online → Synthesis",
      answers: {
        band6: {
          en: "Traditional classes allow students to meet teachers and friends face to face, which makes it easier to ask questions and stay focused. Online education is more convenient because students can study at home and save travel time, but sometimes it is easy to get distracted.",
          vi: "Các lớp học truyền thống cho phép học sinh gặp gỡ giáo viên và bạn bè trực tiếp, điều này giúp việc đặt câu hỏi và duy trì sự tập trung dễ dàng hơn. Giáo dục trực tuyến tiện lợi hơn vì học sinh có thể học tại nhà và tiết kiệm thời gian đi lại, nhưng đôi khi rất dễ bị xao nhãng."
        },
        band7: {
          en: "The primary distinction lies in interactivity versus flexibility. Traditional brick-and-mortar classrooms foster spontaneous discussions, immediate feedback, and a strong sense of community that keeps learners accountable. In contrast, online education democratizes access to knowledge, enabling people to learn at their own pace from anywhere in the world, though it demands a much higher level of self-discipline.",
          vi: "Sự khác biệt cốt lõi nằm ở tính tương tác so với tính linh hoạt. Các lớp học truyền thống thúc đẩy những cuộc thảo luận tự nhiên, phản hồi tức thì và tinh thần cộng đồng mạnh mẽ giúp người học có trách nhiệm hơn. Ngược lại, giáo dục trực tuyến dân chủ hóa khả năng tiếp cận tri thức, cho phép mọi người học theo tốc độ riêng từ bất cứ đâu trên thế giới, mặc dù nó đòi hỏi mức độ tự giác cao hơn nhiều."
        },
        band8: {
          en: "At their core, the two modes represent a trade-off between immersive human connection and unprecedented accessibility. Physical classrooms excel at cultivating soft skills, peer-to-peer accountability, and organic mentorship—nuances that are notoriously difficult to replicate through a screen. Online platforms, however, dismantle geographical and financial barriers, offering asynchronous, self-paced learning tailored to individual schedules. Ultimately, I think a hybrid model captures the best of both worlds, combining digital efficiency with meaningful face-to-face engagement.",
          vi: "Về bản chất, hai hình thức này đại diện cho sự đánh đổi giữa kết nối con người sâu sắc và khả năng tiếp cận chưa từng có. Lớp học trực tiếp vượt trội trong việc nuôi dưỡng kỹ năng mềm, sự kỷ luật lẫn nhau giữa bạn học và sự dẫn dắt tự nhiên—những sắc thái vốn rất khó tái tạo qua màn hình. Tuy nhiên, các nền tảng trực tuyến lại xóa bỏ rào cản địa lý và tài chính, mang đến hình thức học tập linh hoạt theo tiến độ cá nhân. Sau cùng, tôi cho rằng mô hình kết hợp (hybrid) sẽ chắt lọc được tinh hoa của cả hai, dung hòa hiệu quả kỹ thuật số với sự tương tác trực tiếp đầy ý nghĩa."
        }
      },
      vocab: ["trade-off", "peer-to-peer accountability", "dismantle geographical barriers", "asynchronous learning", "hybrid model"],
      analysis: "Dùng cấu trúc so sánh đối chiếu sắc bén ('At their core, the two modes represent a trade-off between...')."
    },
    {
      id: "p3-3",
      topic: "Environment & Climate Change",
      level: "Level 4: Speculate / Policy",
      question: "Should individuals or governments take primary responsibility for protecting the environment?",
      formula: "Balanced Stance → Role of Government (Infrastructure & Regulation) → Role of Individuals (Consumer Demand & Habits) → Conclusion",
      answers: {
        band6: {
          en: "I think both governments and individuals are responsible. Governments should make strict laws to stop factories from polluting and build better public transport. At the same time, normal people should recycle plastic and save electricity every day.",
          vi: "Tôi nghĩ cả chính phủ và cá nhân đều có trách nhiệm. Chính phủ nên ban hành luật nghiêm khắc để ngăn nhà máy gây ô nhiễm và xây dựng giao thông công cộng tốt hơn. Đồng thời, người dân bình thường nên tái chế nhựa và tiết kiệm điện mỗi ngày."
        },
        band7: {
          en: "While individual efforts certainly matter, I believe governments must bear the primary responsibility because they hold legislative power. Only authorities can enforce carbon taxes, subsidize renewable energy, and regulate large corporations. That being said, individual lifestyle choices—like reducing single-use plastics—are still vital as they create bottom-up pressure for systemic change.",
          vi: "Mặc dù nỗ lực cá nhân chắc chắn có ý nghĩa, tôi tin rằng chính phủ phải chịu trách nhiệm chính vì họ nắm giữ quyền lực lập pháp. Chỉ có các cơ quan chức năng mới có thể áp đặt thuế carbon, trợ cấp năng lượng tái tạo và kiểm soát các tập đoàn lớn. Nói vậy nhưng lựa chọn lối sống cá nhân—như giảm thiểu nhựa dùng một lần—vẫn rất quan trọng vì chúng tạo ra áp lực từ dưới lên cho sự thay đổi mang tính hệ thống."
        },
        band8: {
          en: "While sustainable habits at the grassroots level are commendable, the lion's share of responsibility undeniably rests with governments. Environmental degradation is largely a systemic issue driven by industrial emissions and energy infrastructure, which individual consumers simply lack the leverage to overhaul on their own. Only state intervention can enforce stringent environmental regulations and incentivize green innovation at scale. Nevertheless, individual accountability shouldn't be dismissed; shifts in consumer behavior send powerful market signals that compel both corporations and policymakers to prioritize sustainability.",
          vi: "Mặc dù những thói quen bền vững ở cấp độ cá nhân rất đáng khen ngợi, phần lớn trách nhiệm không thể chối cãi vẫn thuộc về chính phủ. Suy thoái môi trường phần lớn là một vấn đề mang tính hệ thống bắt nguồn từ khí thải công nghiệp và hạ tầng năng lượng, những thứ mà người tiêu dùng cá nhân đơn giản là thiếu đòn bẩy để tự mình cải tổ. Chỉ có sự can thiệp của nhà nước mới có thể thực thi các quy định môi trường nghiêm ngặt và khuyến khích đổi mới xanh trên quy mô lớn. Tuy nhiên, trách nhiệm cá nhân không nên bị xem nhẹ; sự thay đổi trong hành vi tiêu dùng sẽ gửi đi những tín hiệu thị trường mạnh mẽ buộc cả doanh nghiệp lẫn các nhà hoạch định chính sách phải ưu tiên tính bền vững."
        }
      },
      vocab: ["the lion's share of responsibility", "grassroots level", "systemic issue", "stringent environmental regulations", "market signals"],
      analysis: "Sử dụng ngôn ngữ chính sách và kinh tế chính xác ('systemic issue', 'lack the leverage', 'market signals') giúp lập luận đạt chuẩn Band 8.0+."
    }
  ]
};

// Tạo đầy đủ 30 ngày học thực tế với nội dung chi tiết cho từng ngày
const generate30DaysCurriculum = () => {
  const customDays = [
    {
      day: 1,
      phase: 1,
      title: "IELTS Speaking Overview & 4 Assessment Criteria",
      objective: "Nắm vững cấu trúc 3 phần thi chính thức (11–14 phút), hiểu rõ 4 tiêu chí chấm điểm của giám khảo và thiết lập bài ghi âm Baseline đầu tiên.",
      theory: [
        { heading: "Cấu trúc bài thi chuẩn (11–14 phút)", content: "Part 1 (4–5 phút): Hỏi đáp trực tiếp về chủ đề quen thuộc. Part 2 (3–4 phút): 1 phút chuẩn bị + 2 phút độc thoại theo Cue Card. Part 3 (4–5 phút): Thảo luận trừu tượng mở rộng từ chủ đề Part 2." },
        { heading: "4 Tiêu chí chấm điểm (25% mỗi tiêu chí)", content: "1. Fluency & Coherence (Độ trôi chảy & Mạch lạc) | 2. Lexical Resource (Vốn từ vựng) | 3. Grammatical Range & Accuracy (Độ đa dạng & Chính xác ngữ pháp) | 4. Pronunciation (Phát âm & Ngữ điệu)." }
      ],
      vocabFocus: ["assessment criteria", "coherence", "spontaneous", "hesitation", "paraphrase"],
      grammarFocus: "Tenses for Self-Introduction (Present Simple vs. Present Perfect)",
      sampleQuestionId: "p1-1",
      partType: "part1",
      checklist: [
        "Đọc kỹ bảng phân tích 4 tiêu chí Band 6.0 vs 7.0 vs 8.0",
        "Nghe và phân tích câu trả lời mẫu Day 01",
        "Hoàn thành bài kiểm tra trắc nghiệm nền tảng cuối bài",
        "Thu âm 1 câu trả lời Part 1 làm mốc Baseline"
      ],
      quiz: [
        { q: "Tiêu chí nào chiếm tỷ trọng điểm lớn nhất trong IELTS Speaking?", options: ["Lexical Resource", "Fluency & Coherence", "Cả 4 tiêu chí đều bằng nhau (25%)", "Pronunciation"], ans: 2, exp: "Cả 4 tiêu chí chấm điểm đều chiếm tỷ trọng ngang nhau là 25% tổng điểm." },
        { q: "Thời gian chuẩn bị tối đa cho Part 2 Cue Card là bao lâu?", options: ["30 giây", "1 phút", "2 phút", "Không có thời gian chuẩn bị"], ans: 1, exp: "Thí sinh có đúng 1 phút để ghi chú từ khóa (keyword notes) trước khi nói 1–2 phút." }
      ]
    },
    {
      day: 2,
      phase: 1,
      title: "Fluency Fundamentals & Eliminating Hesitation",
      objective: "Loại bỏ thói quen ngập ngừng ('uhm', 'à'), làm chủ công thức mở rộng ý A-R-E (Answer - Reason - Example) và sử dụng từ nối tự nhiên.",
      theory: [
        { heading: "Phân biệt ngập ngừng từ vựng vs ngập ngừng ý tưởng", content: "Ở Band 8.0, ngập ngừng nhẹ để tìm ý tưởng (content-related hesitation) là hoàn toàn tự nhiên, nhưng ngập ngừng do tìm từ vựng cơ bản hoặc chia thì sẽ làm giảm điểm Fluency." },
        { heading: "Công thức mở rộng ý A-R-E", content: "Answer (Trả lời trực tiếp) → Reason (Giải thích lý do) → Example/Detail (Ví dụ cá nhân cụ thể). Tránh trả lời quá ngắn (1 câu) hoặc quá dài dòng lạc đề." }
      ],
      vocabFocus: ["off the top of my head", "to be completely honest", "as a matter of fact", "stream of thought", "articulate"],
      grammarFocus: "Subordinating Conjunctions for Reasons (since, given that, seeing as)",
      sampleQuestionId: "p1-2",
      partType: "part1",
      checklist: [
        "Thực hành nói liên tục 30 giây không dùng 'uhm/er'",
        "Luyện Shadowing bài mẫu Part 1 với tốc độ 1.0x",
        "Áp dụng công thức A-R-E cho 3 câu hỏi về quê hương",
        "Hoàn thành bài Quiz về Discourse Markers"
      ],
      quiz: [
        { q: "Cụm từ nào tự nhiên nhất để câu giờ khi gặp câu hỏi bất ngờ?", options: ["Let me think for a minute please", "That's an interesting question; off the top of my head...", "I don't know anything about this", "Wait a second"], ans: 1, exp: "'Off the top of my head...' là cụm tự nhiên của người bản xứ khi đưa ra suy nghĩ tức thì." }
      ]
    },
    {
      day: 3,
      phase: 1,
      title: "Lexical Resource: Collocations & Natural Idioms",
      objective: "Hiểu đúng bản chất từ vựng Band 8.0: ưu tiên sự chính xác (precision) và kết hợp từ tự nhiên (collocations) thay vì nhồi nhét từ hiếm gượng ép.",
      theory: [
        { heading: "Collocations quan trọng hơn từ đơn lẻ", content: "Thay vì dùng 'very busy' hay 'hectic' một cách máy móc, hãy dùng 'a packed schedule' hoặc 'juggling multiple commitments'." },
        { heading: "Quy tắc dùng Idioms chuẩn Band 8", content: "Chỉ dùng tối đa 1–2 idioms thực sự phù hợp ngữ cảnh trong cả bài thi. Tránh các idioms sáo rỗng như 'every coin has two sides' hoặc 'raining cats and dogs'." }
      ],
      vocabFocus: ["juggling commitments", "worth its weight in gold", "steep learning curve", "strike a balance", "second nature"],
      grammarFocus: "Adverb + Adjective Collocations (severely disrupt, deeply ingrained)",
      sampleQuestionId: "p1-3",
      partType: "part1",
      checklist: [
        "Học và lưu 5 collocations chủ đề Work/Study vào sổ tay",
        "So sánh sự khác biệt từ vựng giữa Band 6.0 và Band 8.0",
        "Tự thu âm lại câu trả lời sử dụng ít nhất 2 collocations mới",
        "Hoàn thành Quiz kiểm tra kết hợp từ"
      ],
      quiz: [
        { q: "Collocation nào đúng ngữ cảnh khi nói về một kỹ năng khó học lúc đầu?", options: ["High learning road", "Steep learning curve", "Deep study hill", "Hard learning line"], ans: 1, exp: "'Steep learning curve' là collocation chuẩn xác để chỉ quá trình học hỏi đầy thử thách ban đầu." }
      ]
    },
    {
      day: 4,
      phase: 1,
      title: "Grammar for Speaking: Complex Structures & Flexibility",
      objective: "Sử dụng linh hoạt mệnh đề quan hệ không xác định, câu điều kiện loại 2 và mệnh đề nhượng bộ (Although/While) một cách tự nhiên khi nói.",
      theory: [
        { heading: "Đa dạng cấu trúc câu không cần gồng mình", content: "Giám khảo đánh giá cao sự kết hợp mượt mà giữa câu đơn ngắn gọn (tạo điểm nhấn) và câu phức (giải thích nguyên nhân, điều kiện, tương phản)." },
        { heading: "Mệnh đề nhượng bộ (Concession)", content: "Sử dụng 'While I appreciate..., I still think...' hoặc 'Despite the fact that...' giúp câu trả lời Part 1 và Part 3 có chiều sâu lập luận ngay lập tức." }
      ],
      vocabFocus: ["conversely", "nevertheless", "provided that", "tendency", "circumstances"],
      grammarFocus: "Concession Clauses (While / Even though / Despite) & Second Conditionals",
      sampleQuestionId: "p1-4",
      partType: "part1",
      checklist: [
        "Nắm vững công thức câu nhượng bộ 'While + S + V, S + V'",
        "Luyện phát âm nối âm trong các cấu trúc câu phức",
        "Chuyển đổi 3 câu đơn thành câu phức có ý nghĩa tương phản",
        "Hoàn thành Quiz ngữ pháp"
      ],
      quiz: [
        { q: "Câu nào sử dụng đúng mệnh đề nhượng bộ tự nhiên trong Speaking?", options: ["Although it's pricey, but it's worth it.", "While it comes with a hefty price tag, it's worth every penny.", "Despite it is expensive, I bought it.", "However it is costly, I like it."], ans: 1, exp: "Không dùng 'but' sau 'although', và 'despite' phải đi với danh từ/V-ing. 'While + mệnh đề' là cấu trúc rất tự nhiên ở Band 8." }
      ]
    },
    {
      day: 5,
      phase: 1,
      title: "Pronunciation Foundation: Word Stress, Rhythm & Chunking",
      objective: "Làm chủ kỹ thuật chia cụm ý (Thought Groups / Chunking), trọng âm từ, trọng âm câu và ngữ điệu lên xuống tự nhiên.",
      theory: [
        { heading: "Thought Groups (Chia cụm từ theo hơi thở)", content: "Người bản xứ không nói từng từ rời rạc mà nói theo cụm ý: 'One piece of technology / that has transformed my daily routine / is my wireless headphones.'" },
        { heading: "Sentence Stress (Trọng âm câu)", content: "Nhấn mạnh vào Content Words (Danh từ, Động từ chính, Tính từ, Trạng từ) và lướt nhẹ qua Function Words (giới từ, mạo từ, trợ động từ)." }
      ],
      vocabFocus: ["intonation", "thought groups", "content words", "connected speech", "articulation"],
      grammarFocus: "Cleft Sentences for Emphasis (What I love most about... is...)",
      sampleQuestionId: "p1-2",
      partType: "part1",
      checklist: [
        "Thực hành Shadowing 3 bước với bài mẫu Day 05",
        "Đánh dấu các điểm ngắt nghỉ (/) trong đoạn văn mẫu",
        "Thu âm và tự kiểm tra độ rõ của âm cuối (final consonants)",
        "Hoàn thành bài kiểm tra tổng kết Phase 1"
      ],
      quiz: [
        { q: "Trong tiếng Anh nói tự nhiên, nhóm từ nào thường được nhấn trọng âm?", options: ["Giới từ và mạo từ (in, on, the, a)", "Từ mang nội dung chính (Danh từ, Động từ, Tính từ)", "Trợ động từ (do, have, will)", "Đại từ nhân xưng (I, you, we)"], ans: 1, exp: "Nhấn vào Content Words và lướt nhẹ Function Words tạo nên nhịp điệu (rhythm) tự nhiên của tiếng Anh." }
      ]
    }
  ];

  // Tạo tự động có cấu trúc học thuật chặt chẽ cho Ngày 6 đến Ngày 30
  const remainingTopics = [
    { day: 6, phase: 2, title: "Part 1: Natural Answer Development & Past vs Present", partType: "part1", qId: "p1-2", obj: "So sánh thói quen quá khứ và hiện tại bằng 'used to' và 'nowadays'." },
    { day: 7, phase: 2, title: "Part 1: Talking About Yourself, Personality & Strengths", partType: "part1", qId: "p1-3", obj: "Miêu tả tính cách và thói quen cá nhân tránh sáo rỗng." },
    { day: 8, phase: 2, title: "Part 1: Work, Study & Career Aspirations", partType: "part1", qId: "p1-3", obj: "Diễn đạt áp lực công việc, động lực học tập và mục tiêu nghề nghiệp." },
    { day: 9, phase: 2, title: "Part 1: Hometown, Accommodation & Neighborhood", partType: "part1", qId: "p1-2", obj: "Miêu tả không gian sống, sự đô thị hóa và cảm xúc gắn bó." },
    { day: 10, phase: 2, title: "Part 1: Daily Routines, Time Management & Sleep", partType: "part1", qId: "p1-4", obj: "Trình bày lịch trình hàng ngày và thói quen sinh hoạt tự nhiên." },
    { day: 11, phase: 2, title: "Part 1: Technology, Social Media & Entertainment", partType: "part1", qId: "p1-1", obj: "Thảo luận về thói quen sử dụng công nghệ và giải trí số." },
    { day: 12, phase: 2, title: "Phase 2 Checkpoint: Part 1 Intensive Simulation", partType: "part1", qId: "p1-1", obj: "Tổng ôn và thi thử phản xạ liên tục 12 câu hỏi Part 1." },
    { day: 13, phase: 3, title: "Part 2: Cue Card Structure & 1-Minute Note-Taking", partType: "part2", qId: "p2-1", obj: "Chiến thuật lập dàn ý từ khóa trong 60 giây bằng phương pháp IDEA." },
    { day: 14, phase: 3, title: "Part 2: Storytelling Techniques & Emotional Arc", partType: "part2", qId: "p2-2", obj: "Xây dựng cao trào câu chuyện, chi tiết giác quan và bài học rút ra." },
    { day: 15, phase: 3, title: "Part 2: Describing People & Inspiring Figures", partType: "part2", qId: "p2-2", obj: "Khắc họa ngoại hình, tính cách và tầm ảnh hưởng của một người." },
    { day: 16, phase: 3, title: "Part 2: Describing Places & Memorable Journeys", partType: "part2", qId: "p2-1", obj: "Miêu tả không gian, bầu không khí và trải nghiệm văn hóa." },
    { day: 17, phase: 3, title: "Part 2: Describing Objects, Gadgets & Achievements", partType: "part2", qId: "p2-1", obj: "Phân tích công năng, giá trị tinh thần của đồ vật và thành tựu." },
    { day: 18, phase: 3, title: "Phase 3 Checkpoint: Full 2-Minute Long Turn Practice", partType: "part2", qId: "p2-2", obj: "Luyện nói độc thoại trọn vẹn 2 phút với đồng hồ đếm ngược." },
    { day: 19, phase: 4, title: "Part 3: Analytical Thinking & PREP Framework", partType: "part3", qId: "p3-1", obj: "Chuyển đổi tư duy từ trải nghiệm cá nhân sang góc nhìn xã hội." },
    { day: 20, phase: 4, title: "Part 3: Cause, Consequence & Systemic Solutions", partType: "part3", qId: "p3-3", obj: "Phân tích nguyên nhân gốc rễ và đề xuất giải pháp tầm vĩ mô." },
    { day: 21, phase: 4, title: "Part 3: Advantages, Disadvantages & Balanced Views", partType: "part3", qId: "p3-2", obj: "Đánh giá đa chiều hai mặt của một vấn đề xã hội." },
    { day: 22, phase: 4, title: "Part 3: Comparing Past, Present & Future Trends", partType: "part3", qId: "p3-2", obj: "Sử dụng thì hoàn thành và ngôn ngữ dự đoán xu hướng." },
    { day: 23, phase: 4, title: "Part 3: Environment, Policies & Corporate Responsibility", partType: "part3", qId: "p3-3", obj: "Lập luận về vai trò của chính phủ, doanh nghiệp và cá nhân." },
    { day: 24, phase: 4, title: "Part 3: Hypothetical Questions & Future Speculation", partType: "part3", qId: "p3-1", obj: "Xử lý câu hỏi giả định về tương lai công nghệ và nhân loại." },
    { day: 25, phase: 4, title: "Phase 4 Checkpoint: Abstract Discussion Lab", partType: "part3", qId: "p3-3", obj: "Thảo luận chuyên sâu 10 câu hỏi Part 3 cấp độ cao." },
    { day: 26, phase: 5, title: "Weakness Diagnosis & Self-Correction Strategies", partType: "part1", qId: "p1-3", obj: "Nhận diện lỗi lặp từ, lỗi thì và kỹ thuật tự sửa lỗi mượt mà." },
    { day: 27, phase: 5, title: "Advanced Fluency, Hedging & Nuanced Opinions", partType: "part3", qId: "p3-1", obj: "Sử dụng ngôn ngữ rào đón (Hedging) chuẩn học thuật Band 8.0+." },
    { day: 28, phase: 5, title: "Full Mock Test Simulation #1 (14 Minutes)", partType: "part2", qId: "p2-1", obj: "Thi thử toàn diện 3 phần dưới áp lực thời gian thực tế." },
    { day: 29, phase: 5, title: "Full Mock Test Simulation #2 & Deep Review", partType: "part3", qId: "p3-2", obj: "Thi thử lần 2, đối chiếu điểm yếu và tinh chỉnh chiến thuật." },
    { day: 30, phase: 5, title: "Final Graduation Exam & Next 30-Day Mastery Plan", partType: "part3", qId: "p3-3", obj: "Đánh giá tổng kết 4 tiêu chí so với Baseline Day 01." }
  ];

  const generated = remainingTopics.map(item => ({
    day: item.day,
    phase: item.phase,
    title: item.title,
    objective: item.obj,
    theory: [
      { heading: "Trọng tâm chiến thuật ngày " + item.day, content: `${item.obj} Tập trung vào việc triển khai ý mạch lạc, tránh học thuộc lòng máy móc và giữ ngữ điệu tự nhiên như đang trò chuyện cùng giám khảo.` },
      { heading: "Nâng cấp từ Band 6.5 lên Band 8.0", content: "Sử dụng từ nối chuyển ý tinh tế, kết hợp ít nhất 2 collocations theo chủ đề và đảm bảo không mắc lỗi chia thì cơ bản khi kể chuyện hoặc lập luận." }
    ],
    vocabFocus: ["nuanced perspective", "systemic shift", "tangible impact", "counterbalance", "pivotal role"],
    grammarFocus: "Hedging Language (It seems plausible that..., To a certain extent...)",
    sampleQuestionId: item.qId,
    partType: item.partType,
    checklist: [
      `Đọc hiểu chiến thuật trọng tâm của Day ${item.day < 10 ? '0' + item.day : item.day}`,
      "Nghe bài mẫu Band 8.0 và thực hành Shadowing từng câu",
      "Kiểm tra bản dịch tiếng Việt để đối chiếu sắc thái diễn đạt",
      "Thu âm phần luyện tập cá nhân và hoàn thành Quiz"
    ],
    quiz: [
      { q: `Mục tiêu cốt lõi nhất trong ${item.title} là gì?`, options: ["Học thuộc lòng nguyên văn bài mẫu", "Phát triển ý mạch lạc, tự nhiên và đúng trọng tâm câu hỏi", "Nói thật nhanh để kéo dài thời gian", "Dùng càng nhiều từ hiếm càng tốt"], ans: 1, exp: "IELTS Speaking đánh giá khả năng giao tiếp tự nhiên, mạch lạc và chính xác chứ không chấm điểm học thuộc lòng." }
    ]
  }));

  return [...customDays, ...generated];
};

const CURRICULUM_30_DAYS = generate30DaysCurriculum();

const VOCABULARY_BANK = [
  { id: "v1", word: "seamlessly integrate", ipa: "/ˈsiːm.ləs.li ˈɪn.tɪ.ɡreɪt/", pos: "verb phrase", topic: "Technology & AI", vi: "hòa nhập / tích hợp một cách liền mạch", def: "To combine two or more things smoothly without any awkwardness or disruption.", example: "AI tools have seamlessly integrated into both my workflow and personal life.", collocations: ["seamlessly integrated into", "seamless transition"], mistake: "Tránh dùng 'integrate with' sai giới từ khi nói về hòa nhập vào một hệ thống ('integrate into')." },
  { id: "v2", word: "streamline", ipa: "/ˈstriːm.laɪn/", pos: "verb", topic: "Work & Career", vi: "tinh gọn, tối ưu hóa quy trình", def: "To make a system, organization, or process simpler and more efficient.", example: "We use automation software to streamline mundane administrative tasks.", collocations: ["streamline operations", "streamline the workflow"], mistake: "Không dùng cho người (ví dụ: không nói 'streamline myself')." },
  { id: "v3", word: "culinary heritage", ipa: "/ˈkʌl.ɪ.nər.i ˈher.ɪ.tɪdʒ/", pos: "noun phrase", topic: "Travel & Culture", vi: "di sản ẩm thực", def: "Traditional food practices, recipes, and dining culture passed down through generations.", example: "My hometown is famous for its rich culinary heritage and vibrant street food.", collocations: ["rich culinary heritage", "preserve culinary traditions"], mistake: "Phát âm đúng /ˈkʌl.ɪ.nər.i/ (không đọc là /kjuː-/)." },
  { id: "v4", word: "close-knit", ipa: "/ˌkləʊsˈnɪt/", pos: "adjective", topic: "Society & Family", vi: "gắn bó khăng khít", def: "Bound together by strong relationships and common interests.", example: "I grew up in a very close-knit community where everyone knew their neighbors.", collocations: ["close-knit family", "close-knit community"], mistake: "Luôn đi kèm danh từ chỉ tập thể/gia đình, không dùng cho đồ vật." },
  { id: "v5", word: "thrive in", ipa: "/θraɪv ɪn/", pos: "phrasal verb", topic: "Work & Career", vi: "phát triển mạnh mẽ trong (môi trường nào đó)", def: "To grow, develop, or be successful in a particular environment.", example: "I generally thrive in a collaborative environment where ideas are shared openly.", collocations: ["thrive under pressure", "thrive in a fast-paced environment"], mistake: "Phát âm âm đầu /θ/ rõ ràng để không nhầm với từ khác." },
  { id: "v6", word: "hefty price tag", ipa: "/ˈhef.ti praɪs tæɡ/", pos: "noun phrase", topic: "Technology & AI", vi: "mức giá đắt đỏ", def: "A very high cost.", example: "Although those headphones came with a hefty price tag, they were worth every penny.", collocations: ["come with a hefty price tag"], mistake: "Dùng tự nhiên hơn nhiều so với 'very expensive' lặp đi lặp lại." },
  { id: "v7", word: "deliberate practice", ipa: "/dɪˈlɪb.ər.ət ˈpræk.tɪs/", pos: "noun phrase", topic: "Education", vi: "sự luyện tập có chủ đích và phương pháp", def: "Purposeful and systematic practice aimed at improving specific aspects of performance.", example: "Speaking fluency isn't an innate gift; it's a skill engineered through deliberate practice.", collocations: ["engage in deliberate practice"], mistake: "Nhấn trọng âm vào âm tiết thứ 2: de-LIB-er-ate." },
  { id: "v8", word: "augment", ipa: "/ɔːɡˈment/", pos: "verb", topic: "Technology & AI", vi: "mở rộng, gia tăng, bổ trợ", def: "To increase the size, value, or effectiveness of something by adding to it.", example: "Artificial intelligence should augment human potential rather than replace it.", collocations: ["augment human capabilities", "augmented reality"], mistake: "Mang sắc thái trang trọng, rất phù hợp cho Part 3." },
  { id: "v9", word: "dismantle barriers", ipa: "/dɪsˈmæn.təl ˈbær.i.əz/", pos: "verb phrase", topic: "Education", vi: "xóa bỏ các rào cản", def: "To gradually get rid of obstacles that prevent progress or access.", example: "Online learning platforms help dismantle geographical and financial barriers.", collocations: ["dismantle trade barriers", "dismantle social barriers"], mistake: "Thường đi với các danh từ trừu tượng như 'barriers', 'obstacles'." },
  { id: "v10", word: "lion's share", ipa: "/ˌlaɪ.ənz ˈʃeər/", pos: "idiom / noun", topic: "Environment", vi: "phần lớn nhất", def: "The largest part or most of something.", example: "The lion's share of responsibility for climate action rests with governments.", collocations: ["take the lion's share of", "bear the lion's share"], mistake: "Luôn đi kèm mạo từ 'the': 'the lion's share'." },
  { id: "v11", word: "stringent", ipa: "/ˈstrɪn.dʒənt/", pos: "adjective", topic: "Environment", vi: "nghiêm ngặt, chặt chẽ (luật lệ/quy định)", def: "Very strict and demanding.", example: "Authorities must enforce stringent environmental regulations on heavy industries.", collocations: ["stringent laws", "stringent standards", "stringent regulations"], mistake: "Chỉ dùng cho quy định, luật lệ, tiêu chuẩn; không dùng để miêu tả tính cách người (dùng 'strict')." },
  { id: "v12", word: "sedentary lifestyle", ipa: "/ˈsed.ən.tər.i ˈlaɪf.staɪl/", pos: "noun phrase", topic: "Health", vi: "lối sống ít vận động, ngồi nhiều", def: "A way of life that involves little physical activity and much sitting.", example: "Remote work has inadvertently pushed many young professionals toward a sedentary lifestyle.", collocations: ["lead a sedentary lifestyle"], mistake: "Đi với động từ 'lead' hoặc 'adopt' (lead a sedentary lifestyle)." }
];

const GRAMMAR_LESSONS = [
  {
    id: "g1",
    title: "Concession Clauses (Mệnh đề nhượng bộ)",
    level: "Band 7.5 – 8.5",
    explanation: "Giúp bạn thừa nhận một khía cạnh đối lập trước khi đưa ra quan điểm chính, tạo chiều sâu tư duy phản biện cực kỳ tự nhiên trong Part 1 và Part 3.",
    formula: "While / Even though + S + V (mặt đối lập), S + V (luận điểm chính)",
    band6: "AI is very useful, but sometimes people depend on it too much.",
    band8: "While AI tools undoubtedly boost productivity, I'm mindful not to become overly dependent on them.",
    examples: [
      "While living in a big city can be hectic, the career opportunities make it worthwhile.",
      "Even though online courses offer great flexibility, they require immense self-discipline."
    ],
    commonError: "Dùng cả 'Although' và 'but' trong cùng một câu (Sai: Although it is expensive, but I like it)."
  },
  {
    id: "g2",
    title: "Cleft Sentences for Emphasis (Câu chẻ nhấn mạnh)",
    level: "Band 7.5 – 8.0",
    explanation: "Thay vì mở đầu câu trả lời bằng 'I like...', câu chẻ giúp nhấn mạnh trọng tâm thông tin và tạo nhịp điệu tự nhiên cho giọng nói.",
    formula: "What + S + V (love/appreciate/enjoy most) + is/was + Noun/Clause",
    band6: "I like the friendly people in my hometown most.",
    band8: "What I love most about my hometown is definitely its vibrant culinary scene and warm hospitality.",
    examples: [
      "What makes this gadget indispensable is how effectively it blocks out background noise.",
      "What surprised me most was how quickly I adapted to the new environment."
    ],
    commonError: "Quên chia động từ 'is/was' đúng thì của câu chuyện."
  },
  {
    id: "g3",
    title: "Second Conditionals for Hypotheticals (Câu điều kiện loại 2)",
    level: "Band 7.0 – 8.5",
    explanation: "Cực kỳ hữu ích cho Part 2 (nếu không có điều đó thì sao) và Part 3 (giả định chính sách hoặc xu hướng xã hội).",
    formula: "If + S + V-ed/were, S + would/could/might + V-inf",
    band6: "If governments don't make strict laws, pollution will get worse.",
    band8: "If governments were to impose stricter carbon taxes, corporations would be compelled to innovate.",
    examples: [
      "Without my noise-cancelling headphones, I would find it virtually impossible to focus in cafés.",
      "If I had to narrow it down to one factor, it would be genuine community spirit."
    ],
    commonError: "Chia 'will' ở vế kết quả của câu điều kiện giả định không có thật ở hiện tại."
  },
  {
    id: "g4",
    title: "Hedging Language (Ngôn ngữ rào đón học thuật)",
    level: "Band 8.0+",
    explanation: "Tránh tuyệt đối hóa mọi nhận định ('All people...', 'Always...') bằng cách dùng các cấu trúc giảm nhẹ mang tính khách quan cao.",
    formula: "It seems plausible that... / Tend to + V / By and large, S + V",
    band6: "Everyone thinks that traditional classrooms are better than online learning.",
    band8: "By and large, physical classrooms tend to be more effective at cultivating interpersonal skills.",
    examples: [
      "It seems plausible that automation will reshape rather than eliminate human labor.",
      "To a certain extent, individual choices do send powerful signals to the market."
    ],
    commonError: "Dùng quá nhiều cụm rào đón trong một câu khiến câu trả lời thiếu quyết đoán."
  }
];

const PRONUNCIATION_MODULES = [
  {
    id: "pr1",
    title: "Thought Groups & Natural Pausing (Chia cụm ý)",
    guide: "Ngắt nghỉ đúng chỗ giữa các cụm danh từ và mệnh đề giúp giám khảo dễ theo dõi ý tưởng và giúp bạn có thời gian lấy hơi mà không bị ngập ngừng.",
    ipa: "/wʌn piːs əv tekˈnɒl.ə.dʒi | ðæt həz trænsˈfɔːmd maɪ ˈdeɪ.li ˌruːˈtiːn | ɪz maɪ ˈhed.fəʊnz/",
    chunkedText: "One piece of technology / that has transformed my daily routine / is my noise-cancelling headphones.",
    stressWords: ["technology", "transformed", "daily", "routine", "noise-cancelling", "headphones"],
    tip: "Hạ nhẹ giọng ở cuối câu và giữ tông ngang ở các dấu gạch chéo (/) để báo hiệu câu chưa kết thúc."
  },
  {
    id: "pr2",
    title: "Connected Speech & Linking (Nối âm tự nhiên)",
    guide: "Khi một từ kết thúc bằng phụ âm và từ tiếp theo bắt đầu bằng nguyên âm, người bản xứ sẽ nối chúng lại thành một nhịp mượt mà.",
    ipa: "/aɪv ˈɔːl.weɪz biːn ˈfæs.ɪ.neɪ.tɪd baɪ ˌɑː.tɪˈfɪʃ.əl ɪnˈtel.ɪ.dʒəns/",
    chunkedText: "I've always_been / fascinated_by / artificial_intelligence.",
    stressWords: ["always", "fascinated", "artificial", "intelligence"],
    tip: "Nối âm 'artificial_intelligence' (/lɪn/) thay vì ngắt quãng giữa hai từ."
  },
  {
    id: "pr3",
    title: "Word Stress in Academic Vocabulary (Trọng âm từ dài)",
    guide: "Đặt sai trọng âm ở các từ đa âm tiết là lỗi phổ biến khiến người nghe khó nhận diện từ vựng.",
    ipa: "/ˌed.jʊˈkeɪ.ʃən.əl/ • /ˌʌn.ˈpres.ɪ.den.tɪd/ • /ɪn.ˈev.ɪ.tə.bli/",
    chunkedText: "eduCAtional • unPREcedented • inEvitably • techNOlogy • ecoNOmic",
    stressWords: ["eduCAtional", "unPREcedented", "inEvitably"],
    tip: "Các từ tận cùng bằng -tion, -ic thường nhấn trọng âm ngay trước âm tiết đó."
  }
];

const EXAM_STRATEGIES = [
  {
    id: "st1",
    situation: "Khi gặp câu hỏi Part 3 quá trừu tượng hoặc bí ý tưởng",
    solution: "Sử dụng kỹ thuật 'Zoom In / Zoom Out' (Xét ở góc độ Cá nhân vs Xã hội, hoặc Ngắn hạn vs Dài hạn) kết hợp câu mở đầu tự nhiên.",
    en: "That's quite a complex issue, and I haven't given it much thought before, but looking at it from an economic perspective, I would say...",
    vi: "Đó là một vấn đề khá phức tạp và trước đây tôi chưa nghĩ nhiều về nó, nhưng nhìn từ góc độ kinh tế, tôi cho rằng...",
    avoid: "Tránh im lặng quá 3 giây hoặc nói 'I don't know, I never think about this'."
  },
  {
    id: "st2",
    situation: "Khi không nghe rõ hoặc không hiểu từ khóa trong câu hỏi của giám khảo",
    solution: "Yêu cầu giám khảo nhắc lại hoặc diễn đạt lại một cách lịch sự, tự nhiên (không bị trừ điểm nếu dùng đúng cách).",
    en: "Sorry, I didn't quite catch the last part of your question. Could you please rephrase that for me?",
    vi: "Xin lỗi, tôi chưa nghe rõ phần cuối câu hỏi của bạn. Bạn có thể diễn đạt lại giúp tôi được không?",
    avoid: "Tránh đoán mò và trả lời lạc hoàn toàn sang chủ đề khác."
  },
  {
    id: "st3",
    situation: "Khi lỡ nói sai thì ngữ pháp hoặc dùng nhầm từ giữa câu",
    solution: "Tự sửa lỗi ngay lập tức một cách bình tĩnh (Self-correction) — điều này thực chất chứng minh năng lực kiểm soát ngôn ngữ tốt.",
    en: "Last year I go to—sorry, I went to Da Nang with my colleagues to attend a conference.",
    vi: "Năm ngoái tôi đi—xin lỗi, tôi đã đến Đà Nẵng cùng đồng nghiệp để tham dự một hội nghị.",
    avoid: "Tránh hoảng loạn, thở dài hoặc dừng hẳn bài nói chỉ vì một lỗi nhỏ."
  },
  {
    id: "st4",
    situation: "Khi quên một từ vựng tiếng Anh cụ thể giữa lúc nói",
    solution: "Sử dụng kỹ thuật diễn giải vòng (Circumlocution) bằng cách mô tả chức năng hoặc đặc điểm của vật/khái niệm đó.",
    en: "I can't recall the exact term at the moment, but it's essentially a device that filters out background noise when you're working.",
    vi: "Hiện tại tôi không nhớ chính xác thuật ngữ đó, nhưng về cơ bản nó là một thiết bị giúp lọc bỏ tiếng ồn nền khi bạn đang làm việc.",
    avoid: "Tránh chèn từ tiếng Việt vào câu hoặc đứng hình cố nhớ từ."
  }
];

// ============================================================================
// 2. COMPONENT HỆ THỐNG AUDIO & SHADOWING THỰC TẾ (WEB SPEECH API + RECORDER)
// ============================================================================

const AudioShadowingPlayer = ({ text, title = "Sample Audio", compact = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [rate, setRate] = useState(1.0);
  const [accent, setAccent] = useState('en-GB'); // en-GB or en-US
  const [activeSentenceIdx, setActiveSentenceIdx] = useState(-1);
  const [shadowingStep, setShadowingStep] = useState(0); // 0: Off, 1: Listen, 2: Shadow, 3: Record
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState(null);
  const [recError, setRecError] = useState('');
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  // Tách đoạn văn thành từng câu để hỗ trợ Sentence-by-Sentence Audio
  const sentences = useMemo(() => {
    if (!text) return [];
    const matches = text.match(/[^.!?]+[.!?]+/g);
    return matches ? matches.map(s => s.trim()) : [text];
  }, [text]);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [text]);

  const speakText = (contentToSpeak, sentenceIndex = -1) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(contentToSpeak);
    utterance.lang = accent;
    utterance.rate = rate;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang.includes(accent)) || voices.find(v => v.lang.startsWith('en'));
    if (preferredVoice) utterance.voice = preferredVoice;

    utterance.onstart = () => {
      setIsPlaying(true);
      setActiveSentenceIdx(sentenceIndex);
    };
    utterance.onend = () => {
      setIsPlaying(false);
      setActiveSentenceIdx(-1);
    };
    utterance.onerror = () => {
      setIsPlaying(false);
      setActiveSentenceIdx(-1);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setActiveSentenceIdx(-1);
    } else {
      speakText(text, -1);
    }
  };

  const startRecording = async () => {
    setRecError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch (err) {
      setRecError('Trình duyệt chưa cấp quyền Microphone hoặc không hỗ trợ ghi âm.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="bg-[#F7F9FC] border border-blue-100 rounded-2xl p-3.5 sm:p-4 my-3 transition-all">
      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
        <div className="flex items-center gap-2">
          <button
            onClick={handleTogglePlay}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2878E5] hover:bg-blue-600 text-white font-semibold text-sm shadow-sm transition-all active:scale-95"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Dừng' : 'Nghe mẫu'}</span>
          </button>

          <button
            onClick={() => speakText(text, -1)}
            title="Phát lại từ đầu"
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#2878E5] hover:border-blue-200 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Accent & Speed Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex bg-white rounded-xl p-0.5 border border-slate-200 text-xs font-medium">
            <button
              onClick={() => setAccent('en-GB')}
              className={`px-2.5 py-1 rounded-lg transition-all ${accent === 'en-GB' ? 'bg-[#2878E5] text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              UK 🇬🇧
            </button>
            <button
              onClick={() => setAccent('en-US')}
              className={`px-2.5 py-1 rounded-lg transition-all ${accent === 'en-US' ? 'bg-[#2878E5] text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              US 🇺🇸
            </button>
          </div>

          <div className="flex bg-white rounded-xl p-0.5 border border-slate-200 text-xs font-medium">
            {[0.75, 1.0, 1.25].map(spd => (
              <button
                key={spd}
                onClick={() => setRate(spd)}
                className={`px-2 py-1 rounded-lg transition-all ${rate === spd ? 'bg-[#FF923D] text-white' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {!compact && (
            <button
              onClick={() => setShadowingStep(shadowingStep === 0 ? 1 : 0)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                shadowingStep > 0
                  ? 'bg-orange-50 border-[#FF923D] text-[#FF923D]'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-orange-300'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>Shadowing</span>
            </button>
          )}
        </div>
      </div>

      {/* Sentence-by-sentence Interactive Transcript */}
      <div className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#202B3C] space-y-1">
        <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1.5 flex items-center gap-1">
          <Volume2 className="w-3.5 h-3.5 text-[#2878E5]" />
          Chạm vào từng câu bên dưới để nghe phát âm riêng câu đó:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {sentences.map((sentence, idx) => (
            <span
              key={idx}
              onClick={() => speakText(sentence, idx)}
              className={`cursor-pointer rounded-lg px-1.5 py-0.5 transition-all inline ${
                activeSentenceIdx === idx
                  ? 'bg-[#EAF3FF] text-[#2878E5] font-medium ring-1 ring-[#2878E5]/30'
                  : 'hover:bg-blue-50/80'
              }`}
            >
              {sentence}
            </span>
          ))}
        </div>
      </div>

      {/* 3-Step Shadowing Studio */}
      {shadowingStep > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-200/80 bg-white rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#FF923D] uppercase tracking-wide flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Chế độ luyện Shadowing 3 Bước
            </span>
            <span className="text-[11px] text-slate-400">Giọng đọc trình duyệt ({accent})</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <button
              onClick={() => { setShadowingStep(1); setRate(1.0); speakText(text, -1); }}
              className={`p-2.5 rounded-xl border text-left transition-all ${shadowingStep === 1 ? 'border-[#2878E5] bg-[#EAF3FF]/60' : 'border-slate-200'}`}
            >
              <div className="font-bold text-[#2878E5]">Bước 1: Listen</div>
              <div className="text-slate-600 mt-0.5">Nghe toàn bộ đoạn mẫu tốc độ 1.0x</div>
            </button>
            <button
              onClick={() => { setShadowingStep(2); setRate(0.75); speakText(sentences[0], 0); }}
              className={`p-2.5 rounded-xl border text-left transition-all ${shadowingStep === 2 ? 'border-[#FF923D] bg-orange-50' : 'border-slate-200'}`}
            >
              <div className="font-bold text-[#FF923D]">Bước 2: Slow Shadow</div>
              <div className="text-slate-600 mt-0.5">Nghe & nhại lại từng câu ở tốc độ 0.75x</div>
            </button>
            <div className={`p-2.5 rounded-xl border ${shadowingStep === 3 ? 'border-[#28B77A] bg-emerald-50/50' : 'border-slate-200'}`}>
              <div className="font-bold text-[#28B77A] mb-1">Bước 3: Record & Compare</div>
              {!isRecording ? (
                <button
                  onClick={() => { setShadowingStep(3); startRecording(); }}
                  className="px-2.5 py-1 bg-[#28B77A] text-white rounded-lg font-medium flex items-center gap-1"
                >
                  <Mic className="w-3 h-3" /> Thu âm ngay
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="px-2.5 py-1 bg-[#F05D62] text-white rounded-lg font-medium animate-pulse"
                >
                  Dừng thu âm
                </button>
              )}
            </div>
          </div>
          {recError && <p className="text-xs text-[#F05D62] mt-2">{recError}</p>}
          {recordedUrl && (
            <div className="mt-2.5 flex items-center gap-2 bg-slate-50 p-2 rounded-lg">
              <span className="text-xs font-medium text-slate-600">Bản thu của bạn:</span>
              <audio src={recordedUrl} controls className="h-8 flex-1" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 3. COMPONENT HIỂN THỊ CÂU TRẢ LỜI MẪU BAND 6.0 / 7.0 / 8.0 VỚI NÚT "ẨN/HIỆN BẢN DỊCH TIẾNG VIỆT" ĐỘC LẬP
// ============================================================================

const BandAnswerCard = ({ questionItem }) => {
  const [selectedBand, setSelectedBand] = useState('band8');
  // State quản lý ẩn/hiện bản dịch tiếng Việt độc lập cho từng Band (6.0, 7.0, 8.0) của từng câu hỏi
  const [visibleTranslations, setVisibleTranslations] = useState({
    band6: false,
    band7: false,
    band8: false
  });

  const toggleTranslation = (bandKey) => {
    setVisibleTranslations(prev => ({
      ...prev,
      [bandKey]: !prev[bandKey]
    }));
  };

  const bandMeta = {
    band6: { label: "Band 6.0", badgeBg: "bg-slate-100 text-slate-700", desc: "Trả lời đúng trọng tâm nhưng từ vựng đơn giản, câu còn ngắn." },
    band7: { label: "Band 7.0", badgeBg: "bg-[#EAF3FF] text-[#2878E5]", desc: "Trôi chảy, có collocations tự nhiên và cấu trúc câu phức rõ ràng." },
    band8: { label: "Band 8.0", badgeBg: "bg-emerald-50 text-[#28B77A] border border-emerald-200", desc: "Diễn đạt tinh tế, từ vựng chuẩn xác, tư duy sâu sắc và tự nhiên." }
  };

  const currentAnswer = questionItem.answers[selectedBand];
  const isTranslated = visibleTranslations[selectedBand];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 sm:p-6 transition-all">
      {/* Header câu hỏi */}
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EAF3FF] text-[#2878E5]">
              {questionItem.topic}
            </span>
            {questionItem.difficulty && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-50 text-[#FF923D]">
                {questionItem.difficulty}
              </span>
            )}
            {questionItem.level && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-600">
                {questionItem.level}
              </span>
            )}
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#202B3C] leading-snug">
            {questionItem.question || questionItem.title}
          </h3>
        </div>
      </div>

      {/* Cue card bullets nếu là Part 2 */}
      {questionItem.bullets && (
        <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 mb-4">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1.5">You should say:</p>
          <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
            {questionItem.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        </div>
      )}

      {/* Công thức triển khai gợi ý */}
      {(questionItem.structure || questionItem.formula) && (
        <div className="text-xs sm:text-sm bg-slate-50 text-slate-600 px-3.5 py-2 rounded-xl mb-4 flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-[#FFC94A] shrink-0" />
          <span><strong>Cấu trúc gợi ý:</strong> {questionItem.structure || questionItem.formula}</span>
        </div>
      )}

      {/* Tabs chọn phiên bản Band 6.0 / 7.0 / 8.0 */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl">
          {['band6', 'band7', 'band8'].map(bandKey => (
            <button
              key={bandKey}
              onClick={() => setSelectedBand(bandKey)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                selectedBand === bandKey
                  ? 'bg-white text-[#2878E5] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {bandMeta[bandKey].label}
            </button>
          ))}
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-lg font-medium ${bandMeta[selectedBand].badgeBg}`}>
          {bandMeta[selectedBand].desc}
        </span>
      </div>

      {/* Audio & Transcript tiếng Anh (Không bao giờ bị mất khi bật/tắt dịch) */}
      <AudioShadowingPlayer text={currentAnswer.en} />

      {/* NÚT BẮT BUỘC: ẨN/HIỆN BẢN DỊCH TIẾNG VIỆT ĐỘC LẬP NGAY BÊN DƯỚI CÂU TRẢ LỜI */}
      <div className="mt-3">
        <button
          onClick={() => toggleTranslation(selectedBand)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all active:scale-95 ${
            isTranslated
              ? 'bg-[#EAF3FF] border-[#2878E5] text-[#2878E5]'
              : 'bg-white border-slate-300 text-slate-700 hover:border-[#2878E5] hover:text-[#2878E5]'
          }`}
        >
          {isTranslated ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{isTranslated ? 'ẨN BẢN DỊCH TIẾNG VIỆT' : 'HIỆN BẢN DỊCH TIẾNG VIỆT'}</span>
          <span className="text-[11px] opacity-75">({bandMeta[selectedBand].label})</span>
        </button>

        {/* Nội dung bản dịch tiếng Việt mượt mà khi được bật */}
        {isTranslated && (
          <div className="mt-2.5 p-4 rounded-xl bg-blue-50/60 border border-blue-200/80 text-slate-700 text-sm sm:text-[15px] leading-relaxed animate-fadeIn">
            <div className="text-xs font-bold text-[#2878E5] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5" /> Bản dịch tham khảo ({bandMeta[selectedBand].label}):
            </div>
            <p>{currentAnswer.vi}</p>
          </div>
        )}
      </div>

      {/* Phân tích từ vựng & Giám khảo */}
      <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
        <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
          <div className="font-bold text-[#28B77A] mb-1">Từ vựng & Collocations ăn điểm:</div>
          <div className="flex flex-wrap gap-1.5">
            {questionItem.vocab.map((v, i) => (
              <span key={i} className="px-2 py-0.5 bg-white text-emerald-800 border border-emerald-200 rounded-md font-medium">
                {v}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-amber-50/50 p-3 rounded-xl border border-amber-100">
          <div className="font-bold text-amber-800 mb-1">Tại sao câu trả lời này hiệu quả?</div>
          <p className="text-slate-700 leading-relaxed">{questionItem.analysis || questionItem.commonMistakes}</p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. ỨNG DỤNG CHÍNH (MAIN SPA APPLICATION)
// ============================================================================

export default function App() {
  // Navigation & Responsive Focus Mode State (Module 32)
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedDay, setSelectedDay] = useState(1);
  const [focusMode, setFocusMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persistent User Progress State
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('ielts_masterclass_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      completedDays: [],
      completedChecklists: {},
      learnedVocab: ['v1', 'v2'],
      favoriteVocab: ['v1'],
      recordingsCount: 1,
      quizScores: { day1: 100 },
      mockHistory: [],
      selfScores: { fluency: 6.5, lexical: 6.5, grammar: 6.0, pronunciation: 6.5 }
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('ielts_masterclass_v1', JSON.stringify(progress));
    } catch (e) {}
  }, [progress]);

  // States cho các phân hệ tương tác
  const [vocabSearch, setVocabSearch] = useState('');
  const [vocabTopicFilter, setVocabTopicFilter] = useState('All');
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [flashcardIdx, setFlashcardIdx] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);

  // Part 2 Studio Timer & Notes State
  const [activeCueIdx, setActiveCueIdx] = useState(0);
  const [cueNotes, setCueNotes] = useState('');
  const [timerPhase, setTimerPhase] = useState('idle'); // idle, prep (60s), speak (120s), done
  const [secondsLeft, setSecondsLeft] = useState(60);

  // Mock Test Simulation State (Module 31)
  const [mockStage, setMockStage] = useState('intro'); // intro, part1, part2_prep, part2_speak, part3, report
  const [mockStepIdx, setMockStepIdx] = useState(0);
  const [mockTranscripts, setMockTranscripts] = useState({ part1: '', part2: '', part3: '' });
  const [mockSeconds, setMockSeconds] = useState(0);

  // AI Coach & Answer Upgrader State
  const [coachInput, setCoachInput] = useState('');
  const [coachQuestion, setCoachQuestion] = useState('Do you think artificial intelligence will replace human teachers?');
  const [coachResult, setCoachResult] = useState(null);

  // Quiz State trong Daily Lesson
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Timer Effect cho Part 2 Studio
  useEffect(() => {
    if (timerPhase === 'prep' || timerPhase === 'speak') {
      const interval = setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) {
            if (timerPhase === 'prep') {
              setTimerPhase('speak');
              return 120;
            } else {
              setTimerPhase('done');
              return 0;
            }
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timerPhase]);

  // Timer Effect cho Mock Test
  useEffect(() => {
    if (['part1', 'part2_prep', 'part2_speak', 'part3'].includes(mockStage)) {
      const interval = setInterval(() => {
        setMockSeconds(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [mockStage]);

  // Helper Functions
  const toggleChecklist = (dayNum, itemIdx) => {
    const key = `${dayNum}-${itemIdx}`;
    setProgress(prev => ({
      ...prev,
      completedChecklists: {
        ...prev.completedChecklists,
        [key]: !prev.completedChecklists[key]
      }
    }));
  };

  const toggleDayComplete = (dayNum) => {
    setProgress(prev => {
      const exists = prev.completedDays.includes(dayNum);
      const updated = exists
        ? prev.completedDays.filter(d => d !== dayNum)
        : [...prev.completedDays, dayNum];
      return { ...prev, completedDays: updated };
    });
  };

  const toggleVocabLearned = (id) => {
    setProgress(prev => {
      const exists = prev.learnedVocab.includes(id);
      return {
        ...prev,
        learnedVocab: exists ? prev.learnedVocab.filter(v => v !== id) : [...prev.learnedVocab, id]
      };
    });
  };

  const toggleVocabFav = (id) => {
    setProgress(prev => {
      const exists = prev.favoriteVocab.includes(id);
      return {
        ...prev,
        favoriteVocab: exists ? prev.favoriteVocab.filter(v => v !== id) : [...prev.favoriteVocab, id]
      };
    });
  };

  const currentLesson = CURRICULUM_30_DAYS.find(d => d.day === selectedDay) || CURRICULUM_30_DAYS[0];
  const completionPct = Math.round((progress.completedDays.length / 30) * 100);
  const avgBand = (
    (progress.selfScores.fluency +
      progress.selfScores.lexical +
      progress.selfScores.grammar +
      progress.selfScores.pronunciation) / 4
  ).toFixed(1);

  // Phân tích AI Coach cục bộ thông minh (không giả mạo API, phân tích thực tế dựa trên từ vựng, độ dài, cấu trúc câu)
  const analyzeWithCoach = () => {
    const text = coachInput.trim();
    if (!text) return;
    const words = text.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const hasConcession = /\b(while|although|even though|however|conversely|on the other hand)\b/i.test(text);
    const hasExample = /\b(for example|for instance|such as|like when)\b/i.test(text);
    const basicWords = ['very', 'good', 'bad', 'thing', 'stuff', 'a lot of'].filter(w =>
      new RegExp(`\\b${w}\\b`, 'i').test(text)
    );

    const estFluency = wordCount >= 45 ? 7.5 : wordCount >= 25 ? 6.5 : 5.5;
    const estLexical = basicWords.length === 0 && wordCount >= 30 ? 7.5 : 6.5;
    const estGrammar = hasConcession ? 7.5 : 6.5;

    setCoachResult({
      wordCount,
      estFluency,
      estLexical,
      estGrammar,
      basicWords,
      hasConcession,
      hasExample,
      band7Upgrade: `In my perspective, ${text.charAt(0).toLowerCase() + text.slice(1).replace(/\.$/, '')}. For instance, integrating modern tools into daily routines significantly enhances efficiency while still requiring human oversight.`,
      band8Upgrade: `While there are valid arguments on both sides, I would contend that ${text.charAt(0).toLowerCase() + text.slice(1).replace(/\.$/, '')}. Ultimately, striking a sustainable balance between technological innovation and human judgment remains paramount.`
    });
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'roadmap', label: '30-Day Roadmap', icon: Map },
    { id: 'lesson', label: `Daily Lesson (Day ${selectedDay})`, icon: BookOpen },
    { id: 'part1', label: 'Part 1 Practice', icon: MessageSquare },
    { id: 'part2', label: 'Part 2 Cue Card Studio', icon: Clock },
    { id: 'part3', label: 'Part 3 Discussion Lab', icon: Brain },
    { id: 'vocab', label: 'Vocabulary Bank', icon: BookMarked },
    { id: 'grammar', label: 'Grammar Mastery', icon: Layers },
    { id: 'pronunciation', label: 'Pronunciation Studio', icon: Headphones },
    { id: 'mock', label: 'Full Mock Test (Exam)', icon: Trophy },
    { id: 'coach', label: 'AI Coach & Upgrader', icon: Sparkles },
    { id: 'strategies', label: 'Exam Strategy Library', icon: Compass },
    { id: 'analytics', label: '4-Criterion Analytics', icon: BarChart3 }
  ];

  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setQuizSubmitted(false);
    setQuizAnswers({});
  };

  // ============================================================================
  // RENDER CÁC TRANG CON (VIEWS)
  // ============================================================================

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-[#2878E5] to-blue-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#FFC94A]" />
            <span>IELTS SPEAKING MASTERCLASS 8.0 • 30 DAYS CHALLENGE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
            Speak Naturally. Think Critically. Achieve Band 8.0.
          </h1>
          <p className="text-blue-100 text-sm sm:text-base mb-5">
            Hôm nay là <strong>Ngày {selectedDay < 10 ? `0${selectedDay}` : selectedDay}</strong> trong lộ trình 30 ngày của bạn. Hãy hoàn thành nhiệm vụ hôm nay để duy trì chuỗi học tập!
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleNavigate('lesson')}
              className="px-5 py-2.5 rounded-xl bg-[#FF923D] hover:bg-orange-500 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4" /> Tiếp tục học Day {selectedDay < 10 ? `0${selectedDay}` : selectedDay}
            </button>
            <button
              onClick={() => handleNavigate('mock')}
              className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm transition-all flex items-center gap-2"
            >
              <Mic className="w-4 h-4" /> Thi thử Full Mock Test
            </button>
          </div>
        </div>
        {/* 3D Clay Visual Accent */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 w-36 h-36 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 items-center justify-center shadow-inner">
          <Mic className="w-16 h-16 text-[#FFC94A] drop-shadow-lg" />
        </div>
      </div>

      {/* 4 Key Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">
            <span>TIẾN ĐỘ 30 NGÀY</span>
            <Target className="w-4 h-4 text-[#2878E5]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#202B3C]">{completionPct}%</div>
          <div className="text-xs text-slate-500 mt-1">{progress.completedDays.length}/30 ngày hoàn thành</div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">
            <span>TỪ VỰNG ĐÃ HỌC</span>
            <BookMarked className="w-4 h-4 text-[#28B77A]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#202B3C]">{progress.learnedVocab.length}</div>
          <div className="text-xs text-slate-500 mt-1">Collocations & Idioms chuẩn</div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">
            <span>BAND TỰ ĐÁNH GIÁ</span>
            <Award className="w-4 h-4 text-[#FF923D]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#2878E5]">{avgBand}</div>
          <div className="text-xs text-slate-500 mt-1">Mục tiêu: Band 8.0</div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">
            <span>BÀI THI THỬ</span>
            <Trophy className="w-4 h-4 text-[#FFC94A]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#202B3C]">{progress.mockHistory.length}</div>
          <div className="text-xs text-slate-500 mt-1">Lần hoàn thành Mock Test</div>
        </div>
      </div>

      {/* Today's Mission & 4 Criteria Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF923D]">TODAY'S MISSION</span>
              <h2 className="text-lg sm:text-xl font-bold text-[#202B3C]">
                Day {currentLesson.day < 10 ? `0${currentLesson.day}` : currentLesson.day}: {currentLesson.title}
              </h2>
            </div>
            <button
              onClick={() => handleNavigate('lesson')}
              className="text-xs font-bold text-[#2878E5] hover:underline flex items-center gap-1"
            >
              Mở bài học <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-slate-600 mb-4">{currentLesson.objective}</p>
          <div className="space-y-2">
            {currentLesson.checklist.map((item, idx) => {
              const checked = !!progress.completedChecklists[`${currentLesson.day}-${idx}`];
              return (
                <div
                  key={idx}
                  onClick={() => toggleChecklist(currentLesson.day, idx)}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                    checked ? 'bg-emerald-50/50 border-emerald-200 text-slate-500 line-through' : 'bg-[#F7F9FC] border-slate-200/70 hover:border-blue-300'
                  }`}
                >
                  {checked ? <CheckCircle2 className="w-5 h-5 text-[#28B77A] shrink-0" /> : <Circle className="w-5 h-5 text-slate-400 shrink-0" />}
                  <span className="text-sm font-medium">{item}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Criteria Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
          <h3 className="text-base font-bold text-[#202B3C] mb-1">4 Tiêu Chí Chấm Điểm</h3>
          <p className="text-xs text-slate-500 mb-4">Tự đánh giá năng lực hiện tại của bạn</p>
          <div className="space-y-4">
            {[
              { key: 'fluency', label: 'Fluency & Coherence', color: 'bg-[#2878E5]' },
              { key: 'lexical', label: 'Lexical Resource', color: 'bg-[#FF923D]' },
              { key: 'grammar', label: 'Grammatical Range', color: 'bg-[#28B77A]' },
              { key: 'pronunciation', label: 'Pronunciation', color: 'bg-[#FFC94A]' }
            ].map(crit => (
              <div key={crit.key}>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700">{crit.label}</span>
                  <span className="text-[#2878E5]">Band {progress.selfScores[crit.key].toFixed(1)}</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${crit.color} rounded-full transition-all`}
                    style={{ width: `${(progress.selfScores[crit.key] / 9) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => handleNavigate('analytics')}
            className="w-full mt-5 py-2.5 rounded-xl bg-[#EAF3FF] text-[#2878E5] font-bold text-xs hover:bg-blue-100 transition-colors"
          >
            Cập nhật điểm tự đánh giá
          </button>
        </div>
      </div>
    </div>
  );

  const renderRoadmap = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#202B3C]">Lộ Trình Chinh Phục Band 8.0 Trong 30 Ngày</h2>
        <p className="text-sm text-slate-600 mt-1">
          Chương trình gồm 5 giai đoạn chuyên sâu. Chọn bất kỳ ngày nào để mở bài học, audio luyện tập, câu trả lời mẫu có bản dịch và bài kiểm tra.
        </p>
      </div>

      {PHASES.map(phase => (
        <div key={phase.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: phase.color }}>
                {phase.name}
              </span>
              <p className="text-sm text-slate-600 mt-0.5">{phase.desc}</p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
              Ngày {phase.days[0]} – {phase.days[phase.days.length - 1]}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {phase.days.map(dayNum => {
              const lesson = CURRICULUM_30_DAYS.find(d => d.day === dayNum);
              const isDone = progress.completedDays.includes(dayNum);
              return (
                <div
                  key={dayNum}
                  onClick={() => { setSelectedDay(dayNum); handleNavigate('lesson'); }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md ${
                    isDone
                      ? 'bg-emerald-50/40 border-emerald-200'
                      : selectedDay === dayNum
                      ? 'bg-[#EAF3FF]/50 border-[#2878E5]'
                      : 'bg-[#F7F9FC] border-slate-200/80 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-extrabold text-[#2878E5]">DAY {dayNum < 10 ? `0${dayNum}` : dayNum}</span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#28B77A]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Hoàn thành
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-slate-400">Chưa xong</span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm text-[#202B3C] line-clamp-2">{lesson?.title}</h4>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  const renderDailyLesson = () => {
    const sampleQuestion =
      SAMPLE_QUESTIONS_BANK[currentLesson.partType]?.find(q => q.id === currentLesson.sampleQuestionId) ||
      SAMPLE_QUESTIONS_BANK.part1[0];
    const isDayCompleted = progress.completedDays.includes(currentLesson.day);

    return (
      <div className="space-y-6">
        {/* Lesson Header & Navigation */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#EAF3FF] text-[#2878E5]">
              PHASE {currentLesson.phase} • DAY {currentLesson.day < 10 ? `0${currentLesson.day}` : currentLesson.day} / 30
            </span>
            <div className="flex items-center gap-2">
              <button
                disabled={selectedDay <= 1}
                onClick={() => { setSelectedDay(d => Math.max(1, d - 1)); setQuizSubmitted(false); }}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50 flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Bài trước
              </button>
              <button
                disabled={selectedDay >= 30}
                onClick={() => { setSelectedDay(d => Math.min(30, d + 1)); setQuizSubmitted(false); }}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50 flex items-center gap-1"
              >
                Bài tiếp <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-[#202B3C] mb-2">{currentLesson.title}</h1>
          <p className="text-sm sm:text-base text-slate-600">{currentLesson.objective}</p>
        </div>

        {/* Core Theory & Knowledge */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentLesson.theory.map((block, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <h3 className="font-bold text-base text-[#2878E5] mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> {block.heading}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{block.content}</p>
            </div>
          ))}
        </div>

        {/* Vocabulary & Grammar Focus */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#FF923D] mb-2">Từ vựng & Cụm từ trọng tâm</h4>
            <div className="flex flex-wrap gap-2">
              {currentLesson.vocabFocus.map((v, idx) => (
                <span key={idx} className="px-3 py-1 rounded-xl bg-orange-50 text-orange-800 border border-orange-200 text-xs sm:text-sm font-semibold">
                  {v}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#28B77A] mb-2">Trọng tâm Ngữ pháp Speaking</h4>
            <p className="text-sm font-medium text-slate-700 bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
              {currentLesson.grammarFocus}
            </p>
          </div>
        </div>

        {/* Sample Answer Practice with Independent Vietnamese Translation Toggle */}
        <div>
          <h3 className="text-lg font-extrabold text-[#202B3C] mb-3 flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-[#2878E5]" /> Thực hành bài mẫu & Shadowing
          </h3>
          <BandAnswerCard questionItem={sampleQuestion} />
        </div>

        {/* Daily Mini Quiz */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <h3 className="text-base sm:text-lg font-extrabold text-[#202B3C] mb-3">Kiểm tra nhanh kiến thức Day {currentLesson.day}</h3>
          <div className="space-y-4">
            {currentLesson.quiz.map((qItem, qIdx) => (
              <div key={qIdx} className="p-4 rounded-xl bg-[#F7F9FC] border border-slate-200/70">
                <p className="font-bold text-sm text-[#202B3C] mb-2.5">{qIdx + 1}. {qItem.q}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {qItem.options.map((opt, optIdx) => {
                    const selected = quizAnswers[qIdx] === optIdx;
                    const isCorrect = qItem.ans === optIdx;
                    let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:border-blue-300';
                    if (quizSubmitted) {
                      if (isCorrect) btnStyle = 'bg-emerald-50 border-[#28B77A] text-emerald-900 font-bold';
                      else if (selected && !isCorrect) btnStyle = 'bg-red-50 border-[#F05D62] text-red-900';
                    } else if (selected) {
                      btnStyle = 'bg-[#EAF3FF] border-[#2878E5] text-[#2878E5] font-semibold';
                    }
                    return (
                      <button
                        key={optIdx}
                        onClick={() => !quizSubmitted && setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }))}
                        className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p className="mt-2.5 text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200">
                    <strong>Giải thích:</strong> {qItem.exp}
                  </p>
                )}
              </div>
            ))}
          </div>
          {!quizSubmitted && (
            <button
              onClick={() => setQuizSubmitted(true)}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#2878E5] text-white font-bold text-sm hover:bg-blue-600 transition-colors"
            >
              Kiểm tra đáp án
            </button>
          )}
        </div>

        {/* Daily Homework Checklist & Mark Complete */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <h3 className="text-base sm:text-lg font-extrabold text-[#202B3C] mb-3">Checklist nhiệm vụ thực hành hôm nay</h3>
          <div className="space-y-2 mb-5">
            {currentLesson.checklist.map((item, idx) => {
              const checked = !!progress.completedChecklists[`${currentLesson.day}-${idx}`];
              return (
                <div
                  key={idx}
                  onClick={() => toggleChecklist(currentLesson.day, idx)}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                    checked ? 'bg-emerald-50/50 border-emerald-200 text-slate-500 line-through' : 'bg-[#F7F9FC] border-slate-200'
                  }`}
                >
                  {checked ? <CheckCircle2 className="w-5 h-5 text-[#28B77A]" /> : <Circle className="w-5 h-5 text-slate-400" />}
                  <span className="text-sm font-medium">{item}</span>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => toggleDayComplete(currentLesson.day)}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
              isDayCompleted
                ? 'bg-[#28B77A] text-white shadow-sm'
                : 'bg-[#FF923D] hover:bg-orange-500 text-white shadow-md'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>{isDayCompleted ? `Đã hoàn thành Day ${currentLesson.day}` : `Đánh dấu hoàn thành Day ${currentLesson.day}`}</span>
          </button>
        </div>
      </div>
    );
  };

  const renderPartPractice = (partKey, title, subtitle) => {
    const questions = SAMPLE_QUESTIONS_BANK[partKey] || [];
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#202B3C]">{title}</h2>
          <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
        </div>

        {/* Nếu là Part 2, hiển thị thêm Studio đếm ngược 1 phút chuẩn bị + 2 phút nói */}
        {partKey === 'part2' && (
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-5 sm:p-6 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FFC94A]">PART 2 TIMED CUE CARD STUDIO</span>
                <h3 className="text-lg font-bold mt-0.5">Phòng luyện nói bấm giờ thực tế (1p chuẩn bị + 2p nói)</h3>
              </div>
              <div className="flex gap-2">
                {questions.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => { setActiveCueIdx(idx); setTimerPhase('idle'); setSecondsLeft(60); }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      activeCueIdx === idx ? 'bg-[#FF923D] text-white' : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    Cue #{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 bg-white/10 rounded-xl p-4 border border-white/15">
                <div className="text-xs text-blue-300 font-semibold mb-1">{questions[activeCueIdx]?.topic}</div>
                <div className="font-bold text-base sm:text-lg mb-2">{questions[activeCueIdx]?.title}</div>
                <ul className="list-disc list-inside text-sm text-slate-200 space-y-1 mb-3">
                  {questions[activeCueIdx]?.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                <textarea
                  value={cueNotes}
                  onChange={e => setCueNotes(e.target.value)}
                  placeholder="Ghi chú từ khóa nhanh trong 1 phút chuẩn bị (Keyword notes - không viết cả câu)..."
                  className="w-full h-24 rounded-xl bg-slate-950/60 border border-white/20 p-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#FF923D]"
                />
              </div>

              <div className="bg-white/10 rounded-xl p-4 border border-white/15 flex flex-col items-center justify-center text-center">
                <div className="text-xs uppercase tracking-wider font-bold text-slate-300 mb-1">
                  {timerPhase === 'idle' && 'Sẵn sàng bấm giờ'}
                  {timerPhase === 'prep' && 'Thời gian chuẩn bị (1 phút)'}
                  {timerPhase === 'speak' && 'Đang nói (Tối đa 2 phút)'}
                  {timerPhase === 'done' && 'Hoàn thành lượt nói!'}
                </div>
                <div className={`text-4xl sm:text-5xl font-black my-3 font-mono ${timerPhase === 'speak' ? 'text-[#28B77A]' : 'text-[#FFC94A]'}`}>
                  {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
                </div>
                <div className="flex flex-wrap justify-center gap-2 w-full">
                  <button
                    onClick={() => { setTimerPhase('prep'); setSecondsLeft(60); }}
                    className="px-4 py-2 rounded-xl bg-[#2878E5] hover:bg-blue-600 text-xs font-bold"
                  >
                    Bắt đầu 1p Chuẩn bị
                  </button>
                  <button
                    onClick={() => { setTimerPhase('speak'); setSecondsLeft(120); }}
                    className="px-4 py-2 rounded-xl bg-[#FF923D] hover:bg-orange-500 text-xs font-bold"
                  >
                    Nói ngay (2p)
                  </button>
                  {timerPhase !== 'idle' && (
                    <button
                      onClick={() => { setTimerPhase('idle'); setSecondsLeft(60); }}
                      className="px-3 py-2 rounded-xl bg-white/15 text-xs font-semibold"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Danh sách câu hỏi mẫu kèm Band 6.0 / 7.0 / 8.0 & Nút Ẩn/Hiện bản dịch tiếng Việt */}
        <div className="space-y-5">
          {questions.map(qItem => (
            <BandAnswerCard key={qItem.id} questionItem={qItem} />
          ))}
        </div>
      </div>
    );
  };

  const renderVocabBank = () => {
    const topics = ['All', ...new Set(VOCABULARY_BANK.map(v => v.topic))];
    const filtered = VOCABULARY_BANK.filter(v => {
      const matchTopic = vocabTopicFilter === 'All' || v.topic === vocabTopicFilter;
      const matchSearch =
        v.word.toLowerCase().includes(vocabSearch.toLowerCase()) ||
        v.vi.toLowerCase().includes(vocabSearch.toLowerCase());
      return matchTopic && matchSearch;
    });

    const speakWord = (txt) => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt);
        u.lang = 'en-GB';
        window.speechSynthesis.speak(u);
      }
    };

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#202B3C]">Band 8.0 Vocabulary & Collocations Bank</h2>
              <p className="text-sm text-slate-600">Từ vựng tự nhiên, có tính ứng dụng cao kèm phát âm, collocations và lỗi sai cần tránh.</p>
            </div>
            <button
              onClick={() => { setFlashcardMode(!flashcardMode); setFlashcardIdx(0); setFlashcardFlipped(false); }}
              className="px-4 py-2.5 rounded-xl bg-[#FF923D] text-white font-bold text-xs sm:text-sm shadow-sm hover:bg-orange-500 transition-all"
            >
              {flashcardMode ? 'Xem dạng danh sách' : 'Luyện Flashcards'}
            </button>
          </div>

          {!flashcardMode && (
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={vocabSearch}
                  onChange={e => setVocabSearch(e.target.value)}
                  placeholder="Tìm kiếm từ vựng tiếng Anh hoặc nghĩa tiếng Việt..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#2878E5]"
                />
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {topics.map(t => (
                  <button
                    key={t}
                    onClick={() => setVocabTopicFilter(t)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                      vocabTopicFilter === t ? 'bg-[#2878E5] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {flashcardMode ? (
          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md text-center">
            <div className="text-xs font-bold text-slate-400 mb-4">
              THẺ {flashcardIdx + 1} / {filtered.length} • CHẠM ĐỂ LẬT THẺ
            </div>
            <div
              onClick={() => setFlashcardFlipped(!flashcardFlipped)}
              className="min-h-[220px] flex flex-col items-center justify-center p-6 rounded-2xl bg-[#F7F9FC] border border-blue-100 cursor-pointer transition-all"
            >
              {!flashcardFlipped ? (
                <>
                  <span className="px-3 py-1 rounded-full bg-[#EAF3FF] text-[#2878E5] text-xs font-bold mb-3">
                    {filtered[flashcardIdx]?.topic}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#202B3C] mb-2">{filtered[flashcardIdx]?.word}</h3>
                  <p className="text-sm text-slate-500 font-mono">{filtered[flashcardIdx]?.ipa}</p>
                </>
              ) : (
                <div className="space-y-3 text-left w-full">
                  <div className="text-lg font-bold text-[#2878E5]">{filtered[flashcardIdx]?.vi}</div>
                  <p className="text-sm text-slate-700">{filtered[flashcardIdx]?.def}</p>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 text-sm italic text-slate-800">
                    "{filtered[flashcardIdx]?.example}"
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={() => { setFlashcardIdx(i => (i - 1 + filtered.length) % filtered.length); setFlashcardFlipped(false); }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-700"
              >
                Trước
              </button>
              <button
                onClick={() => speakWord(filtered[flashcardIdx]?.word)}
                className="p-3 rounded-full bg-[#2878E5] text-white shadow-sm"
              >
                <Volume2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => { setFlashcardIdx(i => (i + 1) % filtered.length); setFlashcardFlipped(false); }}
                className="px-4 py-2 rounded-xl bg-[#2878E5] text-white text-sm font-bold"
              >
                Tiếp theo
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(item => {
              const isLearned = progress.learnedVocab.includes(item.id);
              const isFav = progress.favoriteVocab.includes(item.id);
              return (
                <div key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2878E5]">{item.topic}</span>
                        <div className="flex items-center gap-2 mt-0.5">
                          <h3 className="text-lg font-extrabold text-[#202B3C]">{item.word}</h3>
                          <button
                            onClick={() => speakWord(item.word)}
                            className="p-1.5 rounded-lg bg-[#EAF3FF] text-[#2878E5] hover:bg-blue-100"
                            title="Nghe phát âm"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-xs text-slate-500 font-mono">{item.ipa} • ({item.pos})</span>
                      </div>
                      <button onClick={() => toggleVocabFav(item.id)} className="p-1.5">
                        <Star className={`w-5 h-5 ${isFav ? 'fill-[#FFC94A] text-[#FFC94A]' : 'text-slate-300'}`} />
                      </button>
                    </div>

                    <p className="text-sm font-bold text-[#28B77A] mt-2">{item.vi}</p>
                    <p className="text-xs text-slate-600 mt-1">{item.def}</p>

                    <div className="mt-3 p-3 rounded-xl bg-[#F7F9FC] border border-slate-200/70 text-xs sm:text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-800 font-medium">"{item.example}"</span>
                        <button
                          onClick={() => speakWord(item.example)}
                          className="text-[#2878E5] shrink-0 hover:underline text-xs font-bold"
                        >
                          Nghe câu
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5 text-xs text-amber-800 bg-amber-50/70 px-3 py-2 rounded-lg">
                      <strong>Lưu ý:</strong> {item.mistake}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {item.collocations.map((c, i) => (
                        <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">{c}</span>
                      ))}
                    </div>
                    <button
                      onClick={() => toggleVocabLearned(item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        isLearned ? 'bg-emerald-50 text-[#28B77A]' : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#2878E5]'
                      }`}
                    >
                      {isLearned ? '✓ Đã thuộc' : 'Đánh dấu đã học'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderGrammar = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#202B3C]">Grammar Mastery for Band 8.0 Speaking</h2>
        <p className="text-sm text-slate-600 mt-1">Ưu tiên độ chính xác và tính tự nhiên trong văn nói thay vì nhồi nhét cấu trúc rườm rà.</p>
      </div>
      <div className="grid grid-cols-1 gap-5">
        {GRAMMAR_LESSONS.map(g => (
          <div key={g.id} className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="text-lg font-extrabold text-[#202B3C]">{g.title}</h3>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EAF3FF] text-[#2878E5]">{g.level}</span>
            </div>
            <p className="text-sm text-slate-600 mb-3">{g.explanation}</p>
            <div className="p-3 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs sm:text-sm mb-4">
              Công thức: {g.formula}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <div className="p-3.5 rounded-xl bg-red-50/60 border border-red-100">
                <div className="text-xs font-bold text-[#F05D62] mb-1">Band 6.0 (Đơn điệu / Lặp cấu trúc)</div>
                <p className="text-sm text-slate-700">"{g.band6}"</p>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200">
                <div className="text-xs font-bold text-[#28B77A] mb-1">Band 8.0 (Tự nhiên & Linh hoạt)</div>
                <p className="text-sm text-slate-800 font-medium">"{g.band8}"</p>
              </div>
            </div>
            <div className="text-xs text-slate-600 bg-amber-50/70 p-3 rounded-xl">
              <strong>Lỗi phổ biến cần tránh:</strong> {g.commonError}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPronunciation = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#202B3C]">Pronunciation & Shadowing Studio</h2>
        <p className="text-sm text-slate-600 mt-1">Luyện ngữ điệu, chia cụm ý (Thought Groups), nối âm và trọng âm từ với công cụ Shadowing 3 bước.</p>
      </div>
      <div className="space-y-5">
        {PRONUNCIATION_MODULES.map(pm => (
          <div key={pm.id} className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
            <h3 className="text-lg font-extrabold text-[#202B3C] mb-1">{pm.title}</h3>
            <p className="text-sm text-slate-600 mb-3">{pm.guide}</p>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs sm:text-sm text-[#2878E5] mb-2">
              {pm.ipa}
            </div>
            <AudioShadowingPlayer text={pm.chunkedText.replace(/\//g, ',').replace(/_/g, ' ')} />
            <div className="mt-2 text-xs text-amber-800 bg-amber-50/80 p-3 rounded-xl">
              <strong>Mẹo thực hành:</strong> {pm.tip}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMockTest = () => {
    const mockData = {
      part1: [
        "Do you work or are you a student?",
        "What do you enjoy most about your current routine?",
        "Do you use technology to help you stay organized?"
      ],
      part2: SAMPLE_QUESTIONS_BANK.part2[0],
      part3: [
        "How has technology changed the way people work compared to twenty years ago?",
        "Do you think automation will eventually create more problems than it solves?"
      ]
    };

    const formatSecs = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#F05D62]">OFFICIAL FORMAT EXAM SIMULATION</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#202B3C]">Full IELTS Speaking Mock Test (11–14 Phút)</h2>
            </div>
            {mockStage !== 'intro' && mockStage !== 'report' && (
              <div className="px-4 py-2 rounded-xl bg-slate-900 text-[#FFC94A] font-mono font-bold text-sm flex items-center gap-2">
                <Clock className="w-4 h-4" /> {formatSecs(mockSeconds)}
              </div>
            )}
          </div>
        </div>

        {mockStage === 'intro' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-[#EAF3FF] text-[#2878E5] flex items-center justify-center mx-auto mb-4">
              <Mic className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-[#202B3C] mb-2">Quy chế phòng thi mô phỏng</h3>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              Trong suốt quá trình thi (Part 1 → Part 2 → Part 3), hệ thống sẽ <strong>ẩn toàn bộ bài mẫu và gợi ý từ vựng</strong> để mô phỏng áp lực phòng thi thật. Sau khi hoàn thành cả 3 phần, bạn sẽ nhận được bảng đánh giá chi tiết và bài mẫu đối chiếu.
            </p>
            <button
              onClick={() => { setMockStage('part1'); setMockStepIdx(0); setMockSeconds(0); }}
              className="px-6 py-3 rounded-xl bg-[#2878E5] hover:bg-blue-600 text-white font-bold text-sm shadow-md transition-all"
            >
              Bắt đầu thi ngay (Part 1)
            </button>
          </div>
        )}

        {mockStage === 'part1' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm max-w-2xl mx-auto">
            <div className="text-xs font-bold text-[#2878E5] uppercase mb-2">
              PART 1: INTERVIEW • CÂU HỎI {mockStepIdx + 1} / {mockData.part1.length}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#202B3C] mb-4">
              Examiner: "{mockData.part1[mockStepIdx]}"
            </h3>
            <textarea
              value={mockTranscripts.part1}
              onChange={e => setMockTranscripts(prev => ({ ...prev, part1: e.target.value }))}
              placeholder="Nói thành tiếng câu trả lời của bạn (có thể ghi chú nhanh ý đã nói vào đây để hệ thống phân tích cuối giờ)..."
              className="w-full h-28 rounded-xl border border-slate-200 p-3 text-sm mb-4 focus:outline-none focus:border-[#2878E5]"
            />
            <div className="flex justify-end">
              <button
                onClick={() => {
                  if (mockStepIdx < mockData.part1.length - 1) setMockStepIdx(mockStepIdx + 1);
                  else setMockStage('part2_prep');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#2878E5] text-white font-bold text-sm"
              >
                {mockStepIdx < mockData.part1.length - 1 ? 'Câu hỏi tiếp theo' : 'Chuyển sang Part 2'}
              </button>
            </div>
          </div>
        )}

        {(mockStage === 'part2_prep' || mockStage === 'part2_speak') && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-[#FF923D] uppercase">
                PART 2: {mockStage === 'part2_prep' ? '1 MINUTE PREPARATION' : '2 MINUTES LONG TURN'}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 mb-4">
              <h4 className="font-bold text-base text-[#202B3C] mb-2">{mockData.part2.title}</h4>
              <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                {mockData.part2.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
            <textarea
              value={mockTranscripts.part2}
              onChange={e => setMockTranscripts(prev => ({ ...prev, part2: e.target.value }))}
              placeholder="Ghi chú từ khóa chuẩn bị hoặc tóm tắt bài nói Part 2 của bạn..."
              className="w-full h-32 rounded-xl border border-slate-200 p-3 text-sm mb-4 focus:outline-none focus:border-[#FF923D]"
            />
            <div className="flex justify-between">
              {mockStage === 'part2_prep' ? (
                <button
                  onClick={() => setMockStage('part2_speak')}
                  className="px-5 py-2.5 rounded-xl bg-[#FF923D] text-white font-bold text-sm"
                >
                  Hết 1 phút chuẩn bị → Bắt đầu nói Part 2
                </button>
              ) : (
                <button
                  onClick={() => { setMockStage('part3'); setMockStepIdx(0); }}
                  className="px-5 py-2.5 rounded-xl bg-[#2878E5] text-white font-bold text-sm"
                >
                  Hoàn thành Part 2 → Sang Part 3
                </button>
              )}
            </div>
          </div>
        )}

        {mockStage === 'part3' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm max-w-2xl mx-auto">
            <div className="text-xs font-bold text-[#28B77A] uppercase mb-2">
              PART 3: TWO-WAY DISCUSSION • CÂU {mockStepIdx + 1} / {mockData.part3.length}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#202B3C] mb-4">
              Examiner: "{mockData.part3[mockStepIdx]}"
            </h3>
            <textarea
              value={mockTranscripts.part3}
              onChange={e => setMockTranscripts(prev => ({ ...prev, part3: e.target.value }))}
              placeholder="Lập luận quan điểm Part 3 của bạn..."
              className="w-full h-28 rounded-xl border border-slate-200 p-3 text-sm mb-4 focus:outline-none focus:border-[#28B77A]"
            />
            <div className="flex justify-end">
              <button
                onClick={() => {
                  if (mockStepIdx < mockData.part3.length - 1) setMockStepIdx(mockStepIdx + 1);
                  else {
                    setProgress(prev => ({
                      ...prev,
                      mockHistory: [...prev.mockHistory, { date: new Date().toLocaleDateString(), duration: mockSeconds }]
                    }));
                    setMockStage('report');
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-[#28B77A] text-white font-bold text-sm"
              >
                {mockStepIdx < mockData.part3.length - 1 ? 'Câu hỏi tiếp theo' : 'Kết thúc bài thi & Xem đánh giá'}
              </button>
            </div>
          </div>
        )}

        {mockStage === 'report' && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-6 border border-emerald-200 shadow-sm">
              <div className="flex items-center gap-2 text-[#28B77A] font-extrabold text-sm mb-1">
                <CheckCircle2 className="w-5 h-5" /> HOÀN THÀNH FULL MOCK TEST ({formatSecs(mockSeconds)})
              </div>
              <h3 className="text-xl font-extrabold text-[#202B3C] mb-2">Đánh giá & Đối chiếu bài mẫu</h3>
              <p className="text-xs text-slate-500 mb-4">
                Lưu ý: Đây là công cụ tự đối chiếu tham khảo theo 4 tiêu chí IELTS Speaking, không thay thế điểm chấm chính thức của hội đồng thi.
              </p>
              <button
                onClick={() => setMockStage('intro')}
                className="px-4 py-2 rounded-xl bg-[#2878E5] text-white text-xs font-bold"
              >
                Thi lại một lượt mới
              </button>
            </div>
            <BandAnswerCard questionItem={mockData.part2} />
          </div>
        )}
      </div>
    );
  };

  const renderAICoach = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#202B3C]">AI Speaking Coach & Answer Upgrader</h2>
        <p className="text-sm text-slate-600 mt-1">
          Nhập câu trả lời tiếng Anh của bạn để phân tích từ vựng lặp, cấu trúc câu và nhận 2 phiên bản nâng cấp lên Band 7.0 & Band 8.0 (giữ nguyên ý tưởng gốc).
        </p>
      </div>

      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Câu hỏi luyện tập:</label>
          <input
            type="text"
            value={coachQuestion}
            onChange={e => setCoachQuestion(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Câu trả lời của bạn (Transcript tiếng Anh):</label>
          <textarea
            value={coachInput}
            onChange={e => setCoachInput(e.target.value)}
            rows={4}
            placeholder="Ví dụ: I think AI is very good for education because it helps students learn faster, but teachers are still very important..."
            className="w-full rounded-xl border border-slate-200 p-3.5 text-sm focus:outline-none focus:border-[#2878E5]"
          />
        </div>
        <button
          onClick={analyzeWithCoach}
          className="px-5 py-2.5 rounded-xl bg-[#2878E5] hover:bg-blue-600 text-white font-bold text-sm flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" /> Phân tích & Nâng cấp câu trả lời
        </button>

        {coachResult && (
          <div className="mt-5 pt-5 border-t border-slate-100 space-y-4">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
              <strong>Lưu ý minh bạch:</strong> Phân tích dưới đây dựa trên văn bản (transcript) nên chưa thể đánh giá tiêu chí Pronunciation. Điểm ước lượng chỉ mang tính chất luyện tập tham khảo.
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[#F7F9FC] border border-slate-200">
                <div className="text-xs text-slate-500">Fluency (Độ phát triển ý)</div>
                <div className="text-xl font-extrabold text-[#2878E5]">~{coachResult.estFluency}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F9FC] border border-slate-200">
                <div className="text-xs text-slate-500">Lexical Resource</div>
                <div className="text-xl font-extrabold text-[#FF923D]">~{coachResult.estLexical}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F9FC] border border-slate-200">
                <div className="text-xs text-slate-500">Grammar Range</div>
                <div className="text-xl font-extrabold text-[#28B77A]">~{coachResult.estGrammar}</div>
              </div>
            </div>

            {coachResult.basicWords.length > 0 && (
              <div className="text-xs sm:text-sm text-[#F05D62] bg-red-50 p-3 rounded-xl">
                <strong>Từ vựng cơ bản nên nâng cấp:</strong> {coachResult.basicWords.join(', ')}
              </div>
            )}

            <div className="p-4 rounded-xl bg-[#EAF3FF]/60 border border-blue-200">
              <div className="text-xs font-extrabold text-[#2878E5] mb-1">PHIÊN BẢN NÂNG CẤP BAND 7.0:</div>
              <p className="text-sm text-slate-800">{coachResult.band7Upgrade}</p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <div className="text-xs font-extrabold text-[#28B77A] mb-1">PHIÊN BẢN NÂNG CẤP BAND 8.0:</div>
              <p className="text-sm text-slate-800 font-medium">{coachResult.band8Upgrade}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderStrategies = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#202B3C]">Exam Strategy & Survival Library</h2>
        <p className="text-sm text-slate-600 mt-1">Cách xử lý bình tĩnh và tự nhiên trước mọi tình huống bất ngờ trong phòng thi.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EXAM_STRATEGIES.map(st => (
          <div key={st.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-[#FF923D] uppercase">Tình huống thực tế</span>
              <h3 className="text-base font-extrabold text-[#202B3C] mt-1 mb-2">{st.situation}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-3">{st.solution}</p>
              <div className="p-3 rounded-xl bg-[#EAF3FF]/60 border border-blue-100 text-sm text-[#202B3C] font-medium mb-2">
                "{st.en}"
              </div>
              <p className="text-xs text-slate-500 italic mb-3">Dịch: {st.vi}</p>
            </div>
            <div className="text-xs text-[#F05D62] bg-red-50/80 p-2.5 rounded-lg">
              <strong>Tránh:</strong> {st.avoid}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#202B3C]">Four-Criterion Self-Assessment & Analytics</h2>
        <p className="text-sm text-slate-600 mt-1">Điều chỉnh thanh trượt theo mức độ tự tin thực tế của bạn để hệ thống đề xuất trọng tâm luyện tập.</p>
      </div>

      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-5">
        {[
          { key: 'fluency', label: 'Fluency and Coherence (Độ trôi chảy & Mạch lạc)' },
          { key: 'lexical', label: 'Lexical Resource (Vốn từ vựng & Collocations)' },
          { key: 'grammar', label: 'Grammatical Range and Accuracy (Ngữ pháp)' },
          { key: 'pronunciation', label: 'Pronunciation (Phát âm, Trọng âm & Ngữ điệu)' }
        ].map(item => (
          <div key={item.key} className="p-4 rounded-xl bg-[#F7F9FC] border border-slate-200/70">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-sm text-[#202B3C]">{item.label}</span>
              <span className="px-3 py-1 rounded-lg bg-[#2878E5] text-white font-extrabold text-sm">
                Band {progress.selfScores[item.key].toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min="4.0"
              max="9.0"
              step="0.5"
              value={progress.selfScores[item.key]}
              onChange={e =>
                setProgress(prev => ({
                  ...prev,
                  selfScores: { ...prev.selfScores, [item.key]: parseFloat(e.target.value) }
                }))
              }
              className="w-full accent-[#2878E5] cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );

  // ============================================================================
  // 5. BỐ CỤC TỔNG THỂ MOBILE-FIRST + NÚT FOCUS MODE (MODULE 32)
  // ============================================================================

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#202B3C] font-sans flex flex-col lg:flex-row">
      {/* MOBILE HEADER (Luôn gọn gàng, có nút Focus Mode nổi bật) */}
      <header className="lg:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3.5 py-2.5 flex items-center justify-between gap-2">
        {!focusMode ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 text-slate-700"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="font-extrabold text-sm text-[#2878E5] tracking-tight">
              IELTS 8.0 <span className="text-[#202B3C]">30D</span>
            </div>
          </div>
        ) : (
          <div className="text-xs font-extrabold text-[#2878E5] truncate">
            CHẾ ĐỘ TẬP TRUNG • DAY {selectedDay}
          </div>
        )}

        {/* NÚT NỔI FOCUS MODE THEO MODULE 32 */}
        <button
          onClick={() => { setFocusMode(!focusMode); setMobileMenuOpen(false); }}
          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition-all ${
            focusMode
              ? 'bg-[#2878E5] text-white'
              : 'bg-orange-50 text-[#FF923D] border border-[#FF923D]/40'
          }`}
        >
          {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          <span>{focusMode ? 'SHOW MENU – HIỆN MENU' : 'FOCUS MODE – ẨN KHÁC'}</span>
        </button>
      </header>

      {/* MOBILE DRAWER NAVIGATION */}
      {mobileMenuOpen && !focusMode && (
        <div className="lg:hidden fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs pt-14" onClick={() => setMobileMenuOpen(false)}>
          <nav
            onClick={e => e.stopPropagation()}
            className="bg-white w-72 h-full p-4 overflow-y-auto space-y-1 shadow-xl"
          >
            {navItems.map(item => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    active ? 'bg-[#2878E5] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* DESKTOP SIDEBAR (Ẩn hoàn toàn khi bật Focus Mode) */}
      {!focusMode && (
        <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:shrink-0 bg-white border-r border-slate-200/80 p-4 sticky top-0 h-screen overflow-y-auto">
          <div className="flex items-center gap-2.5 px-2 mb-6">
            <div className="w-9 h-9 rounded-xl bg-[#2878E5] text-white flex items-center justify-center font-black text-base shadow-sm">
              8.0
            </div>
            <div>
              <div className="font-extrabold text-sm text-[#202B3C] leading-tight">IELTS MASTERCLASS</div>
              <div className="text-[11px] font-semibold text-[#FF923D]">30 DAYS CHALLENGE</div>
            </div>
          </div>

          <nav className="space-y-1 flex-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    active ? 'bg-[#2878E5] text-white shadow-sm' : 'text-slate-600 hover:bg-[#EAF3FF]/60 hover:text-[#2878E5]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-100">
            <div className="bg-[#F7F9FC] p-3 rounded-xl text-xs">
              <div className="flex justify-between font-bold mb-1">
                <span>Tiến độ tổng</span>
                <span className="text-[#2878E5]">{completionPct}%</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-[#28B77A] rounded-full" style={{ width: `${completionPct}%` }} />
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 min-w-0">
        {/* Desktop Focus Mode Floating Bar */}
        <div className="hidden lg:flex items-center justify-end px-8 pt-5">
          <button
            onClick={() => setFocusMode(!focusMode)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border transition-all ${
              focusMode
                ? 'bg-[#2878E5] text-white border-[#2878E5] shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:border-[#2878E5] hover:text-[#2878E5]'
            }`}
          >
            {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{focusMode ? 'SHOW MENU – HIỆN MENU' : 'FOCUS MODE – ẨN TẤT CẢ NỘI DUNG KHÁC'}</span>
          </button>
        </div>

        <div className={`mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 ${focusMode ? 'max-w-3xl' : 'max-w-5xl'}`}>
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'roadmap' && renderRoadmap()}
          {activeTab === 'lesson' && renderDailyLesson()}
          {activeTab === 'part1' &&
            renderPartPractice(
              'part1',
              'Part 1 Practice Engine – Introduction & Interview',
              'Luyện phản xạ tự nhiên 2–4 câu với bài mẫu Band 6.0, 7.0, 8.0 và nút Ẩn/Hiện bản dịch tiếng Việt.'
            )}
          {activeTab === 'part2' &&
            renderPartPractice(
              'part2',
              'Part 2 Cue Card Studio – Individual Long Turn',
              'Bấm giờ 1 phút chuẩn bị + 2 phút nói liên tục kèm bài mẫu chi tiết và bản dịch đối chiếu.'
            )}
          {activeTab === 'part3' &&
            renderPartPractice(
              'part3',
              'Part 3 Discussion Lab – Abstract & Critical Thinking',
              'Phát triển tư duy lập luận xã hội với các công thức PREP, Compare & Contrast và Cause-Effect-Solution.'
            )}
          {activeTab === 'vocab' && renderVocabBank()}
          {activeTab === 'grammar' && renderGrammar()}
          {activeTab === 'pronunciation' && renderPronunciation()}
          {activeTab === 'mock' && renderMockTest()}
          {activeTab === 'coach' && renderAICoach()}
          {activeTab === 'strategies' && renderStrategies()}
          {activeTab === 'analytics' && renderAnalytics()}
        </div>
      </main>
    </div>
  );
}