/* DRAFT: all Japanese here is a draft until a native Japanese-speaking clinician reviews it. */
/* Picture sets added in 1.6.0: Living in Japan (part 3). Notation: tools/AUTHORING.md. Shape: the header of picture-sets-body.js.
   Set ids and part ids are permanent: append only. */
window.PICTURE_SETS = (window.PICTURE_SETS || []).concat([
  { id: 'bousai', group: 'life', title: 'Ready for an earthquake', lv: 'N4', kind: 'diagram', art: 'bousai',
    intro: 'A room made ready for an earthquake: a packed backpack, a table to shelter under, shelves fixed to the wall and shoes by the bed. Rules differ by town: check your town\'s guide.',
    parts: [
      { id: 'mado', w: '窓《まど》', en: 'window', lv: 'N5', x: 95, y: 58 },
      { id: 'chizu', w: '地図《ちず》', en: 'map (of the evacuation area)', lv: 'N5', x: 190, y: 80 },
      { id: 'tana', w: '棚《たな》', en: 'shelf (fixed to the wall)', lv: 'N4', x: 357, y: 82 },
      { id: 'kyuukyuubako', w: '救急箱《きゅうきゅうばこ》', en: 'first-aid box', lv: 'N3', x: 341, y: 130 },
      { id: 'rajio', w: 'ラジオ', en: 'radio', lv: 'N5', x: 371, y: 200 },
      { id: 'mizu', w: '水《みず》', en: 'water (bottled)', lv: 'N5', x: 356, y: 270 },
      { id: 'moufu', w: '毛布《もうふ》', en: 'blanket', lv: 'N4', x: 100, y: 258 },
      { id: 'beddo', w: 'ベッド', en: 'bed', lv: 'N5', x: 40, y: 286 },
      { id: 'teeburu', w: 'テーブル', en: 'table (to shelter under)', lv: 'N5', x: 218, y: 234 },
      { id: 'shoukaki', w: '消火器《しょうかき》', en: 'fire extinguisher', lv: 'N3', x: 292, y: 280 },
      { id: 'kaichuudentou', w: '懐中電灯《かいちゅうでんとう》', en: 'torch, flashlight', lv: 'N3', x: 24, y: 361 },
      { id: 'kutsu', w: '靴《くつ》', en: 'shoes (by the bed)', lv: 'N5', x: 104, y: 370 },
      { id: 'ryukku', w: 'リュック', en: 'backpack (the emergency bag)', lv: 'N4', x: 194, y: 372 },
      { id: 'herumetto', w: 'ヘルメット', en: 'helmet', lv: 'N4', x: 252, y: 390 },
      { id: 'denchi', w: '電池《でんち》', en: 'battery, batteries', lv: 'N4', x: 334, y: 394 }
    ],
    say: [
      { ja: '揺《ゆ》れた とき は、 テーブル の 下《した》 に 入《はい》って ください。', en: 'When it shakes, get under the table.', p: 'teeburu' },
      { ja: '揺《ゆ》れて いる 間《あいだ》 は、 窓《まど》 から 離《はな》れて ください。', en: 'While it is shaking, please stay away from the window.', p: 'mado' },
      { ja: '頭《あたま》 を 守《まも》る ため に、 ヘルメット を 用意《ようい》して います。', en: 'I keep a helmet ready to protect my head.', p: 'herumetto' },
      { ja: '救急箱《きゅうきゅうばこ》 に いつも 飲《の》んで いる 薬《くすり》 の メモ も 入《い》れました。', en: 'I also put a note of the medicine I always take in the first-aid box.', p: 'kyuukyuubako' },
      { ja: '夜《よる》 でも すぐ 歩《ある》ける ように、 寝《ね》る 所《ところ》 の 近《ちか》く に 靴《くつ》 を 置《お》いて います。', en: 'I keep shoes near where I sleep so that I can walk straight away, even at night.', p: 'kutsu' },
      { ja: '棚《たな》 は 壁《かべ》 に しっかり 留《と》めて あります。', en: 'The shelves are firmly fixed to the wall.', p: 'tana' },
      { ja: '電気《でんき》 が つかない とき は、 懐中電灯《かいちゅうでんとう》 を 使《つか》います。', en: 'When the lights do not come on, I use the torch.', p: 'kaichuudentou' },
      { ja: '家族《かぞく》 と 一緒《いっしょ》 に 地図《ちず》 を 見《み》て、 避難《ひなん》する 場所《ばしょ》 を 確《たし》かめました。', en: 'With my family, I looked at the map and checked the place to evacuate to.', p: 'chizu' },
      { ja: 'ラジオ で 町《まち》 の ニュース を 聞《き》く こと が できます。', en: 'You can hear the local news on the radio.', p: 'rajio' },
      { ja: 'リュック に 大切《たいせつ》 な もの を まとめて 入《い》れて あります。', en: 'I have put the important things together in the backpack.', p: 'ryukku' }
    ] },

  { id: 'delivery', group: 'life', title: 'Post and parcels', lv: 'N5', kind: 'diagram', art: 'delivery',
    intro: 'The front of a home with its letterbox, intercom and parcel delivery box, a delivery person with a parcel, and the post laid out on the table inside.',
    parts: [
      { id: 'shinbun', w: '新聞《しんぶん》', en: 'newspaper', lv: 'N5', x: 84, y: 78 },
      { id: 'posuto', w: 'ポスト', en: 'letterbox', lv: 'N5', x: 60, y: 134 },
      { id: 'intaahon', w: 'インターホン', en: 'intercom, doorbell', lv: 'N3', x: 131, y: 141 },
      { id: 'doa', w: 'ドア', en: 'door', lv: 'N5', x: 196, y: 150 },
      { id: 'takuhaibokkusu', w: '宅配《たくはい》ボックス', en: 'parcel delivery box', lv: 'N3', x: 278, y: 178 },
      { id: 'haitatsuin', w: '配達員《はいたついん》', en: 'delivery person', lv: 'N3', x: 376, y: 104 },
      { id: 'nimotsu', w: '荷物《にもつ》', en: 'parcel, package', lv: 'N4', x: 362, y: 150 },
      { id: 'fuutou', w: '封筒《ふうとう》', en: 'envelope', lv: 'N4', x: 26, y: 292 },
      { id: 'juusho', w: '住所《じゅうしょ》', en: 'address', lv: 'N4', x: 56, y: 330 },
      { id: 'kitte', w: '切手《きって》', en: 'postage stamp', lv: 'N5', x: 112, y: 312 },
      { id: 'tegami', w: '手紙《てがみ》', en: 'letter', lv: 'N5', x: 166, y: 318 },
      { id: 'hagaki', w: 'はがき', en: 'postcard', lv: 'N5', x: 264, y: 318 },
      { id: 'fuzaihyou', w: '不在票《ふざいひょう》', en: 'missed-delivery slip', lv: 'N3', x: 314, y: 320 },
      { id: 'denwa', w: '電話《でんわ》', en: 'phone', lv: 'N5', x: 376, y: 312 },
      { id: 'hanko', w: 'はんこ', en: 'personal seal (name stamp)', lv: 'N4', x: 51, y: 376 },
      { id: 'pen', w: 'ペン', en: 'pen', lv: 'N5', x: 244, y: 379 }
    ],
    say: [
      { ja: '病院《びょういん》 から 封筒《ふうとう》 が 来《き》ました。', en: 'An envelope came from the hospital.', p: 'fuutou' },
      { ja: '入院《にゅういん》して いる 友達《ともだち》 に はがき を 書《か》きました。', en: 'I wrote a postcard to a friend who is in hospital.', p: 'hagaki' },
      { ja: '重《おも》い 荷物《にもつ》 を 持《も》つ とき は、 腰《こし》 に 気《き》 を つけて ください。', en: 'When you carry a heavy parcel, take care of your back.', p: 'nimotsu' },
      { ja: '住所《じゅうしょ》 は ここ に 書《か》いて ください。', en: 'Please write your address here.', p: 'juusho' },
      { ja: 'インターホン が 鳴《な》った ので、 出《で》ました。', en: 'The intercom rang, so I answered it.', p: 'intaahon' },
      { ja: '配達員《はいたついん》さん に 「ありがとう ございます」 と 言《い》いました。', en: 'I said "thank you" to the delivery person.', p: 'haitatsuin' },
      { ja: '留守《るす》 の 間《あいだ》 に 不在票《ふざいひょう》 が 入《はい》って いました。', en: 'A missed-delivery slip was left while I was out.', p: 'fuzaihyou' },
      { ja: '電話《でんわ》 で もう 一度《いちど》 配達《はいたつ》 を 頼《たの》みました。', en: 'I asked by phone for it to be delivered again.', p: 'denwa' },
      { ja: '家《いえ》 に いない とき は、 宅配《たくはい》ボックス に 入《い》れて もらいます。', en: 'When I am not at home, I have it put in the parcel delivery box.', p: 'takuhaibokkusu' },
      { ja: 'ここ に はんこ を 押《お》して ください。', en: 'Please put your seal here.', p: 'hanko' }
    ] }
]);
