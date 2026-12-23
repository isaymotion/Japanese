/* DRAFT: all Japanese here is a draft until a native Japanese-speaking clinician reviews it. */
/* Picture sets added in 1.6.0: Living in Japan (part 2). Notation: tools/AUTHORING.md. Shape: the header of picture-sets-body.js.
   Set ids and part ids are permanent: append only. */
window.PICTURE_SETS = (window.PICTURE_SETS || []).concat([
  { id: 'gomi', group: 'life', title: 'Rubbish day', lv: 'N4', kind: 'diagram', art: 'gomi',
    intro: 'A neighbourhood rubbish collection point: the collection-day board, the main kinds of rubbish and the things people sort. Rules differ by town: check your town\'s chart.',
    parts: [
      { id: 'karendaa', w: 'カレンダー', en: 'collection-day calendar', lv: 'N5', x: 80, y: 22 },
      { id: 'netto', w: 'ネット', en: 'net (over the rubbish bags)', lv: 'N4', x: 218, y: 132 },
      { id: 'gomibukuro', w: 'ごみ袋《ぶくろ》', en: 'rubbish bag', lv: 'N4', x: 375, y: 132 },
      { id: 'moerugomi', w: '燃《も》えるごみ', en: 'burnable rubbish', lv: 'N3', x: 47, y: 274 },
      { id: 'moenaigomi', w: '燃《も》えないごみ', en: 'non-burnable rubbish', lv: 'N3', x: 131, y: 274 },
      { id: 'shigengomi', w: '資源《しげん》ごみ', en: 'recyclables', lv: 'N3', x: 215, y: 274 },
      { id: 'isu', w: '椅子《いす》', en: 'chair', lv: 'N5', x: 360, y: 236 },
      { id: 'shinbun', w: '新聞《しんぶん》', en: 'newspaper', lv: 'N5', x: 44, y: 405 },
      { id: 'danbooru', w: '段《だん》ボール', en: 'cardboard, cardboard box', lv: 'N3', x: 130, y: 392 },
      { id: 'pettobotoru', w: 'ペットボトル', en: 'plastic (PET) bottle', lv: 'N4', x: 200, y: 400 },
      { id: 'raberu', w: 'ラベル', en: 'label', lv: 'N4', x: 234, y: 365 },
      { id: 'kyappu', w: 'キャップ', en: 'bottle cap', lv: 'N4', x: 235, y: 396 },
      { id: 'kan', w: '缶《かん》', en: 'can, tin', lv: 'N4', x: 279, y: 400 },
      { id: 'bin', w: '瓶《びん》', en: 'glass bottle', lv: 'N4', x: 331, y: 404 },
      { id: 'denchi', w: '電池《でんち》', en: 'battery', lv: 'N4', x: 379, y: 410 },
      { id: 'kasa', w: '傘《かさ》', en: 'umbrella', lv: 'N5', x: 290, y: 256 }
    ],
    say: [
      { ja: '何曜日《なんようび》 に 何《なに》 を 出《だ》す か、 カレンダー で 確《たし》かめましょう。', en: 'Let us check on the calendar what goes out on which day.', p: 'karendaa' },
      { ja: '台所《だいどころ》 の 生《なま》ごみ は、 水《みず》 を よく 切《き》って から 燃《も》える ごみ に 出《だ》します。', en: 'I drain kitchen scraps well and then put them out with the burnable rubbish.', p: 'moerugomi' },
      { ja: '古《ふる》い お皿《さら》 が 燃《も》えない ごみ か どう か、 町《まち》 の 案内《あんない》 を 見《み》て 確《たし》かめます。', en: 'I check the town\'s guide to see whether old plates go with the non-burnable rubbish.', p: 'moenaigomi' },
      { ja: 'カラス が ごみ を 散《ち》らかさない ように、 ネット を しっかり かけます。', en: 'We put the net over properly so that crows do not scatter the rubbish.', p: 'netto' },
      { ja: 'におい が 出《で》ない ように、 ごみ袋《ぶくろ》 の 口《くち》 は しっかり 結《むす》んで ください。', en: 'Please tie the top of the rubbish bag tightly so that it does not smell.', p: 'gomibukuro' },
      { ja: 'ペットボトル は 中《なか》 を 水《みず》 で すすいで から 出《だ》します。', en: 'I rinse plastic bottles out with water before putting them out.', p: 'pettobotoru' },
      { ja: 'キャップ は 外《はず》して、 別《べつ》 に 出《だ》します。', en: 'I take the cap off and put it out separately.', p: 'kyappu' },
      { ja: '瓶《びん》 は 割《わ》れない ように、 そっと 置《お》いて ください。', en: 'Please put glass bottles down gently so that they do not break.', p: 'bin' },
      { ja: 'まとめた 新聞《しんぶん》 は 重《おも》い ので、 腰《こし》 に 気《き》 を つけて 運《はこ》びましょう。', en: 'A bundle of newspapers is heavy, so carry it with care for your back.', p: 'shinbun' },
      { ja: '使《つか》わなく なった 椅子《いす》 の 出《だ》し方《かた》 は、 町《まち》 の 窓口《まどぐち》 で 聞《き》いて ください。', en: 'For how to put out a chair you no longer use, please ask at the town office counter.', p: 'isu' }
    ] },

  { id: 'city-office', group: 'life', title: 'At the city office', lv: 'N4', kind: 'diagram', art: 'city-office',
    intro: 'A counter at a city or ward office: taking a number, filling in a form at the writing desk and being called to a window.',
    parts: [
      { id: 'tokei', w: '時計《とけい》', en: 'clock', lv: 'N5', x: 34, y: 36 },
      { id: 'bangou', w: '番号《ばんごう》', en: 'number (on the display)', lv: 'N4', x: 150, y: 38 },
      { id: 'toire', w: 'トイレ', en: 'toilet (sign)', lv: 'N5', x: 256, y: 56 },
      { id: 'erebeetaa', w: 'エレベーター', en: 'lift, elevator', lv: 'N5', x: 374, y: 116 },
      { id: 'madoguchi', w: '窓口《まどぐち》', en: 'counter window', lv: 'N3', x: 304, y: 128 },
      { id: 'shokuin', w: '職員《しょくいん》', en: 'staff member', lv: 'N3', x: 82, y: 140 },
      { id: 'pasokon', w: 'パソコン', en: 'computer', lv: 'N4', x: 226, y: 150 },
      { id: 'shoumeisho', w: '証明書《しょうめいしょ》', en: 'certificate', lv: 'N3', x: 120, y: 182 },
      { id: 'fuutou', w: '封筒《ふうとう》', en: 'envelope', lv: 'N4', x: 212, y: 212 },
      { id: 'annai', w: '案内《あんない》', en: 'information (desk)', lv: 'N4', x: 372, y: 274 },
      { id: 'kikai', w: '機械《きかい》', en: 'machine (for number tickets)', lv: 'N4', x: 36, y: 290 },
      { id: 'youshi', w: '用紙《ようし》', en: 'form (to fill in)', lv: 'N3', x: 122, y: 315 },
      { id: 'pen', w: 'ペン', en: 'pen', lv: 'N5', x: 173, y: 315 },
      { id: 'hanko', w: 'はんこ', en: 'personal name seal', lv: 'N4', x: 214, y: 278 },
      { id: 'tsukue', w: '机《つくえ》', en: 'desk (for writing)', lv: 'N5', x: 230, y: 342 },
      { id: 'isu', w: '椅子《いす》', en: 'chair', lv: 'N5', x: 341, y: 344 }
    ],
    say: [
      { ja: '気分《きぶん》 が 悪《わる》く なったら、 近《ちか》く の 職員《しょくいん》 に 声《こえ》 を かけて ください。', en: 'If you start to feel unwell, please speak to a member of staff nearby.', p: 'shokuin' },
      { ja: '足《あし》 が 痛《いた》い 方《かた》 は、 椅子《いす》 に 座《すわ》って お待《ま》ち ください。', en: 'If your legs hurt, please sit on a chair while you wait.', p: 'isu' },
      { ja: '階段《かいだん》 が つらい 方《かた》 は、 エレベーター を お使《つか》い ください。', en: 'If the stairs are hard for you, please use the lift.', p: 'erebeetaa' },
      { ja: 'どこ に 行《い》けば いい か、 まず 案内《あんない》 で 聞《き》きましょう。', en: 'First, ask at the information desk where you should go.', p: 'annai' },
      { ja: 'まず、 あの 機械《きかい》 の ボタン を 押《お》して、 紙《かみ》 を 取《と》って ください。', en: 'First, press the button on that machine and take a slip.', p: 'kikai' },
      { ja: '二番《にばん》 の 窓口《まどぐち》 へ どうぞ。', en: 'Please go to window number two.', p: 'madoguchi' },
      { ja: 'この 用紙《ようし》 に お名前《なまえ》 と ご住所《じゅうしょ》 を 書《か》いて ください。', en: 'Please write your name and address on this form.', p: 'youshi' },
      { ja: 'はんこ は お持《も》ち です か。', en: 'Do you have your name seal with you?', p: 'hanko' },
      { ja: '証明書《しょうめいしょ》 が できました。 お名前《なまえ》 に 間違《まちが》い が ない か 見《み》て ください。', en: 'Your certificate is ready. Please check that your name is correct.', p: 'shoumeisho' },
      { ja: '書類《しょるい》 が 折《お》れない ように、 封筒《ふうとう》 に 入《い》れて お渡《わた》しします。', en: 'I will put the papers in an envelope for you so they do not get folded.', p: 'fuutou' }
    ] }
]);
