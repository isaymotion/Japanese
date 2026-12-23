/* DRAFT: all Japanese here is a draft until a native Japanese-speaking clinician reviews it. */
/* Picture sets added in 1.6.0: Living in Japan (part 1). Notation: tools/AUTHORING.md. Shape: the header of picture-sets-body.js.
   Set ids and part ids are permanent: append only. */
window.PICTURE_SETS = (window.PICTURE_SETS || []).concat([
  { id: 'konbini', group: 'life', title: 'Inside a convenience store', lv: 'N4', kind: 'diagram', art: 'konbini',
    intro: 'Inside a convenience store: the food and drinks on the shelves, the machines along the wall, and the till, where the shop assistant warms your lunch and gives you a bag, chopsticks and the receipt.',
    parts: [
      { id: 'zasshi', w: '雑誌《ざっし》', en: 'magazine', lv: 'N4', x: 47, y: 126 },
      { id: 'kopiiki', w: 'コピー機《き》', en: 'copy machine', lv: 'N4', x: 116, y: 150 },
      { id: 'atm', w: 'ＡＴＭ', en: 'cash machine (ATM)', lv: 'N4', x: 198, y: 82 },
      { id: 'onigiri', w: 'おにぎり', en: 'rice ball', lv: 'N4', x: 271, y: 92 },
      { id: 'obentou', w: 'お弁当《べんとう》', en: 'boxed lunch', lv: 'N5', x: 276, y: 141 },
      { id: 'nomimono', w: '飲《の》み物《もの》', en: 'drink, drinks', lv: 'N5', x: 369, y: 132 },
      { id: 'gomibako', w: 'ごみ箱《ばこ》', en: 'rubbish bin', lv: 'N4', x: 54, y: 340 },
      { id: 'nimotsu', w: '荷物《にもつ》', en: 'parcel, package', lv: 'N4', x: 142, y: 282 },
      { id: 'reji', w: 'レジ', en: 'till, checkout', lv: 'N4', x: 172, y: 276 },
      { id: 'reshiito', w: 'レシート', en: 'receipt', lv: 'N4', x: 209, y: 252 },
      { id: 'tenin', w: '店員《てんいん》', en: 'shop assistant', lv: 'N4', x: 255, y: 262 },
      { id: 'waribashi', w: '割《わ》り箸《ばし》', en: 'disposable chopsticks', lv: 'N3', x: 231, y: 305 },
      { id: 'rejibukuro', w: 'レジ袋《ぶくろ》', en: 'plastic carrier bag', lv: 'N3', x: 324, y: 280 },
      { id: 'denshirenji', w: '電子《でんし》レンジ', en: 'microwave oven', lv: 'N3', x: 371, y: 269 }
    ],
    say: [
      { ja: '気分《きぶん》 が 悪《わる》い とき は、 店員《てんいん》 に 言《い》って ください。', en: 'If you feel unwell, tell the shop assistant.', p: 'tenin' },
      { ja: '電子《でんし》レンジ で 温《あたた》めた もの は 熱《あつ》い ので、 気《き》 を つけて ください。', en: 'Food warmed in the microwave is hot, so please be careful.', p: 'denshirenji' },
      { ja: '風邪《かぜ》 の とき は、 温《あたた》かい 飲《の》み物《もの》 を 買《か》います。', en: 'When I have a cold, I buy a warm drink.', p: 'nomimono' },
      { ja: '体《からだ》 の ため に、 野菜《やさい》 が 多《おお》い お弁当《べんとう》 を 選《えら》びます。', en: 'For my health, I choose a boxed lunch with lots of vegetables.', p: 'obentou' },
      { ja: '病院《びょういん》 に 持《も》って 行《い》く 紙《かみ》 を、 コピー機《き》 で コピーしました。', en: 'I copied the papers to take to the hospital on the copy machine.', p: 'kopiiki' },
      { ja: 'レジ で お金《かね》 を 払《はら》います。', en: 'I pay at the till.', p: 'reji' },
      { ja: '割《わ》り箸《ばし》 を 二《ふた》つ ください。', en: 'Two pairs of chopsticks, please.', p: 'waribashi' },
      { ja: 'レジ袋《ぶくろ》 は いりません。 かばん が あります。', en: 'I do not need a carrier bag. I have a bag with me.', p: 'rejibukuro' },
      { ja: 'ＡＴＭ で お金《かね》 を 下《お》ろします。', en: 'I take out money at the cash machine.', p: 'atm' },
      { ja: '空《から》 の ペットボトル は、 ごみ箱《ばこ》 に 捨《す》てます。', en: 'I put the empty plastic bottle in the rubbish bin.', p: 'gomibako' }
    ] },

  { id: 'clinic-reception', group: 'life', title: 'At the reception of a local clinic', lv: 'N4', kind: 'diagram', art: 'clinic-reception',
    intro: 'The reception of a small local clinic: where you leave your shoes and umbrella, what you hand in and fill in, where you wait, and where you pay. Every clinic is a little different: ask at the counter.',
    parts: [
      { id: 'iriguchi', w: '入口《いりぐち》', en: 'entrance', lv: 'N4', x: 38, y: 140 },
      { id: 'kasatate', w: '傘立《かさた》て', en: 'umbrella stand', lv: 'N4', x: 33, y: 282 },
      { id: 'kutsubako', w: '靴箱《くつばこ》', en: 'shoe shelf (shoe lockers)', lv: 'N4', x: 103, y: 186 },
      { id: 'surippa', w: 'スリッパ', en: 'slippers', lv: 'N4', x: 93, y: 297 },
      { id: 'tokei', w: '時計《とけい》', en: 'clock', lv: 'N5', x: 176, y: 58 },
      { id: 'bangou', w: '番号《ばんごう》', en: 'number (on your ticket)', lv: 'N4', x: 160, y: 166 },
      { id: 'taionkei', w: '体温計《たいおんけい》', en: 'thermometer', lv: 'N4', x: 206, y: 110 },
      { id: 'masuku', w: 'マスク', en: 'mask', lv: 'N4', x: 246, y: 110 },
      { id: 'uketsuke', w: '受付《うけつけ》', en: 'reception (desk)', lv: 'N4', x: 236, y: 222 },
      { id: 'hokenshou', w: '保険証《ほけんしょう》', en: 'health insurance card', lv: 'N3', x: 278, y: 142 },
      { id: 'shinsatsuken', w: '診察券《しんさつけん》', en: 'patient card (of the clinic)', lv: 'N3', x: 320, y: 143 },
      { id: 'kaikei', w: '会計《かいけい》', en: 'payment window, cashier', lv: 'N3', x: 374, y: 96 },
      { id: 'okane', w: 'お金《かね》', en: 'money', lv: 'N5', x: 392, y: 163 },
      { id: 'monshinhyou', w: '問診票《もんしんひょう》', en: 'medical questionnaire', lv: 'N3', x: 186, y: 330 },
      { id: 'boorupen', w: 'ボールペン', en: 'ballpoint pen', lv: 'N5', x: 252, y: 338 },
      { id: 'isu', w: '椅子《いす》', en: 'chair, seat', lv: 'N5', x: 300, y: 308 }
    ],
    say: [
      { ja: '初《はじ》めて 来《き》ました。 受付《うけつけ》 は どこ です か。', en: 'This is my first visit. Where is the reception?', p: 'uketsuke' },
      { ja: '保険証《ほけんしょう》 を お持《も》ち です か。', en: 'Do you have your health insurance card with you?', p: 'hokenshou' },
      { ja: '次《つぎ》 から は、 この 診察券《しんさつけん》 を 出《だ》して ください。', en: 'From next time, please show this patient card.', p: 'shinsatsuken' },
      { ja: 'こちら の 問診票《もんしんひょう》 に、 今日《きょう》 の 症状《しょうじょう》 を 書《か》いて ください。', en: "Please write today's symptoms on this questionnaire.", p: 'monshinhyou' },
      { ja: '体温計《たいおんけい》 で 熱《ねつ》 を 測《はか》って ください。', en: 'Please take your temperature with the thermometer.', p: 'taionkei' },
      { ja: '咳《せき》 が 出《で》る ので、 マスク を して 来《き》ました。', en: 'I have a cough, so I came wearing a mask.', p: 'masuku' },
      { ja: 'ここ で 靴《くつ》 を 脱《ぬ》いで、 スリッパ に 履《は》き替《か》えて ください。', en: 'Please take off your shoes here and change into slippers.', p: 'surippa' },
      { ja: '雨《あめ》 の 日《ひ》 は、 傘《かさ》 を 傘立《かさた》て に 入《い》れて ください。', en: 'On rainy days, please put your umbrella in the umbrella stand.', p: 'kasatate' },
      { ja: 'お名前《なまえ》 を 呼《よ》ばれる まで、 椅子《いす》 に 座《すわ》って お待《ま》ち ください。', en: 'Please sit and wait until your name is called.', p: 'isu' },
      { ja: '診察《しんさつ》 が 終《お》わったら、 会計《かいけい》 の 前《まえ》 で お待《ま》ち ください。', en: 'When the consultation is over, please wait in front of the payment window.', p: 'kaikei' }
    ] }
]);
