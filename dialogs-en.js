/* =========================================================
   محادثات إنجليزية إضافية — تغطي كل مجالات الحياة
   c = التصنيف ، lines: [who, text, ar, grammarNote?]  (A = الطرف الآخر، Y = أنت)
   ========================================================= */
const EN_CATS = [
  ["social","👋 التعارف والحياة الاجتماعية"],
  ["self","🙋 الحديث عن نفسك"],
  ["food","🍽 المقاهي والمطاعم"],
  ["travel","✈️ السفر والمطار"],
  ["hotel","🏨 الفندق"],
  ["transport","🚕 المواصلات والطرق"],
  ["shop","🛍 التسوق"],
  ["study","🎓 الدراسة والجامعة"],
  ["work","💼 العمل والوظيفة"],
  ["health","🏥 الصحة"],
  ["home","🏠 السكن"],
  ["services","🏦 البنك والخدمات"],
  ["emergency","🚨 الطوارئ والمشاكل"],
  ["opinions","💬 الآراء والمشاعر"],
  ["free","🎉 الترفيه والمناسبات"]
];

/* تصنيف المحادثات الأصلية */
const EN_OLD_CATS = { intro:"social", coffee:"food", dir:"transport", job:"work", doc:"health", small:"work" };

const EN_DIALOGS = [
/* ---------- التعارف ---------- */
{ id:"party", c:"social", t:"في حفلة", ar:"بدء حديث مع شخص لا تعرفه",
  lines:[
    ["A","Hi, I don't think we've been introduced. I'm Mark.","هاي، لا أظن أننا تعارفنا. أنا مارك.","we've been introduced: مضارع تام مبني للمجهول."],
    ["Y","Hi Mark, I'm Omar. How do you know the host?","هاي مارك، أنا عمر. كيف تعرف صاحب الحفلة؟","host: الـ h تُلفظ، والـ st بدون حركة بينهما."],
    ["A","We used to work together. What about you?","كنا نعمل معاً سابقاً. وأنت؟","used to + فعل = عادة في الماضي لم تعد موجودة."],
    ["Y","She's my neighbor. We live in the same building.","هي جارتي. نسكن في نفس البناية.","neighbor: الـ gh صامتة = NAY-bər."],
    ["A","Oh nice. Do you come to these parties often?","جميل. هل تأتي لهذه الحفلات كثيراً؟","often: الـ t غالباً صامتة."],
    ["Y","Not really, but I'm glad I came tonight.","ليس كثيراً، لكني سعيد أني أتيت الليلة.","came: ماضي come (غير منتظم)."],
    ["A","Me too. Can I get you something to drink?","وأنا أيضاً. هل أحضر لك شيئاً لتشربه؟"],
    ["Y","Sure, some orange juice would be great, thanks.","أكيد، بعض عصير البرتقال سيكون رائعاً، شكراً.","would be great = سيكون رائعاً (رد مهذب)."]
  ]},
{ id:"neighbor", c:"social", t:"الجار الجديد", ar:"التعرف على جارك",
  lines:[
    ["Y","Hello! I just moved in next door. I'm Ahmad.","مرحبا! انتقلت للتو للبيت المجاور. أنا أحمد.","moved in = انتقل للسكن. just مع الماضي = للتو."],
    ["A","Welcome to the neighborhood! I'm Linda.","أهلاً بك في الحي! أنا ليندا."],
    ["Y","Thanks! How long have you lived here?","شكراً! منذ متى تعيشين هنا؟","How long have you lived = سؤال بالمضارع التام عن المدة."],
    ["A","Almost ten years. It's a really quiet area.","تقريباً عشر سنوات. إنها منطقة هادئة جداً.","quiet (هادئ) = KWAI-ət ، تختلف عن quite."],
    ["Y","That's good to hear. Is there a supermarket nearby?","جميل أن أسمع ذلك. هل يوجد سوبرماركت قريب؟","Is there...? = هل يوجد؟"],
    ["A","Yes, there's one just around the corner.","نعم، يوجد واحد عند الزاوية تماماً."],
    ["Y","Great. If you ever need anything, just knock on my door.","ممتاز. إذا احتجت أي شيء، فقط اطرقي بابي.","knock: الـ k صامتة = nok."],
    ["A","That's very kind of you. Same here!","هذا لطف منك. وأنا كذلك!"]
  ]},
{ id:"plans", c:"social", t:"ترتيب خروجة مع صديق", ar:"اقتراح خطة لنهاية الأسبوع",
  lines:[
    ["Y","Hey, are you doing anything this weekend?","هاي، هل عندك شيء هذا الأسبوع؟","المضارع المستمر للخطط المستقبلية المرتبة."],
    ["A","Nothing special. Why, what's up?","لا شيء مميز. لماذا، ما الأمر؟"],
    ["Y","How about going to the beach on Saturday?","ما رأيك أن نذهب للشاطئ يوم السبت؟","How about + فعل ing = ما رأيك أن..."],
    ["A","Sounds fun! What time should we leave?","يبدو ممتعاً! متى يجب أن ننطلق؟"],
    ["Y","Let's leave early, around eight, to avoid the traffic.","لننطلق باكراً، حوالي الثامنة، لنتجنب الزحمة.","Let's = Let us. leave بحركة طويلة."],
    ["A","Okay. Should I bring anything?","حسناً. هل أحضر شيئاً؟"],
    ["Y","Maybe some snacks. I'll bring the drinks.","ربما بعض الوجبات الخفيفة. سأحضر أنا المشروبات.","I'll = I will لقرار لحظي."],
    ["A","Perfect. See you on Saturday!","ممتاز. أراك السبت!"]
  ]},
{ id:"catchup", c:"social", t:"لقاء صديق قديم", ar:"ما الجديد منذ آخر مرة؟",
  lines:[
    ["A","Oh my God, is that you? I haven't seen you in ages!","يا إلهي، هل هذا أنت؟ لم أرك منذ زمن!","haven't seen ... in ages = منذ زمن طويل (مضارع تام)."],
    ["Y","I know! It's been at least five years. How have you been?","أعرف! مرت خمس سنوات على الأقل. كيف كانت أحوالك؟","How have you been? = كيف حالك طوال هذه الفترة."],
    ["A","Pretty good! I got married and moved to London.","جيد جداً! تزوجت وانتقلت إلى لندن.","got married = تزوج."],
    ["Y","Congratulations! That's amazing news.","مبروك! هذا خبر رائع.","Congratulations: النبر على RA."],
    ["A","Thanks! And what have you been up to?","شكراً! وأنت ماذا كنت تفعل؟","What have you been up to? = ماذا كنت تفعل مؤخراً."],
    ["Y","I've been working in Germany and learning German.","كنت أعمل في ألمانيا وأتعلم الألمانية.","مضارع تام مستمر: have been + ing لنشاط مستمر حتى الآن."],
    ["A","Wow, that's impressive. We should catch up properly.","واو، هذا مبهر. يجب أن نجلس ونتحدث بشكل حقيقي.","catch up = نتبادل الأخبار."],
    ["Y","Definitely. Let me give you my number.","بالتأكيد. دعني أعطيك رقمي."]
  ]},

/* ---------- عن نفسك ---------- */
{ id:"aboutme", c:"self", t:"حدثني عن نفسك", ar:"تقديم نفسك بالتفصيل",
  lines:[
    ["A","So, tell me a bit about yourself.","إذن، أخبرني قليلاً عن نفسك."],
    ["Y","Well, I'm thirty years old and I was born in Deir ez-Zor.","حسناً، عمري ثلاثون سنة وولدت في دير الزور.","I was born (وليس I born) = وُلدت. thirty بالثاء."],
    ["A","And what brought you here?","وما الذي جاء بك إلى هنا؟"],
    ["Y","I moved here for work about four years ago.","انتقلت إلى هنا للعمل منذ حوالي أربع سنوات.","ago مع الماضي البسيط: four years ago."],
    ["A","What do you like to do in your free time?","ماذا تحب أن تفعل في وقت فراغك؟"],
    ["Y","I love reading, cooking, and playing football with friends.","أحب القراءة والطبخ ولعب كرة القدم مع الأصدقاء.","love + ing للهوايات."],
    ["A","How would you describe yourself in three words?","كيف تصف نفسك بثلاث كلمات؟"],
    ["Y","I'd say I'm curious, hardworking, and friendly.","أقول إني فضولي، مجتهد، وودود.","I'd say = أستطيع القول (تخفيف لطيف)."]
  ]},
{ id:"family", c:"self", t:"العائلة", ar:"الحديث عن عائلتك",
  lines:[
    ["A","Do you have a big family?","هل عائلتك كبيرة؟"],
    ["Y","Yes, I have two brothers and three sisters.","نعم، عندي أخوان وثلاث أخوات.","brothers: ð في الوسط (ذ)."],
    ["A","Wow! Are you the oldest?","واو! هل أنت الأكبر؟","the oldest = صيغة التفضيل العليا."],
    ["Y","No, I'm the youngest. My oldest brother is a doctor.","لا، أنا الأصغر. أخي الأكبر طبيب."],
    ["A","Do they all live near you?","هل كلهم يعيشون قربك؟"],
    ["Y","No, most of them still live back home with my parents.","لا، أغلبهم ما زالوا يعيشون في البلد مع أهلي.","most of them = أغلبهم. parents = الوالدان (وليس الأقارب)."],
    ["A","You must miss them a lot.","لا بد أنك تشتاق لهم كثيراً.","must هنا = استنتاج (لا بد أن)."],
    ["Y","I do. We video call every weekend.","نعم. نتصل بالفيديو كل نهاية أسبوع.","I do = تأكيد بدل تكرار الفعل."]
  ]},
{ id:"hobbies", c:"self", t:"الهوايات", ar:"ماذا تحب أن تفعل؟",
  lines:[
    ["A","What are you into these days?","بماذا أنت مهتم هذه الأيام؟","be into something = مهتم/مغرم بشيء."],
    ["Y","I've recently gotten into photography.","بدأت مؤخراً أهتم بالتصوير.","photography = fə-TOG-rə-fee (النبر على TOG)."],
    ["A","Cool! What kind of photos do you take?","رائع! ما نوع الصور التي تلتقطها؟","take photos (وليس make photos)."],
    ["Y","Mostly nature and street photography.","غالباً الطبيعة وتصوير الشارع."],
    ["A","How often do you go out shooting?","كم مرة تخرج للتصوير؟","How often = كم مرة (تكرار)."],
    ["Y","Usually twice a week, early in the morning.","عادة مرتين في الأسبوع، صباحاً باكراً.","twice = مرتين، once = مرة."],
    ["A","I'd love to see some of your pictures.","أحب أن أرى بعض صورك."],
    ["Y","Sure, I'll show you my Instagram.","أكيد، سأريك حسابي على إنستغرام."]
  ]},
{ id:"goals", c:"self", t:"الأحلام والأهداف", ar:"خططك للمستقبل",
  lines:[
    ["A","Where do you see yourself in five years?","أين ترى نفسك بعد خمس سنوات؟"],
    ["Y","I hope I'll have my own business by then.","أتمنى أن يكون لدي مشروعي الخاص بحلول ذلك الوقت.","by then = بحلول ذلك الوقت."],
    ["A","What kind of business?","أي نوع من المشاريع؟"],
    ["Y","Something in online education. I'm passionate about teaching.","شيء في التعليم عبر الإنترنت. أنا شغوف بالتعليم.","passionate about = شغوف بـ."],
    ["A","That's a great goal. What's stopping you now?","هدف رائع. ما الذي يمنعك الآن؟"],
    ["Y","I need more experience and to improve my English first.","أحتاج خبرة أكثر وأن أحسن إنجليزيتي أولاً."],
    ["A","Well, if you keep practicing, you'll get there.","حسناً، إذا واصلت التدريب ستصل.","keep + ing = يواصل. شرط أول: if + مضارع، will."],
    ["Y","Thanks, I'm going to work hard for it.","شكراً، سأعمل بجد من أجله.","going to = نية وخطة مسبقة."]
  ]},
{ id:"routine", c:"self", t:"يومك العادي", ar:"وصف روتينك اليومي",
  lines:[
    ["A","What does a typical day look like for you?","كيف يبدو يومك العادي؟","typical = TIP-i-kəl."],
    ["Y","I usually wake up at six and go for a run.","عادة أستيقظ الساعة السادسة وأذهب للجري.","usually + مضارع بسيط للروتين."],
    ["A","That's early! Then what?","هذا باكر! ثم ماذا؟"],
    ["Y","I have breakfast, take a shower, and leave for work at eight.","أفطر وأستحم وأخرج للعمل الساعة الثامنة.","have breakfast / take a shower: تعابير ثابتة."],
    ["A","When do you finish work?","متى تنهي العمل؟"],
    ["Y","Around five. After that, I study English for an hour.","حوالي الخامسة. بعدها أدرس الإنجليزية لساعة.","hour: الـ h صامتة = an hour."],
    ["A","And in the evening?","وفي المساء؟"],
    ["Y","I cook dinner, watch something, and go to bed by eleven.","أطبخ العشاء، أشاهد شيئاً، وأنام قبل الحادية عشرة.","by eleven = قبل/بحلول الحادية عشرة."]
  ]},

/* ---------- المقاهي والمطاعم ---------- */
{ id:"restaurant", c:"food", t:"في المطعم: الطلب", ar:"من الحجز حتى الطلب",
  lines:[
    ["A","Good evening. Do you have a reservation?","مساء الخير. هل لديك حجز؟","reservation = rez-ər-VAY-shən."],
    ["Y","Yes, a table for two under the name Ali.","نعم، طاولة لشخصين باسم علي.","under the name = باسم."],
    ["A","Right this way, please. Here are your menus.","من هنا من فضلك. هذه قوائم الطعام."],
    ["Y","Thank you. What do you recommend?","شكراً. بماذا تنصح؟","recommend = rek-ə-MEND."],
    ["A","The grilled salmon is very popular tonight.","السلمون المشوي مطلوب جداً الليلة.","salmon: الـ l صامتة = SAM-ən."],
    ["Y","Sounds good. I'll have the salmon with a side salad.","يبدو جيداً. سآخذ السلمون مع سلطة جانبية.","I'll have = سآخذ (طريقة الطلب الطبيعية)."],
    ["A","And to drink?","وللشرب؟"],
    ["Y","Just sparkling water, please. No ice.","فقط ماء غازي من فضلك. بدون ثلج."]
  ]},
{ id:"bill", c:"food", t:"في المطعم: الشكوى والحساب", ar:"مشكلة في الطلب ثم الدفع",
  lines:[
    ["Y","Excuse me, I think there's been a mistake with my order.","عفواً، أظن أن هناك خطأ في طلبي.","there's been = there has been."],
    ["A","Oh, I'm sorry. What's the problem?","أوه، آسف. ما المشكلة؟"],
    ["Y","I asked for chicken, but this is beef.","طلبت دجاجاً، لكن هذا لحم بقر.","asked = /t/ في النهاية: «آسكت»."],
    ["A","I do apologize. I'll change it right away.","أعتذر جداً. سأغيره فوراً.","I do apologize: do للتوكيد."],
    ["Y","Thank you. Could we also get the bill, please?","شكراً. وهل يمكننا الحصول على الحساب أيضاً؟","the bill (بريطاني) = the check (أمريكي)."],
    ["A","Of course. Will you be paying together or separately?","طبعاً. هل ستدفعون معاً أم كلٌّ على حدة؟"],
    ["Y","Together, please. Is service included?","معاً من فضلك. هل الخدمة مشمولة؟","included = in-KLOO-did (/ɪd/ بعد d)."],
    ["A","No, it isn't. But the chicken is on the house.","لا. لكن الدجاج على حساب المطعم.","on the house = مجاناً من المحل."]
  ]},
{ id:"fastfood", c:"food", t:"مطعم وجبات سريعة", ar:"طلب سريع وتعديلات",
  lines:[
    ["A","Hi, what can I get for you?","هاي، ماذا أحضر لك؟"],
    ["Y","Can I get a cheeseburger meal, please?","هل يمكنني أخذ وجبة تشيزبرغر من فضلك؟"],
    ["A","Sure. What size would you like?","أكيد. أي حجم تريد؟"],
    ["Y","Medium, please. And can you make it without onions?","وسط من فضلك. وهل يمكن أن تجعلها بدون بصل؟","without = with-OUT (ð في البداية)."],
    ["A","No problem. Which drink would you like?","لا مشكلة. أي مشروب تريد؟"],
    ["Y","A lemonade with less ice, please.","ليموناضة مع ثلج أقل من فضلك.","less = أقل (مع غير المعدود)."],
    ["A","Is that for here or to take away?","هنا أم سفري؟"],
    ["Y","For here. Can I also get some extra ketchup?","هنا. وهل يمكنني أخذ كاتشب إضافي؟"]
  ]},
{ id:"coffee2", c:"food", t:"قهوة مع زميل", ar:"دعوة على قهوة",
  lines:[
    ["Y","I'm going to grab a coffee. Do you want to come?","سأشتري قهوة. هل تريد أن تأتي؟","grab a coffee = يأخذ قهوة بسرعة (عامية لطيفة)."],
    ["A","Sure, I could use a break.","أكيد، أحتاج استراحة.","I could use = أحتاج (تعبير طبيعي)."],
    ["Y","What are you having? It's on me.","ماذا ستشرب؟ على حسابي.","It's on me = أنا أدفع."],
    ["A","That's so nice of you! A flat white, please.","لطف منك! فلات وايت من فضلك."],
    ["Y","Two flat whites, one with oat milk, please.","اثنان فلات وايت، واحد بحليب الشوفان من فضلك.","oat milk = حليب الشوفان."],
    ["A","Thanks. Next time it's my turn.","شكراً. المرة القادمة دوري.","it's my turn = دوري."],
    ["Y","Deal! Let's sit by the window.","اتفقنا! لنجلس قرب النافذة.","Deal! = اتفقنا."]
  ]},

/* ---------- السفر ---------- */
{ id:"checkin", c:"travel", t:"تسجيل الدخول في المطار", ar:"Check-in وتسليم الحقائب",
  lines:[
    ["A","Good morning. Where are you flying to today?","صباح الخير. إلى أين تسافر اليوم؟","flying to: الـ to في آخر السؤال."],
    ["Y","To London. Here's my passport and ticket.","إلى لندن. هذا جوازي وتذكرتي.","passport: P انفجارية في البداية والوسط."],
    ["A","Thank you. Do you have any bags to check in?","شكراً. هل لديك حقائب للشحن؟"],
    ["Y","Yes, just one suitcase. And this is my carry-on.","نعم، حقيبة واحدة فقط. وهذه حقيبة اليد.","suitcase = SOOT-kays. carry-on = حقيبة المقصورة."],
    ["A","Please put it on the scale. Would you like a window or an aisle seat?","ضعها على الميزان من فضلك. تريد مقعد نافذة أم ممر؟","aisle: الـ s صامتة = AIL."],
    ["Y","A window seat, please. Is the flight on time?","مقعد نافذة من فضلك. هل الرحلة في موعدها؟"],
    ["A","Yes. Boarding starts at nine thirty at gate twelve.","نعم. الصعود يبدأ الساعة التاسعة والنصف من البوابة 12."],
    ["Y","Great, thank you very much.","ممتاز، شكراً جزيلاً."]
  ]},
{ id:"passport", c:"travel", t:"مراقبة الجوازات", ar:"أسئلة ضابط الهجرة",
  lines:[
    ["A","What's the purpose of your visit?","ما هدف زيارتك؟","purpose = PUR-pəs."],
    ["Y","I'm here on vacation.","أنا هنا في عطلة.","on vacation / on business."],
    ["A","How long are you planning to stay?","كم تنوي أن تبقى؟"],
    ["Y","Two weeks. I'm flying back on the fifteenth.","أسبوعين. سأعود يوم 15.","fifteenth: ث في الآخر. المضارع المستمر لخطة ثابتة."],
    ["A","Where will you be staying?","أين ستقيم؟"],
    ["Y","At the Park Hotel in the city center.","في فندق بارك في وسط المدينة."],
    ["A","Do you have anything to declare?","هل لديك شيء للتصريح عنه؟","declare = تصريح جمركي."],
    ["Y","No, nothing.","لا، لا شيء."],
    ["A","Enjoy your stay.","استمتع بإقامتك."]
  ]},
{ id:"plane", c:"travel", t:"على متن الطائرة", ar:"طلبات من المضيف",
  lines:[
    ["Y","Excuse me, I think you're in my seat. I'm in twelve A.","عفواً، أظن أنك في مقعدي. مقعدي 12A."],
    ["A","Oh, sorry! My mistake.","أوه، آسف! خطئي."],
    ["Y","No worries. Could you help me put my bag in the overhead bin?","لا مشكلة. هل تساعدني بوضع حقيبتي في الخزانة العلوية؟","No worries = لا مشكلة."],
    ["A","Sure, here you go.","أكيد، تفضل."],
    ["Y","Excuse me, could I have a blanket, please?","عفواً، هل يمكنني الحصول على بطانية؟","blanket: B مجهورة."],
    ["A","Of course. Would you like chicken or pasta for dinner?","طبعاً. تريد دجاجاً أم معكرونة للعشاء؟"],
    ["Y","Pasta, please. And a glass of water.","معكرونة من فضلك. وكأس ماء."],
    ["A","Please fasten your seatbelt. We're expecting some turbulence.","اربط حزام الأمان من فضلك. نتوقع بعض المطبات.","fasten: الـ t صامتة = FA-sən."]
  ]},
{ id:"lostbag", c:"travel", t:"ضياع الحقيبة", ar:"الإبلاغ عن حقيبة مفقودة",
  lines:[
    ["Y","Hi, my suitcase didn't arrive on the belt.","هاي، حقيبتي لم تصل على السير.","didn't + المصدر: didn't arrive."],
    ["A","I'm sorry to hear that. Can I see your baggage tag?","آسف لسماع ذلك. هل أرى رقم الحقيبة؟"],
    ["Y","Here it is. I flew in from Istanbul.","تفضل. أتيت من إسطنبول.","flew: ماضي fly."],
    ["A","Can you describe the bag?","هل يمكنك وصف الحقيبة؟"],
    ["Y","It's a large black suitcase with a red ribbon on the handle.","حقيبة سوداء كبيرة عليها شريط أحمر على المقبض.","ترتيب الصفات: large black (الحجم ثم اللون)."],
    ["A","It looks like it's still in Istanbul. It'll arrive tomorrow.","يبدو أنها ما زالت في إسطنبول. ستصل غداً."],
    ["Y","Can you deliver it to my hotel?","هل يمكنكم إيصالها إلى فندقي؟","deliver: V مجهورة."],
    ["A","Yes, just fill out this form with your address.","نعم، فقط املأ هذا النموذج بعنوانك.","fill out = يملأ استمارة."]
  ]},
{ id:"tourist", c:"travel", t:"في مكتب السياحة", ar:"السؤال عن الأماكن السياحية",
  lines:[
    ["Y","Hi, what are the must-see places in the city?","هاي، ما الأماكن التي يجب رؤيتها في المدينة؟","must-see = لا بد من رؤيته."],
    ["A","You should definitely visit the old town and the castle.","يجب حتماً أن تزور البلدة القديمة والقلعة.","castle: الـ t صامتة = KA-səl."],
    ["Y","How much is the entrance fee for the castle?","كم رسوم دخول القلعة؟"],
    ["A","It's fifteen euros, but it's free on Sundays.","خمسة عشر يورو، لكنها مجانية أيام الأحد."],
    ["Y","Are there any guided tours in English?","هل توجد جولات مع مرشد بالإنجليزية؟","guided: الـ u صامتة = GAI-did."],
    ["A","Yes, every day at ten and two.","نعم، كل يوم الساعة العاشرة والثانية."],
    ["Y","Could I have a map of the city, please?","هل يمكنني أخذ خريطة للمدينة؟"],
    ["A","Here you go. Have a wonderful day!","تفضل. يوماً رائعاً!"]
  ]},

/* ---------- الفندق ---------- */
{ id:"hotelin", c:"hotel", t:"تسجيل الدخول في الفندق", ar:"Check-in",
  lines:[
    ["Y","Hi, I have a reservation under Hassan.","هاي، لدي حجز باسم حسن."],
    ["A","Welcome! Can I see your ID, please?","أهلاً! هل أرى هويتك من فضلك؟"],
    ["Y","Sure. Is breakfast included?","أكيد. هل الفطور مشمول؟"],
    ["A","Yes, it's served from seven to ten in the restaurant.","نعم، يُقدَّم من السابعة حتى العاشرة في المطعم.","it's served = مبني للمجهول."],
    ["Y","What's the Wi-Fi password?","ما كلمة سر الواي فاي؟","Wi-Fi = WAI-fai."],
    ["A","It's on the card with your room key. You're in room 305.","على البطاقة مع مفتاح غرفتك. غرفتك 305.","305 = three oh five."],
    ["Y","What time is check-out?","متى موعد المغادرة؟"],
    ["A","At eleven. Enjoy your stay!","الساعة الحادية عشرة. استمتع بإقامتك!"]
  ]},
{ id:"hotelprob", c:"hotel", t:"مشكلة في الغرفة", ar:"تقديم شكوى بأدب",
  lines:[
    ["Y","Hi, I'm calling from room 305. There's a problem with the air conditioning.","هاي، أتصل من الغرفة 305. هناك مشكلة في المكيف."],
    ["A","I'm sorry. What seems to be the problem?","آسف. ما المشكلة؟"],
    ["Y","It's not working, and the room is really hot.","لا يعمل، والغرفة حارة جداً.","It's not working = معطل."],
    ["A","I'll send someone up right away.","سأرسل أحداً فوراً.","send someone up = يرسل أحداً للأعلى."],
    ["Y","Also, could I get some extra towels?","وأيضاً، هل يمكنني الحصول على مناشف إضافية؟","towels = TAU-əlz."],
    ["A","Of course. Anything else?","طبعاً. شيء آخر؟"],
    ["Y","If it can't be fixed, could I change rooms?","إذا لم يمكن إصلاحه، هل يمكنني تغيير الغرفة؟","can't be fixed = مبني للمجهول مع can."],
    ["A","Absolutely. We'll move you to a better room if needed.","بالتأكيد. سننقلك لغرفة أفضل إذا لزم."]
  ]},
{ id:"hotelbook", c:"hotel", t:"حجز فندق بالهاتف", ar:"الحجز والاستفسار",
  lines:[
    ["A","Grand Hotel, how may I help you?","فندق غراند، كيف أساعدك؟"],
    ["Y","Hi, I'd like to book a double room for three nights.","هاي، أود حجز غرفة مزدوجة لثلاث ليال.","book = يحجز. double: B في الآخر."],
    ["A","For which dates?","لأي تواريخ؟"],
    ["Y","From the twentieth to the twenty-third of March.","من العشرين حتى الثالث والعشرين من آذار.","التواريخ بالأرقام الترتيبية: twentieth, twenty-third."],
    ["A","We have one available. It's a hundred and twenty dollars per night.","لدينا واحدة متاحة. سعرها 120 دولار لليلة."],
    ["Y","Does that include breakfast and parking?","هل يشمل ذلك الفطور والموقف؟"],
    ["A","Breakfast yes, parking is ten dollars extra.","الفطور نعم، الموقف بعشرة دولارات إضافية."],
    ["Y","Okay, I'll take it. Can I cancel for free?","حسناً، سآخذها. هل يمكنني الإلغاء مجاناً؟","I'll take it = سآخذه (قرار شراء)."],
    ["A","Yes, up to forty-eight hours before arrival.","نعم، حتى 48 ساعة قبل الوصول."]
  ]},

/* ---------- المواصلات ---------- */
{ id:"taxi", c:"transport", t:"في التاكسي", ar:"ركوب تاكسي",
  lines:[
    ["A","Where to?","إلى أين؟"],
    ["Y","To the central station, please.","إلى المحطة المركزية من فضلك."],
    ["A","Sure. Do you mind if I take the highway? It's faster.","أكيد. هل تمانع أن آخذ الطريق السريع؟ أسرع.","Do you mind if... = هل تمانع إذا..."],
    ["Y","Not at all. How long will it take?","أبداً. كم سيستغرق؟","How long will it take = كم يستغرق."],
    ["A","About twenty minutes, depending on traffic.","حوالي عشرين دقيقة حسب الزحمة."],
    ["Y","Can you stop here for a second? I need to pick up a friend.","هل تقف هنا للحظة؟ أحتاج أن آخذ صديقاً.","pick up = يقلّ/يأخذ أحداً."],
    ["A","No problem. We're here. That's twenty-four dollars.","لا مشكلة. وصلنا. المبلغ 24 دولار."],
    ["Y","Here's thirty. Keep the change.","هذه ثلاثون. احتفظ بالباقي.","Keep the change = خلّي الباقي."]
  ]},
{ id:"train", c:"transport", t:"شراء تذكرة قطار", ar:"في محطة القطار",
  lines:[
    ["Y","Hi, I'd like a ticket to Manchester, please.","هاي، أريد تذكرة إلى مانشستر من فضلك."],
    ["A","Single or return?","ذهاب فقط أم ذهاب وإياب؟","single = ذهاب، return = ذهاب وعودة (بريطاني)."],
    ["Y","Return, please. Coming back on Sunday.","ذهاب وإياب. سأعود يوم الأحد."],
    ["A","That's forty-five pounds. Do you have a railcard?","45 جنيهاً. هل لديك بطاقة خصم؟"],
    ["Y","No, I don't. Which platform does it leave from?","لا. من أي رصيف ينطلق؟","which platform ... from: حرف الجر في آخر السؤال."],
    ["A","Platform four. It leaves in ten minutes.","الرصيف أربعة. ينطلق بعد عشر دقائق.","in ten minutes = بعد عشر دقائق."],
    ["Y","Do I need to change trains?","هل أحتاج تغيير القطار؟"],
    ["A","No, it's a direct train.","لا، إنه قطار مباشر.","direct = də-REKT."]
  ]},
{ id:"carrent", c:"transport", t:"استئجار سيارة", ar:"في مكتب تأجير السيارات",
  lines:[
    ["Y","Hi, I'd like to rent a car for a week.","هاي، أود استئجار سيارة لأسبوع."],
    ["A","Sure. What type of car are you looking for?","أكيد. ما نوع السيارة التي تبحث عنها؟"],
    ["Y","Something small and automatic, please.","شيء صغير وأوتوماتيك من فضلك.","automatic = aw-tə-MAT-ik."],
    ["A","Can I see your driver's license and a credit card?","هل أرى رخصة القيادة وبطاقة ائتمان؟","driver's license = رخصة القيادة."],
    ["Y","Here you are. Is insurance included?","تفضل. هل التأمين مشمول؟","insurance = in-SHOOR-əns."],
    ["A","Basic insurance is. Full coverage costs fifteen extra per day.","التأمين الأساسي مشمول. التأمين الشامل 15 إضافية يومياً."],
    ["Y","I'll take full coverage. Should I return it with a full tank?","سآخذ التأمين الشامل. هل أعيدها بخزان ممتلئ؟"],
    ["A","Yes, please, otherwise we'll charge you for the fuel.","نعم من فضلك، وإلا سنحاسبك على الوقود.","otherwise = وإلا."]
  ]},
{ id:"bus", c:"transport", t:"في الباص", ar:"السؤال عن المحطة",
  lines:[
    ["Y","Excuse me, does this bus go to the city hospital?","عفواً، هل هذا الباص يذهب إلى مستشفى المدينة؟","does + مصدر: does this bus go."],
    ["A","Yes, it does. It's about six stops from here.","نعم. حوالي ست محطات من هنا."],
    ["Y","How much is a ticket?","كم سعر التذكرة؟"],
    ["A","Two fifty. You can pay by card on the machine.","اثنان وخمسون. يمكنك الدفع بالبطاقة على الجهاز."],
    ["Y","Could you tell me when we get there?","هل تخبرني عندما نصل؟","سؤال غير مباشر: when we get there (بدون do)."],
    ["A","Sure, I'll let you know.","أكيد، سأخبرك.","let you know = أخبرك."],
    ["A","This is your stop.","هذه محطتك."],
    ["Y","Thanks a lot. Have a nice day!","شكراً جزيلاً. يوماً سعيداً!"]
  ]},

/* ---------- التسوق ---------- */
{ id:"clothes", c:"shop", t:"محل الملابس", ar:"تجربة الملابس والمقاسات",
  lines:[
    ["A","Hi, can I help you find anything?","هاي، هل أساعدك في إيجاد شيء؟"],
    ["Y","Yes, I'm looking for a winter jacket.","نعم، أبحث عن جاكيت شتوي.","look for = يبحث عن."],
    ["A","What size are you?","ما مقاسك؟"],
    ["Y","Usually a medium. Can I try this one on?","عادة وسط. هل أجرب هذا؟","try on = يجرب الملابس. this one = هذا (بدل تكرار الاسم)."],
    ["A","Of course. The fitting rooms are over there.","طبعاً. غرف القياس هناك."],
    ["Y","It's a bit tight. Do you have it in a large?","ضيق قليلاً. هل لديكم مقاس كبير؟","a bit tight = ضيق قليلاً."],
    ["A","Yes, and it also comes in dark blue.","نعم، ويأتي أيضاً بالأزرق الغامق."],
    ["Y","Perfect, I'll take the large in dark blue. Is it on sale?","ممتاز، سآخذ الكبير بالأزرق الغامق. هل عليه تخفيض؟","on sale = عليه تخفيض."]
  ]},
{ id:"market", c:"shop", t:"في السوبرماركت", ar:"البحث عن المنتجات",
  lines:[
    ["Y","Excuse me, where can I find the rice?","عفواً، أين أجد الأرز؟"],
    ["A","It's in aisle five, next to the pasta.","في الممر خمسة، بجانب المعكرونة.","aisle = AIL (الـ s صامتة)."],
    ["Y","And do you sell halal meat?","وهل تبيعون لحماً حلالاً؟"],
    ["A","Yes, at the butcher's counter at the back.","نعم، عند قسم اللحام في الخلف.","butcher = BUCH-ər."],
    ["Y","Thanks. Are these apples on offer?","شكراً. هل هذا التفاح عليه عرض؟"],
    ["A","Yes, buy one bag, get one free.","نعم، اشترِ كيساً واحصل على الثاني مجاناً."],
    ["A","Do you need a bag?","هل تحتاج كيساً؟"],
    ["Y","No thanks, I brought my own.","لا شكراً، أحضرت كيسي.","brought = ماضي bring (BRAWT)."]
  ]},
{ id:"return", c:"shop", t:"إرجاع منتج", ar:"استرجاع أو تبديل",
  lines:[
    ["Y","Hi, I'd like to return these shoes.","هاي، أود إرجاع هذا الحذاء."],
    ["A","Sure. What's wrong with them?","أكيد. ما المشكلة فيه؟","shoes جمع دائماً: them."],
    ["Y","They're too small, and they hurt my feet.","صغير جداً ويؤلم قدمي.","too small = صغير أكثر من اللازم."],
    ["A","Do you have the receipt?","هل معك الإيصال؟","receipt: الـ p صامتة = ri-SEET."],
    ["Y","Yes, here it is. I bought them last week.","نعم تفضل. اشتريته الأسبوع الماضي.","bought = ماضي buy."],
    ["A","Would you like a refund or an exchange?","تريد استرداد المال أم التبديل؟","refund = استرداد المبلغ."],
    ["Y","Could I exchange them for a bigger size?","هل يمكنني تبديله بمقاس أكبر؟","bigger = صيغة المقارنة."],
    ["A","Let me check if we have them in stock.","دعني أتأكد إذا كان متوفراً.","in stock = متوفر بالمخزن."]
  ]},
{ id:"electronics", c:"shop", t:"شراء هاتف", ar:"في محل الإلكترونيات",
  lines:[
    ["Y","Hi, I'm thinking of buying a new phone.","هاي، أفكر بشراء هاتف جديد.","thinking of + ing = أفكر في."],
    ["A","What's most important for you? Camera, battery, or price?","ما الأهم بالنسبة لك؟ الكاميرا، البطارية أم السعر؟"],
    ["Y","Definitely the battery. I use my phone all day.","البطارية بالتأكيد. أستخدم هاتفي طوال اليوم.","Definitely = DEF-i-nət-lee."],
    ["A","Then I'd recommend this model. It lasts two days.","إذن أنصح بهذا الموديل. يدوم يومين.","lasts: تجمّع -sts بدون حركة."],
    ["Y","How much does it cost?","كم يكلف؟"],
    ["A","Six hundred, but there's a discount if you trade in your old phone.","ستمئة، لكن هناك خصم إذا بدّلت هاتفك القديم."],
    ["Y","Does it come with a warranty?","هل يأتي مع كفالة؟","warranty = WOR-ən-tee."],
    ["A","Yes, a two-year warranty.","نعم، كفالة لسنتين.","a two-year warranty: year مفرد لأنها صفة."]
  ]},

/* ---------- الدراسة ---------- */
{ id:"uni", c:"study", t:"التسجيل في الجامعة", ar:"في مكتب القبول",
  lines:[
    ["Y","Hi, I'd like some information about the master's program in engineering.","هاي، أود معلومات عن برنامج الماجستير في الهندسة.","engineering = en-jə-NEER-ing."],
    ["A","Sure. Have you already applied online?","أكيد. هل قدمت طلباً عبر الإنترنت؟","already مع المضارع التام."],
    ["Y","Not yet. What documents do I need?","ليس بعد. ما الأوراق التي أحتاجها؟","Not yet = ليس بعد."],
    ["A","Your bachelor's degree, transcripts, and an English certificate.","شهادة البكالوريوس، كشف العلامات، وشهادة لغة إنجليزية.","transcripts: str + pts بدون حركات."],
    ["Y","What's the minimum IELTS score?","ما الحد الأدنى لعلامة الآيلتس؟"],
    ["A","Six point five overall.","ستة ونصف كمعدل عام."],
    ["Y","When is the application deadline?","متى آخر موعد للتقديم؟","deadline = آخر موعد."],
    ["A","The fifteenth of June. Don't leave it to the last minute!","15 حزيران. لا تتركه للحظة الأخيرة!"]
  ]},
{ id:"prof", c:"study", t:"الحديث مع الأستاذ", ar:"طلب مساعدة أو تمديد",
  lines:[
    ["Y","Excuse me, Professor Smith. Do you have a minute?","عفواً بروفيسور سميث. هل لديك دقيقة؟"],
    ["A","Of course. Come in. What can I do for you?","طبعاً. تفضل. ماذا أستطيع أن أفعل لك؟"],
    ["Y","I'm having trouble understanding the last chapter.","أواجه صعوبة في فهم الفصل الأخير.","have trouble + ing = يواجه صعوبة في."],
    ["A","Which part exactly?","أي جزء بالضبط؟"],
    ["Y","The part about statistics. Could you explain it again?","الجزء الخاص بالإحصاء. هل تشرحه مرة أخرى؟","statistics = stə-TIS-tiks."],
    ["A","Sure. Come to my office hours on Thursday.","أكيد. تعال في ساعاتي المكتبية يوم الخميس.","Thursday: ث في البداية."],
    ["Y","Also, would it be possible to get an extension on the essay?","وأيضاً، هل يمكن الحصول على تمديد لموعد المقالة؟","would it be possible = طلب مهذب جداً."],
    ["A","I can give you three more days, but no more.","أستطيع إعطاءك ثلاثة أيام إضافية، لا أكثر."]
  ]},
{ id:"classmate", c:"study", t:"مع زميل الدراسة", ar:"التحضير للامتحان",
  lines:[
    ["A","Are you ready for the exam next week?","هل أنت جاهز لامتحان الأسبوع القادم؟"],
    ["Y","Not really. I've only studied half of the material.","ليس تماماً. درست نصف المادة فقط.","half: الـ l صامتة = HAF."],
    ["A","Me neither. Do you want to study together?","ولا أنا. هل تريد أن ندرس معاً؟","Me neither = ولا أنا (بعد جملة منفية)."],
    ["Y","Good idea. How about the library tomorrow afternoon?","فكرة جيدة. ما رأيك بالمكتبة غداً بعد الظهر؟","library = LAI-brer-ee."],
    ["A","Works for me. Can you bring your notes?","يناسبني. هل تحضر ملاحظاتك؟"],
    ["Y","Sure. Could you explain the last lecture to me? I missed it.","أكيد. هل تشرح لي المحاضرة الأخيرة؟ فاتتني.","missed = /t/: «مِست»."],
    ["A","No problem. I recorded it, so we can listen together.","لا مشكلة. سجلتها، فيمكننا الاستماع معاً."],
    ["Y","You're a lifesaver!","أنقذتني!","lifesaver = منقذ (تعبير شائع)."]
  ]},
{ id:"langschool", c:"study", t:"مدرسة اللغة", ar:"تحديد المستوى والتسجيل",
  lines:[
    ["A","Welcome! Which course are you interested in?","أهلاً! بأي دورة أنت مهتم؟"],
    ["Y","I want to improve my speaking and pronunciation.","أريد تحسين المحادثة واللفظ.","pronunciation = prə-nun-see-AY-shən (ليس pronounciation)."],
    ["A","First, you'll need to take a placement test.","أولاً ستحتاج لإجراء اختبار تحديد مستوى."],
    ["Y","How long does the test take?","كم يستغرق الاختبار؟"],
    ["A","About forty minutes. There's also a short interview.","حوالي أربعين دقيقة. وهناك مقابلة قصيرة أيضاً."],
    ["Y","Are the classes in the morning or evening?","هل الحصص صباحاً أم مساءً؟"],
    ["A","Both. Evening classes are twice a week.","الاثنان. الحصص المسائية مرتين أسبوعياً."],
    ["Y","Evening classes would suit me better because I work.","الحصص المسائية تناسبني أكثر لأني أعمل.","suit = يناسب. because + سبب."]
  ]},

/* ---------- العمل ---------- */
{ id:"firstday", c:"work", t:"أول يوم في العمل", ar:"التعرف على الزملاء",
  lines:[
    ["A","You must be the new guy! Welcome to the team.","لا بد أنك الموظف الجديد! أهلاً بك في الفريق."],
    ["Y","Thank you! I'm Ahmad. I'm excited to be here.","شكراً! أنا أحمد. أنا متحمس لوجودي هنا.","excited = ik-SAI-tid."],
    ["A","I'm Tom, I'll be showing you around today.","أنا توم، سأعرّفك على المكان اليوم.","show around = يعرّف شخصاً على المكان."],
    ["Y","Great. Where should I put my things?","رائع. أين أضع أغراضي؟"],
    ["A","This is your desk. The kitchen is down the hall.","هذا مكتبك. المطبخ في آخر الممر."],
    ["Y","What time do people usually have lunch?","متى يأخذ الناس الغداء عادة؟"],
    ["A","Around twelve thirty. We often eat together.","حوالي الثانية عشرة والنصف. غالباً نأكل معاً."],
    ["Y","Sounds good. Who should I ask if I have questions?","يبدو جيداً. من أسأل إذا كان لدي أسئلة؟"],
    ["A","Just ask me. I'm happy to help.","فقط اسألني. يسعدني المساعدة."]
  ]},
{ id:"meeting", c:"work", t:"في الاجتماع", ar:"عرض فكرة والنقاش",
  lines:[
    ["A","Okay everyone, let's get started. Ahmad, you had an idea?","حسناً جميعاً، لنبدأ. أحمد، كان لديك فكرة؟","let's get started = لنبدأ."],
    ["Y","Yes. I think we should focus more on social media marketing.","نعم. أعتقد أنه يجب أن نركز أكثر على التسويق عبر وسائل التواصل.","should = ينبغي (اقتراح)."],
    ["A","Interesting. Can you explain why?","مثير. هل تشرح لماذا؟"],
    ["Y","Most of our customers are under thirty, and they spend hours online.","أغلب زبائننا تحت الثلاثين ويقضون ساعات على الإنترنت.","customers = KUS-tə-mərz."],
    ["A","That makes sense. But what about the budget?","هذا منطقي. لكن ماذا عن الميزانية؟","That makes sense = هذا منطقي."],
    ["Y","We could start small and measure the results first.","يمكننا البدء بشكل صغير وقياس النتائج أولاً.","measure = MEZH-ər."],
    ["A","I like that. Could you prepare a short proposal by Friday?","يعجبني ذلك. هل تحضر مقترحاً قصيراً قبل الجمعة؟","proposal = prə-POH-zəl."],
    ["Y","Sure, I'll send it to everyone by Thursday.","أكيد، سأرسله للجميع قبل الخميس."]
  ]},
{ id:"dayoff", c:"work", t:"طلب إجازة", ar:"الحديث مع المدير",
  lines:[
    ["Y","Hi, do you have a moment? I wanted to ask you something.","هاي، هل لديك لحظة؟ أردت أن أسألك شيئاً.","I wanted to ask = أكثر لطفاً من I want."],
    ["A","Sure, what is it?","أكيد، ما الأمر؟"],
    ["Y","Would it be okay if I took next Friday off?","هل يناسب أن آخذ يوم الجمعة القادم إجازة؟","Would it be okay if + ماضي = طلب مهذب جداً."],
    ["A","What's the occasion?","ما المناسبة؟"],
    ["Y","My brother is getting married, and I'd like to be there.","أخي سيتزوج وأود أن أكون هناك.","is getting married = خطة مستقبلية."],
    ["A","Congratulations! Is your work going to be covered?","مبروك! هل سيُغطّى عملك؟"],
    ["Y","Yes, Sara agreed to cover for me.","نعم، سارة وافقت أن تغطي مكاني.","cover for someone = يغطي مكان شخص."],
    ["A","Then no problem. Enjoy the wedding!","إذن لا مشكلة. استمتع بالعرس!"]
  ]},
{ id:"client", c:"work", t:"مكالمة مع عميل", ar:"خدمة العملاء بالهاتف",
  lines:[
    ["Y","Good morning, this is Ahmad from Green Energy. How can I help you?","صباح الخير، معك أحمد من غرين إنرجي. كيف أساعدك؟","this is + الاسم على الهاتف (وليس I am)."],
    ["A","Hi, I received a bill that seems too high.","هاي، استلمت فاتورة تبدو مرتفعة جداً.","received = ri-SEEVD."],
    ["Y","I'm sorry to hear that. Could I have your customer number?","آسف لسماع ذلك. هل أحصل على رقم الزبون؟"],
    ["A","Sure, it's four seven two nine one.","أكيد، إنه 47291."],
    ["Y","Thank you. Let me check... It looks like the meter reading was estimated.","شكراً. دعني أتحقق... يبدو أن قراءة العداد كانت تقديرية.","was estimated = مبني للمجهول ماضٍ."],
    ["A","So what should I do?","إذن ماذا أفعل؟"],
    ["Y","If you send us a photo of your meter, we'll correct the bill.","إذا أرسلت لنا صورة للعداد، سنصحح الفاتورة.","الشرط الأول: if + مضارع، will + مصدر."],
    ["A","Great, thank you for your help.","ممتاز، شكراً على مساعدتك."],
    ["Y","You're welcome. Is there anything else I can help you with?","عفواً. هل هناك شيء آخر أساعدك به؟"]
  ]},
{ id:"salary", c:"work", t:"التفاوض على الراتب", ar:"طلب زيادة",
  lines:[
    ["Y","Thanks for meeting with me. I'd like to talk about my salary.","شكراً لمقابلتي. أود الحديث عن راتبي.","salary = SAL-ə-ree."],
    ["A","Sure. What's on your mind?","أكيد. ماذا يدور في ذهنك؟"],
    ["Y","Over the past year, I've taken on a lot more responsibility.","خلال السنة الماضية، تحملت مسؤوليات أكثر بكثير.","over the past year + مضارع تام."],
    ["A","That's true. You've done excellent work.","صحيح. قمت بعمل ممتاز."],
    ["Y","Based on that, I believe a ten percent raise would be fair.","بناءً على ذلك، أعتقد أن زيادة 10% ستكون عادلة.","raise = زيادة راتب."],
    ["A","Ten percent is a lot. How about seven?","10% كثير. ما رأيك بسبعة؟"],
    ["Y","Could we agree on eight, plus one extra day of holiday?","هل نتفق على ثمانية، مع يوم إجازة إضافي؟"],
    ["A","I think we can make that work.","أظن أننا نستطيع تدبير ذلك."]
  ]},

/* ---------- الصحة ---------- */
{ id:"pharmacy", c:"health", t:"في الصيدلية", ar:"شراء دواء",
  lines:[
    ["Y","Hi, I need something for a bad cough.","هاي، أحتاج شيئاً لسعال شديد.","cough = KOF (gh = f)."],
    ["A","Is it a dry cough or a chesty cough?","هل هو سعال جاف أم سعال مع بلغم؟"],
    ["Y","It's dry, and it gets worse at night.","جاف، ويسوء في الليل.","gets worse = يسوء أكثر."],
    ["A","Try this syrup. Take ten milliliters three times a day.","جرب هذا الشراب. خذ 10 مل ثلاث مرات يومياً.","syrup = SIR-əp."],
    ["Y","Does it make you sleepy?","هل يسبب النعاس؟"],
    ["A","It might, so don't drive after taking it.","قد يسبب، فلا تقد السيارة بعد أخذه.","might = احتمال ضعيف."],
    ["Y","Okay. Do I need a prescription for it?","حسناً. هل أحتاج وصفة طبية له؟","prescription = pri-SKRIP-shən."],
    ["A","No, it's over the counter. If it doesn't get better, see a doctor.","لا، يباع بدون وصفة. إذا لم يتحسن، راجع طبيباً."]
  ]},
{ id:"dentist", c:"health", t:"عند طبيب الأسنان", ar:"ألم في الأسنان",
  lines:[
    ["A","Hello, what brings you in today?","أهلاً، ما الذي أتى بك اليوم؟"],
    ["Y","I have a terrible toothache on the left side.","عندي ألم أسنان فظيع في الجهة اليسرى.","toothache = TOOTH-ayk (ث ثم k)."],
    ["A","How long have you had it?","منذ متى عندك؟"],
    ["Y","Since yesterday. It hurts when I drink something cold.","منذ أمس. يؤلمني عندما أشرب شيئاً بارداً.","hurts: الفاعل مفرد → s."],
    ["A","Let me take a look. Open wide, please.","دعني ألقي نظرة. افتح فمك جيداً من فضلك."],
    ["A","You have a small cavity. I'll need to fill it.","لديك تسوس صغير. سأحتاج لحشوه.","cavity = تسوس."],
    ["Y","Will it hurt?","هل سيؤلم؟"],
    ["A","Don't worry, I'll give you a local anesthetic.","لا تقلق، سأعطيك تخديراً موضعياً.","anesthetic = an-əs-THET-ik."]
  ]},
{ id:"appointment", c:"health", t:"حجز موعد طبي", ar:"الاتصال بالعيادة",
  lines:[
    ["A","Good morning, City Clinic. How can I help?","صباح الخير، عيادة المدينة. كيف أساعدك؟"],
    ["Y","Hi, I'd like to make an appointment with Dr. Brown.","هاي، أود حجز موعد مع د. براون.","make an appointment = يحجز موعداً."],
    ["A","Is it urgent?","هل هو عاجل؟","urgent = UR-jənt."],
    ["Y","Not really. It's just a regular check-up.","ليس تماماً. فقط فحص دوري.","check-up = فحص عام."],
    ["A","The earliest I have is next Tuesday at three.","أقرب موعد عندي الثلاثاء القادم الساعة الثالثة.","the earliest = الأبكر."],
    ["Y","Do you have anything in the morning?","هل عندكم شيء صباحاً؟"],
    ["A","Wednesday at nine thirty?","الأربعاء الساعة التاسعة والنصف؟"],
    ["Y","That's perfect. Should I bring anything?","ممتاز. هل أحضر شيئاً؟"],
    ["A","Just your insurance card. Please arrive ten minutes early.","فقط بطاقة التأمين. من فضلك احضر قبل عشر دقائق."]
  ]},
{ id:"gym", c:"health", t:"في النادي الرياضي", ar:"الاشتراك وطلب نصيحة",
  lines:[
    ["Y","Hi, I'm interested in joining the gym.","هاي، أنا مهتم بالاشتراك في النادي.","interested in + ing."],
    ["A","Great! We have monthly and yearly memberships.","رائع! لدينا اشتراكات شهرية وسنوية."],
    ["Y","How much is the monthly one?","كم الاشتراك الشهري؟","monthly: nth + l تجمّع صعب، تمرّن عليه."],
    ["A","Forty dollars, and it includes group classes.","أربعون دولاراً، ويشمل الحصص الجماعية."],
    ["Y","I'm a beginner. Could someone show me how to use the machines?","أنا مبتدئ. هل يمكن لأحد أن يريني كيف أستخدم الأجهزة؟","beginner = bi-GIN-ər."],
    ["A","Sure, you get a free session with a personal trainer.","أكيد، لديك جلسة مجانية مع مدرب شخصي."],
    ["Y","What are your opening hours?","ما هي ساعات العمل؟"],
    ["A","We're open from six in the morning until eleven at night.","نفتح من السادسة صباحاً حتى الحادية عشرة ليلاً."]
  ]},

/* ---------- السكن ---------- */
{ id:"rent", c:"home", t:"معاينة شقة للإيجار", ar:"أسئلة مهمة قبل الاستئجار",
  lines:[
    ["A","So this is the living room. It gets a lot of sunlight.","إذن هذه غرفة المعيشة. تدخلها شمس كثيرة."],
    ["Y","It's lovely. How much is the rent per month?","جميلة. كم الإيجار شهرياً؟","rent = إيجار. per month = شهرياً."],
    ["A","Nine hundred, plus utilities.","تسعمئة، بالإضافة للفواتير.","utilities = الكهرباء والماء والغاز."],
    ["Y","Roughly how much are the utilities?","تقريباً كم الفواتير؟","roughly = RUF-lee (gh = f)."],
    ["A","About a hundred and fifty a month.","حوالي 150 شهرياً."],
    ["Y","Is a deposit required?","هل التأمين مطلوب؟","deposit = di-POZ-it. Is ... required = مبني للمجهول."],
    ["A","Yes, two months' rent.","نعم، إيجار شهرين."],
    ["Y","Are pets allowed?","هل الحيوانات الأليفة مسموحة؟","allowed = ə-LAUD."],
    ["A","Small pets are fine. When would you like to move in?","الصغيرة لا بأس. متى تريد الانتقال؟"],
    ["Y","As soon as possible, ideally next month.","بأسرع وقت ممكن، والأفضل الشهر القادم.","as soon as possible = بأسرع وقت."]
  ]},
{ id:"repair", c:"home", t:"الاتصال بالمالك للتصليح", ar:"مشكلة في البيت",
  lines:[
    ["Y","Hi, it's Ahmad from flat 4. There's a leak in the bathroom.","هاي، أنا أحمد من الشقة 4. يوجد تسريب في الحمام.","leak = تسريب. flat (بريطاني) = apartment."],
    ["A","Oh no. How bad is it?","يا إلهي. ما مدى سوئه؟"],
    ["Y","Water is dripping from the ceiling.","الماء يقطر من السقف.","ceiling = SEE-ling."],
    ["A","I'll send a plumber as soon as I can.","سأرسل سباكاً بأسرع ما يمكن.","plumber: الـ b صامتة = PLUM-ər."],
    ["Y","Could he come today? It's getting worse.","هل يمكنه القدوم اليوم؟ الوضع يسوء.","getting worse = يزداد سوءاً."],
    ["A","I'll try. Will you be at home this afternoon?","سأحاول. هل ستكون في البيت بعد الظهر؟"],
    ["Y","Yes, I'll be home after two.","نعم، سأكون في البيت بعد الثانية."],
    ["A","Okay, I'll let you know when he's on his way.","حسناً، سأخبرك عندما يكون في الطريق.","on his way = في طريقه."]
  ]},
{ id:"roommate", c:"home", t:"مع شريك السكن", ar:"تنظيم قواعد البيت",
  lines:[
    ["Y","Hey, can we talk about the cleaning schedule?","هاي، هل نتكلم عن جدول التنظيف؟"],
    ["A","Sure. Is something wrong?","أكيد. هل هناك شيء خاطئ؟"],
    ["Y","The dishes have been piling up lately.","الصحون تتراكم مؤخراً.","have been piling up = مضارع تام مستمر."],
    ["A","Sorry, I've been really busy with work.","آسف، كنت مشغولاً جداً بالعمل."],
    ["Y","I understand. Why don't we take turns every week?","أفهم. لماذا لا نتناوب كل أسبوع؟","Why don't we = اقتراح لطيف. take turns = يتناوب."],
    ["A","Good idea. I'll do the dishes this week, you take out the trash.","فكرة جيدة. أنا أغسل الصحون هذا الأسبوع، وأنت تخرج القمامة."],
    ["Y","Deal. And let's split the cost of cleaning products.","اتفقنا. ولنتقاسم ثمن مواد التنظيف.","split = يتقاسم."],
    ["A","Sounds fair to me.","يبدو عادلاً."]
  ]},

/* ---------- البنك والخدمات ---------- */
{ id:"bank", c:"services", t:"فتح حساب بنكي", ar:"في البنك",
  lines:[
    ["Y","Hi, I'd like to open a bank account.","هاي، أود فتح حساب بنكي."],
    ["A","Certainly. Would you like a current account or a savings account?","بالتأكيد. حساب جاري أم حساب توفير؟","current account = حساب جاري."],
    ["Y","A current account, please. What do I need?","حساب جاري من فضلك. ماذا أحتاج؟"],
    ["A","Your passport, proof of address, and your residence permit.","جواز السفر، إثبات العنوان، وتصريح الإقامة.","proof of address = إثبات سكن."],
    ["Y","Are there any monthly fees?","هل هناك رسوم شهرية؟","fees = رسوم."],
    ["A","It's free if you deposit at least a thousand a month.","مجاني إذا أودعت ألفاً على الأقل شهرياً."],
    ["Y","When will I receive my debit card?","متى أستلم بطاقة الصراف؟","debit: الـ b بين حركتين واضحة."],
    ["A","Within five to seven working days by post.","خلال 5 إلى 7 أيام عمل بالبريد."]
  ]},
{ id:"post", c:"services", t:"في مكتب البريد", ar:"إرسال طرد",
  lines:[
    ["Y","Hi, I'd like to send this package to Jordan.","هاي، أود إرسال هذا الطرد إلى الأردن.","package = PAK-ij."],
    ["A","Sure. Please put it on the scale. What's inside?","أكيد. ضعه على الميزان. ماذا يوجد داخله؟"],
    ["Y","Just some clothes and books.","فقط بعض الملابس والكتب.","clothes = مقطع واحد KLOHZ."],
    ["A","Standard or express delivery?","توصيل عادي أم سريع؟"],
    ["Y","How long does standard take?","كم يستغرق العادي؟"],
    ["A","About two weeks. Express takes three to five days.","حوالي أسبوعين. السريع من 3 إلى 5 أيام."],
    ["Y","Standard is fine. Can I track it?","العادي يكفي. هل أستطيع تتبعه؟","track = يتتبع."],
    ["A","Yes, here's your tracking number.","نعم، هذا رقم التتبع."]
  ]},
{ id:"internet", c:"services", t:"عقد إنترنت وهاتف", ar:"الاشتراك وحل مشكلة",
  lines:[
    ["Y","Hi, my internet has been really slow for three days.","هاي، الإنترنت عندي بطيء جداً منذ ثلاثة أيام.","has been + صفة + for مدة."],
    ["A","I'm sorry about that. Have you tried restarting the router?","آسف لذلك. هل جربت إعادة تشغيل الراوتر؟","tried + ing = جربت فعل..."],
    ["Y","Yes, I've restarted it several times.","نعم، أعدت تشغيله عدة مرات."],
    ["A","Let me run a test on your line... There's a problem in your area.","دعني أفحص خطك... هناك مشكلة في منطقتك."],
    ["Y","When will it be fixed?","متى سيتم إصلاحها؟","will it be fixed = مبني للمجهول مستقبل."],
    ["A","Our technicians are working on it. It should be fine by tomorrow.","الفنيون يعملون عليها. يفترض أن تُحل غداً.","technicians = tek-NISH-ənz."],
    ["Y","Will I get any compensation?","هل سأحصل على أي تعويض؟","compensation = kom-pən-SAY-shən."],
    ["A","Yes, we'll credit your account for the days affected.","نعم، سنعيد المبلغ لحسابك عن الأيام المتأثرة."]
  ]},
{ id:"barber", c:"services", t:"عند الحلاق", ar:"وصف قصة الشعر",
  lines:[
    ["A","Hi, what are we doing today?","هاي، ماذا سنفعل اليوم؟"],
    ["Y","Just a trim, please. Not too short.","فقط تقصير خفيف من فضلك. ليس قصيراً جداً.","trim = تقصير خفيف."],
    ["A","Sure. How about the sides?","أكيد. ماذا عن الجانبين؟"],
    ["Y","A bit shorter on the sides and leave the top longer.","أقصر قليلاً على الجانبين واترك الأعلى أطول.","shorter / longer = صيغ المقارنة."],
    ["A","Would you like me to trim your beard too?","هل تريد أن أهذّب لحيتك أيضاً؟","beard = BEERD."],
    ["Y","Yes, please, just tidy it up a little.","نعم من فضلك، فقط رتّبها قليلاً.","tidy up = يرتب."],
    ["A","How does that look?","كيف يبدو هذا؟"],
    ["Y","Looks great, thanks! How much do I owe you?","يبدو رائعاً، شكراً! كم أدين لك؟","owe = يدين. الـ w صامتة = OH."]
  ]},

/* ---------- الطوارئ ---------- */
{ id:"police", c:"emergency", t:"الإبلاغ عن سرقة", ar:"في مركز الشرطة",
  lines:[
    ["Y","Hello, I'd like to report a stolen wallet.","مرحبا، أود الإبلاغ عن محفظة مسروقة.","stolen = التصريف الثالث من steal."],
    ["A","I'm sorry. When and where did it happen?","آسف. متى وأين حدث ذلك؟"],
    ["Y","About an hour ago, on the metro.","منذ حوالي ساعة، في المترو."],
    ["A","What was in the wallet?","ماذا كان في المحفظة؟"],
    ["Y","My ID card, two bank cards, and about fifty euros.","بطاقة هويتي، بطاقتا بنك، وحوالي خمسين يورو."],
    ["A","Have you blocked your bank cards yet?","هل أوقفت بطاقاتك البنكية بعد؟","yet في السؤال = بعد."],
    ["Y","Yes, I called the bank right away.","نعم، اتصلت بالبنك فوراً.","called = /d/: «كولد»."],
    ["A","Good. Please fill out this report and sign at the bottom.","جيد. املأ هذا البلاغ ووقّع في الأسفل.","sign: الـ g صامتة = SAIN."]
  ]},
{ id:"emergency", c:"emergency", t:"اتصال طوارئ", ar:"طلب إسعاف",
  lines:[
    ["A","Emergency services. Which service do you need?","خدمات الطوارئ. أي خدمة تحتاج؟"],
    ["Y","Ambulance, please. A man has collapsed in the street.","إسعاف من فضلك. رجل سقط مغشياً عليه في الشارع.","has collapsed = مضارع تام لحدث للتو."],
    ["A","What's your exact location?","ما موقعك بالضبط؟"],
    ["Y","I'm on King Street, outside the post office.","أنا في شارع كينغ، أمام مكتب البريد.","outside = أمام/خارج."],
    ["A","Is he breathing?","هل يتنفس؟","breathing = BREE-ðing (ذ)."],
    ["Y","Yes, but he's not responding.","نعم، لكنه لا يستجيب."],
    ["A","Stay with him. An ambulance is on its way.","ابقَ معه. سيارة الإسعاف في الطريق."],
    ["Y","Okay. Please hurry!","حسناً. أسرعوا من فضلكم!"]
  ]},
{ id:"lost", c:"emergency", t:"ضائع في مدينة جديدة", ar:"طلب المساعدة",
  lines:[
    ["Y","Sorry to bother you, but I think I'm lost.","آسف لإزعاجك، لكن أظن أني تائه.","Sorry to bother you = بداية مهذبة جداً."],
    ["A","No problem. Where are you trying to go?","لا مشكلة. إلى أين تحاول الذهاب؟"],
    ["Y","I'm looking for the Grand Hotel. My phone battery died.","أبحث عن فندق غراند. بطارية هاتفي نفدت.","died = نفدت (للبطارية)."],
    ["A","Oh, you're not far. Walk down this street and take the second right.","أوه، لست بعيداً. امشِ في هذا الشارع وخذ ثاني يمين."],
    ["Y","The second right, and then?","ثاني يمين، ثم؟"],
    ["A","Then go past the church. The hotel is on your left.","ثم تجاوز الكنيسة. الفندق على يسارك.","go past = يتجاوز."],
    ["Y","Thank you so much. You saved my day!","شكراً جزيلاً. أنقذت يومي!"]
  ]},
{ id:"carbreak", c:"emergency", t:"تعطل السيارة", ar:"الاتصال بخدمة الطريق",
  lines:[
    ["Y","Hi, my car has broken down on the highway.","هاي، سيارتي تعطلت على الطريق السريع.","break down = يتعطل."],
    ["A","Are you in a safe place?","هل أنت في مكان آمن؟"],
    ["Y","Yes, I'm on the hard shoulder with my hazard lights on.","نعم، أنا على حارة الطوارئ والإشارات الرباعية تعمل.","hazard lights = الإشارات الرباعية."],
    ["A","What happened exactly?","ماذا حدث بالضبط؟"],
    ["Y","The engine started making a strange noise and then stopped.","بدأ المحرك يصدر صوتاً غريباً ثم توقف.","stopped = /t/."],
    ["A","Okay. A tow truck will be there in about forty minutes.","حسناً. ستصلك سيارة سحب خلال حوالي 40 دقيقة.","tow truck = ونش سحب."],
    ["Y","Thank you. Should I stay in the car?","شكراً. هل أبقى في السيارة؟"],
    ["A","No, please wait behind the barrier for your safety.","لا، انتظر خلف الحاجز من أجل سلامتك."]
  ]},

/* ---------- الآراء والمشاعر ---------- */
{ id:"movie", c:"opinions", t:"نقاش عن فيلم", ar:"الموافقة والاعتراض بلطف",
  lines:[
    ["A","Did you like the movie?","هل أعجبك الفيلم؟"],
    ["Y","Honestly, I thought it was a bit too long.","بصراحة، اعتقدت أنه طويل قليلاً.","honestly: الـ h صامتة = ON-əst-lee."],
    ["A","Really? I loved every minute of it.","حقاً؟ أحببت كل دقيقة فيه."],
    ["Y","The acting was great, I'll give you that.","التمثيل كان رائعاً، أعترف لك بذلك.","I'll give you that = أعترف بهذه النقطة."],
    ["A","And the ending was so unexpected!","والنهاية كانت غير متوقعة أبداً!"],
    ["Y","I see your point, but I guessed it halfway through.","أفهم وجهة نظرك، لكني خمنتها في منتصفه.","I see your point = أفهم وجهة نظرك (اعتراض مهذب)."],
    ["A","No way! You're just saying that.","مستحيل! أنت فقط تقول ذلك."],
    ["Y","Let's agree to disagree.","لنتفق على أن نختلف.","agree to disagree = تعبير شائع لإنهاء النقاش بلطف."]
  ]},
{ id:"sorry", c:"opinions", t:"الاعتذار", ar:"الاعتذار بصدق عن خطأ",
  lines:[
    ["Y","Hey, I owe you an apology about yesterday.","هاي، أدين لك باعتذار عن أمس.","owe someone an apology = تعبير ثابت."],
    ["A","What do you mean?","ماذا تقصد؟"],
    ["Y","I shouldn't have raised my voice in the meeting.","ما كان يجب أن أرفع صوتي في الاجتماع.","shouldn't have + تصريف ثالث = ندم على الماضي."],
    ["A","Yeah, it was a bit uncomfortable.","نعم، كان الموقف محرجاً قليلاً."],
    ["Y","I was really stressed, but that's no excuse. I'm sorry.","كنت متوتراً جداً، لكن هذا ليس عذراً. أنا آسف.","excuse (اسم) = ik-SKYOOS."],
    ["A","I appreciate you saying that. Apology accepted.","أقدّر قولك هذا. اعتذارك مقبول.","appreciate = ə-PREE-shee-ayt."],
    ["Y","Thanks. It won't happen again.","شكراً. لن يتكرر.","won't = will not (WOHNT)."]
  ]},
{ id:"advice", c:"opinions", t:"نصيحة لصديق", ar:"تقديم الدعم والنصيحة",
  lines:[
    ["A","I'm so stressed. I have three exams next week.","أنا متوتر جداً. عندي ثلاثة امتحانات الأسبوع القادم."],
    ["Y","That sounds tough. Have you made a study plan?","يبدو صعباً. هل وضعت خطة دراسة؟","tough = TUF (gh = f)."],
    ["A","Not really. I don't know where to start.","ليس تماماً. لا أعرف من أين أبدأ."],
    ["Y","If I were you, I'd start with the hardest subject.","لو كنت مكانك، لبدأت بالمادة الأصعب.","If I were you = الشرط الثاني (were مع I)."],
    ["A","That makes sense. Anything else?","منطقي. شيء آخر؟"],
    ["Y","You should also get enough sleep. It really helps.","يجب أيضاً أن تنام كفاية. هذا يساعد فعلاً.","enough = i-NUF."],
    ["A","Thanks. I feel a bit better already.","شكراً. أشعر بتحسن قليل منذ الآن."],
    ["Y","You've got this! Let me know if you need help.","تستطيع فعلها! أخبرني إذا احتجت مساعدة.","You've got this = أنت قدها."]
  ]},
{ id:"feelings", c:"opinions", t:"التعبير عن المشاعر", ar:"كيف تشعر اليوم؟",
  lines:[
    ["A","You seem a bit down today. Is everything okay?","تبدو محبطاً قليلاً اليوم. هل كل شيء بخير؟","down = حزين/محبط."],
    ["Y","Not really. I'm feeling homesick.","ليس تماماً. أشعر بالحنين للوطن.","homesick = الحنين للوطن."],
    ["A","I'm sorry. That must be hard.","آسف. لا بد أن ذلك صعب."],
    ["Y","Yeah. I miss my family and the food back home.","نعم. أشتاق لعائلتي وللأكل في بلدي.","miss = يشتاق (ليس يفقد هنا)."],
    ["A","Why don't you come over for dinner tonight?","لماذا لا تأتي للعشاء الليلة؟","come over = يأتي للزيارة."],
    ["Y","That's really sweet of you. I'd love to.","هذا لطيف جداً منك. أحب ذلك.","I'd love to = يسعدني."],
    ["A","Great! You can teach me how to cook something from your country.","رائع! يمكنك تعليمي طبخ شيء من بلدك."],
    ["Y","Deal! I'll make my mom's famous kabsa.","اتفقنا! سأطبخ كبسة أمي الشهيرة."]
  ]},
{ id:"complain", c:"opinions", t:"شكوى مهذبة للجار", ar:"حل مشكلة الإزعاج",
  lines:[
    ["Y","Hi, sorry to bother you. Do you have a minute?","هاي، آسف للإزعاج. هل لديك دقيقة؟"],
    ["A","Sure, what's up?","أكيد، ما الأمر؟"],
    ["Y","The music was quite loud last night, and I couldn't sleep.","كانت الموسيقى عالية جداً البارحة ولم أستطع النوم.","couldn't = ماضي can't."],
    ["A","Oh, I'm so sorry! It was my birthday party.","أوه، آسف جداً! كانت حفلة عيد ميلادي."],
    ["Y","Happy birthday! I just have to get up early for work.","عيد ميلاد سعيد! فقط عليّ أن أستيقظ باكراً للعمل.","have to = مضطر."],
    ["A","I completely understand. It won't happen again.","أفهم تماماً. لن يتكرر."],
    ["Y","Thanks, I really appreciate it.","شكراً، أقدر ذلك فعلاً."]
  ]},

/* ---------- الترفيه والمناسبات ---------- */
{ id:"invite", c:"free", t:"دعوة لعيد ميلاد", ar:"توجيه الدعوة والرد عليها",
  lines:[
    ["A","I'm having a birthday party on Saturday. Would you like to come?","سأقيم حفلة عيد ميلاد يوم السبت. هل تحب أن تأتي؟","I'm having = خطة مستقبلية."],
    ["Y","I'd love to! What time does it start?","يسعدني! متى تبدأ؟"],
    ["A","At seven, at my place.","الساعة السابعة، في بيتي.","at my place = في بيتي."],
    ["Y","Should I bring anything?","هل أحضر شيئاً؟"],
    ["A","Just yourself! But if you want, bring a dessert.","فقط نفسك! لكن إذا أردت، أحضر حلوى.","dessert (حلوى) = di-ZURT ≠ desert (صحراء) = DEZ-ərt."],
    ["Y","Sure. Is it okay if I bring a friend?","أكيد. هل لا بأس أن أحضر صديقاً؟"],
    ["A","Of course, the more the merrier!","طبعاً، كلما زاد العدد زادت البهجة!","the more the merrier = مثل شائع."],
    ["Y","Great, see you on Saturday then!","رائع، أراك السبت إذن!"]
  ]},
{ id:"cinema", c:"free", t:"في السينما", ar:"شراء التذاكر",
  lines:[
    ["Y","Hi, two tickets for the eight o'clock show, please.","هاي، تذكرتان لعرض الساعة الثامنة من فضلك.","o'clock = ə-KLOK."],
    ["A","Sure. Where would you like to sit?","أكيد. أين تحب أن تجلس؟"],
    ["Y","Somewhere in the middle, not too close to the screen.","في مكان ما في الوسط، ليس قريباً جداً من الشاشة.","too close = قريب أكثر من اللازم."],
    ["A","Row G, seats ten and eleven. Is that okay?","الصف G، المقعدان 10 و11. هل يناسب؟"],
    ["Y","Perfect. Is the movie in English with subtitles?","ممتاز. هل الفيلم بالإنجليزية مع ترجمة؟","subtitles: الـ b صامتة = SUB-tai-təlz."],
    ["A","Yes, with English subtitles.","نعم، مع ترجمة إنجليزية."],
    ["Y","Great. And a large popcorn, please.","رائع. وفشار كبير من فضلك."],
    ["A","That'll be twenty-six dollars. Enjoy the movie!","المبلغ 26 دولار. استمتع بالفيلم!","That'll be = سيكون المبلغ."]
  ]},
{ id:"football", c:"free", t:"الحديث عن الرياضة", ar:"مباراة كرة القدم",
  lines:[
    ["A","Did you watch the match last night?","هل شاهدت المباراة البارحة؟"],
    ["Y","Of course! What a game!","طبعاً! يا لها من مباراة!","What a + اسم = تعجب."],
    ["A","I can't believe they won in the last minute.","لا أصدق أنهم فازوا في الدقيقة الأخيرة."],
    ["Y","That goal was incredible. The whole stadium went crazy.","ذلك الهدف كان مذهلاً. الملعب كله جنّ جنونه.","whole: الـ w صامتة = HOHL."],
    ["A","Who's your favorite player?","من لاعبك المفضل؟"],
    ["Y","I've always been a big fan of the goalkeeper.","لطالما كنت معجباً كبيراً بحارس المرمى.","I've always been = لطالما كنت."],
    ["A","Do you want to watch the next game together?","هل تريد مشاهدة المباراة القادمة معاً؟"],
    ["Y","Definitely! I know a great sports bar downtown.","بالتأكيد! أعرف مقهى رياضياً رائعاً في وسط البلد."]
  ]},
{ id:"wedding", c:"free", t:"في عرس", ar:"التهنئة والحديث مع الضيوف",
  lines:[
    ["Y","Congratulations to you both! You look amazing.","مبروك لكما! تبدوان رائعين.","you both = أنتما الاثنان."],
    ["A","Thank you so much for coming!","شكراً جزيلاً لقدومك!","Thank you for + ing."],
    ["Y","I wouldn't have missed it. The ceremony was beautiful.","ما كنت لأفوّته. المراسم كانت جميلة.","wouldn't have missed = ما كنت لأفوّت (ماضٍ افتراضي)."],
    ["A","Have you tried the food yet?","هل جربت الأكل بعد؟"],
    ["Y","Not yet, but it smells delicious.","ليس بعد، لكن رائحته شهية.","delicious = di-LISH-əs."],
    ["A","Make sure you get some cake later!","تأكد أن تأخذ بعض الكيك لاحقاً!"],
    ["Y","I will. I wish you a lifetime of happiness together.","سأفعل. أتمنى لكما عمراً من السعادة معاً.","I wish you = أتمنى لك."]
  ]},
{ id:"tech", c:"free", t:"مساعدة تقنية", ar:"مشكلة في الكمبيوتر",
  lines:[
    ["A","Can you help me? My laptop keeps freezing.","هل تساعدني؟ لابتوبي يعلّق باستمرار.","keeps + ing = يستمر في."],
    ["Y","Sure. When did it start?","أكيد. متى بدأ ذلك؟"],
    ["A","After I installed the latest update.","بعد أن ثبّت آخر تحديث.","installed = /d/."],
    ["Y","Have you tried turning it off and on again?","هل جربت إطفاءه وتشغيله مجدداً؟","turn off / turn on."],
    ["A","Yes, but it didn't help.","نعم، لكن ذلك لم يساعد."],
    ["Y","Let me check how much storage you have left.","دعني أتحقق كم بقي لديك من مساحة تخزين.","storage = STOR-ij."],
    ["Y","Your hard drive is almost full. You should delete some old files.","القرص شبه ممتلئ. يجب أن تحذف بعض الملفات القديمة.","almost = تقريباً."],
    ["A","Oh, that explains it. Thanks a lot!","أوه، هذا يفسر الأمر. شكراً جزيلاً!"]
  ]}
];

/* دمج مع البيانات الأساسية */
DATA.en.cats = EN_CATS;
DATA.en.dialogs.forEach(d => { d.c = d.c || EN_OLD_CATS[d.id] || "social"; });
DATA.en.dialogs.push(...EN_DIALOGS);
