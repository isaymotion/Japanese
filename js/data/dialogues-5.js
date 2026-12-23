/* DRAFT: all Japanese here is a draft until a native Japanese-speaking clinician reviews it. */
/* Dialogues part 5: Living in Japan (1.6.0). DRAFT FOR REVIEW by a native Japanese speaker. Shape: see js/data/dialogues.js. */
window.DIALOGUES = window.DIALOGUES || [];
window.DIALOGUES.push(
  {
    id: 'konbini-de', level: 'N5', topic: 'life', title: "At the convenience store",
    roles: ['You (customer)', 'Shop assistant'], you: 0,
    lines: [
      [0, "すみません、 これ を お願《ねが》いします。", "Excuse me, I'll take these, please."],
      [1, "いらっしゃいませ。 お弁当《べんとう》 は 温《あたた》めます か。", "Welcome. Shall I warm up the boxed lunch?"],
      [0, "はい、 お願《ねが》いします。", "Yes, please."],
      [1, "お箸《はし》 は お付《つ》け します か。", "Would you like chopsticks?"],
      [0, "はい、 一《ひと》つ お願《ねが》いします。", "Yes, one pair, please."],
      [1, "袋《ふくろ》 は ご利用《りよう》 です か。", "Will you be using a bag?"],
      [0, "いいえ、 大丈夫《だいじょうぶ》 です。 自分《じぶん》 の 袋《ふくろ》 が あります。", "No, I'm fine. I have my own bag."],
      [1, "かしこまりました。 全部《ぜんぶ》 で 六百五十円《ろっぴゃくごじゅうえん》 に なります。", "Certainly. That comes to 650 yen altogether."],
      [0, "カード で 払《はら》えます か。", "Can I pay by card?"],
      [1, "はい。 こちら に カード を タッチして ください。", "Yes. Please touch your card here."],
      [0, "はい。 レシート を もらえます か。", "OK. Could I have the receipt?"],
      [1, "はい、 こちら レシート です。 お弁当《べんとう》、 お待《ま》たせ しました。", "Yes, here is your receipt. And here is your lunch. Sorry to keep you waiting."],
      [0, "ありがとう ございます。 あ、 熱《あつ》い です ね。", "Thank you. Oh, it's hot."],
      [1, "はい、 熱《あつ》い ので、 気《き》 を つけて ください。 ありがとう ございました。", "Yes, it's hot, so please be careful. Thank you very much."]
    ]
  },
  {
    id: 'eki-de-kiku', level: 'N5', topic: 'life', title: "Asking at the station",
    roles: ['You (passenger)', 'Station staff'], you: 0,
    lines: [
      [0, "すみません。 さくら台《だい》 へ 行《い》きたい です。 何番線《なんばんせん》 です か。", "Excuse me. I want to go to Sakuradai. Which platform is it?"],
      [1, "さくら台《だい》 です ね。 三番線《さんばんせん》 です。 あちら の 階段《かいだん》 を 上《あ》がって ください。", "Sakuradai. It's platform 3. Please go up those stairs."],
      [0, "三番線《さんばんせん》 です ね。 さくら台《だい》 まで どの ぐらい かかります か。", "Platform 3. How long does it take to Sakuradai?"],
      [1, "二十分《にじゅっぷん》 ぐらい です。 次《つぎ》 の 電車《でんしゃ》 は 十時五分《じゅうじごふん》 です。", "About twenty minutes. The next train is at 10:05."],
      [0, "乗《の》り換《か》え は あります か。", "Do I have to change trains?"],
      [1, "いいえ、 乗《の》り換《か》え なし で 行《い》けます よ。", "No, you can go there without changing."],
      [0, "よかった。 それから、 この カード に チャージしたい です。", "Good. Also, I'd like to top up this travel card."],
      [1, "チャージ は あちら の 券売機《けんばいき》 で できます。", "You can top it up at the ticket machine over there."],
      [0, "初《はじ》めて なので、 やり方《かた》 を 教《おし》えて ください。", "It's my first time, so please show me how."],
      [1, "はい。 まず、 カード を ここ に 入《い》れて ください。 それから 「チャージ」 を 押《お》して ください。", "Sure. First, put the card in here. Then press \"Top up\"."],
      [0, "千円《せんえん》 入《い》れます。 これ で いい です か。", "I'll put in 1,000 yen. Is this right?"],
      [1, "はい、 大丈夫《だいじょうぶ》 です。 カード を 取《と》って ください。", "Yes, that's fine. Please take your card."],
      [0, "できました。 ありがとう ございます。", "Done. Thank you very much."],
      [1, "どういたしまして。 三番線《さんばんせん》 は 右《みぎ》 の 階段《かいだん》 です よ。", "You're welcome. Platform 3 is up the stairs on the right."]
    ]
  },
  {
    id: 'gomi-no-hi', level: 'N5', topic: 'life', title: "Rubbish day",
    roles: ['You (new resident)', 'Ms. Noguchi (neighbour)'], you: 0,
    lines: [
      [1, "おはよう ございます。 隣《となり》 の 部屋《へや》 の 方《かた》 です か。", "Good morning. Are you the person in the next flat?"],
      [0, "はい。 サントス です。 先週《せんしゅう》 フィリピン から 来《き》ました。 よろしく お願《ねが》いします。", "Yes. I'm Santos. I came from the Philippines last week. Nice to meet you."],
      [1, "野口《のぐち》 です。 よろしく。 ゴミ の 日《ひ》 は もう 知《し》って います か。", "I'm Noguchi. Nice to meet you. Do you know the rubbish days yet?"],
      [0, "いいえ、 まだ 知《し》りません。 教《おし》えて ください。", "No, I don't know them yet. Please tell me."],
      [1, "ここ では、 燃《も》える ゴミ は 月曜日《げつようび》 と 木曜日《もくようび》 です。 朝《あさ》 出《だ》して ください。", "Here, burnable rubbish goes out on Mondays and Thursdays. Please put it out in the morning."],
      [0, "月曜日《げつようび》 と 木曜日《もくようび》 です ね。 ペットボトル は どう します か。", "Mondays and Thursdays. What do I do with plastic bottles?"],
      [1, "ペットボトル と 缶《かん》 は 水曜日《すいようび》 です。 キャップ と ラベル は 取《と》って ください ね。", "Plastic bottles and cans are on Wednesdays. Please take off the caps and labels."],
      [0, "キャップ は どこ に 出《だ》します か。", "Where do the caps go?"],
      [1, "キャップ は プラスチック と 一緒《いっしょ》 です。 金曜日《きんようび》 です よ。", "The caps go with the plastics. That's on Fridays."],
      [0, "たくさん あります ね。 フィリピン と 違《ちが》います。", "There's a lot. It's different from the Philippines."],
      [1, "ゴミ の ルール は 町《まち》 に よって 違《ちが》います。 日本人《にほんじん》 も よく 間違《まちが》えます よ。", "Rubbish rules are different in every town. Even Japanese people often get them wrong."],
      [0, "そう です か。 ゴミ の カレンダー は あります か。", "Really? Is there a rubbish calendar?"],
      [1, "ゴミ置《お》き場《ば》 に あります よ。 一緒《いっしょ》 に 見《み》ましょう。", "There's one at the collection point. Let's look at it together."],
      [0, "ありがとう ございます。 とても 助《たす》かります。", "Thank you very much. That's a big help."],
      [1, "いいえ。 わからない こと が あったら、 いつ でも 聞《き》いて ください ね。", "Not at all. If there's anything you don't understand, ask me any time."]
    ]
  },
  {
    id: 'yakkyoku-de', level: 'N4', topic: 'life', title: "At a pharmacy, for a cold",
    roles: ['You (customer)', 'Pharmacist'], you: 0,
    lines: [
      [1, "こんにちは。 どう されました か。", "Hello. What seems to be the trouble?"],
      [0, "風邪《かぜ》 を ひいた みたい です。 喉《のど》 が 痛《いた》くて、 鼻水《はなみず》 も 出《で》ます。", "I think I've caught a cold. My throat hurts, and I have a runny nose."],
      [1, "そう です か。 いつ から です か。", "I see. Since when?"],
      [0, "おととい から です。 少《すこ》し 咳《せき》 も 出《で》ます。", "Since the day before yesterday. I have a bit of a cough too."],
      [1, "熱《ねつ》 は あります か。", "Do you have a fever?"],
      [0, "昨日《きのう》 の 夜《よる》 は 少《すこ》し ありました が、 今《いま》 は ありません。", "I had a slight one last night, but not now."],
      [1, "薬《くすり》 や 食《た》べ物《もの》 で、 アレルギー が 出《で》た こと は あります か。", "Have you ever had an allergy to a medicine or a food?"],
      [0, "いいえ、 アレルギー は ありません。", "No, I don't have any allergies."],
      [1, "今《いま》、 ほか に 飲《の》んで いる 薬《くすり》 は あります か。", "Are you taking any other medicines at the moment?"],
      [0, "いいえ、 何《なに》 も 飲《の》んで いません。", "No, I'm not taking anything."],
      [1, "わかりました。 では、 こちら の 風邪薬《かぜぐすり》 は いかが でしょう か。 喉《のど》 と 鼻《はな》 に 効《き》きます。", "All right. Then how about this cold medicine? It works for the throat and nose."],
      [0, "ありがとう ございます。 どう やって 飲《の》めば いい です か。", "Thank you. How should I take it?"],
      [1, "箱《はこ》 に 書《か》いて ある とおり に 飲《の》んで ください。 飲《の》む 前《まえ》 に、 説明書《せつめいしょ》 を よく 読《よ》んで ください ね。", "Please take it exactly as it says on the box. Read the leaflet carefully before you take it."],
      [0, "わかりました。 よく ならなかったら、 どう したら いい です か。", "I see. What should I do if it doesn't get better?"],
      [1, "症状《しょうじょう》 が 続《つづ》いたり、 ひどく なったり したら、 病院《びょういん》 で 診《み》て もらって ください。", "If the symptoms go on or get worse, please see a doctor."],
      [0, "はい、 そう します。 ありがとう ございました。", "Yes, I'll do that. Thank you very much."]
    ]
  },
  {
    id: 'kurinikku-uketsuke', level: 'N4', topic: 'life', title: "First visit at a clinic reception",
    roles: ['You (patient)', 'Receptionist'], you: 0,
    lines: [
      [0, "すみません。 初《はじ》めて なん です が、 診察《しんさつ》 を お願《ねが》いできます か。", "Excuse me. It's my first time here. Could I see the doctor?"],
      [1, "こんにちは。 保険証《ほけんしょう》 は お持《も》ち です か。", "Hello. Do you have your health insurance card?"],
      [0, "はい、 こちら です。", "Yes, here it is."],
      [1, "お預《あず》かり します。 では、 この 問診票《もんしんひょう》 に 記入《きにゅう》して ください。", "I'll hold on to it for now. Then please fill in this questionnaire."],
      [0, "英語《えいご》 の 問診票《もんしんひょう》 は あります か。", "Do you have the questionnaire in English?"],
      [1, "申《もう》し訳《わけ》 ありません、 日本語《にほんご》 の もの しか ありません。 わからない ところ は お聞《き》き ください。", "I'm sorry, we only have it in Japanese. Please ask about any part you don't understand."],
      [0, "はい。 あの、 この 「既往歴《きおうれき》」 は 何《なん》 です か。", "OK. Um, what does this word here mean?"],
      [1, "今《いま》 まで に かかった 大《おお》きな 病気《びょうき》 の こと です。 なければ 「なし」 に 丸《まる》 を つけて ください。", "It means serious illnesses you've had before. If you haven't had any, please circle \"none\"."],
      [0, "書《か》けました。 お願《ねが》いします。", "I've finished. Here you are."],
      [1, "ありがとう ございます。 こちら が 診察券《しんさつけん》 です。 次《つぎ》 から は これ を 出《だ》して ください。", "Thank you. This is your patient card. From next time, please show this."],
      [0, "わかりました。 どの ぐらい 待《ま》ちます か。", "I see. How long will I wait?"],
      [1, "三十分《さんじゅっぷん》 ぐらい です。 お呼《よ》び する まで、 あちら で お待《ま》ち ください。", "About thirty minutes. Please wait over there until we call you."],
      [0, "すみません、 会計《かいけい》 は ここ で いい です か。", "(Later, after seeing the doctor) Excuse me, do I pay here?"],
      [1, "はい、 お会計《かいけい》 は こちら の 窓口《まどぐち》 です。 サントスさん、 お待《ま》たせ しました。", "Yes, you pay here at this counter. Mr. Santos, thank you for waiting."],
      [0, "カード で 払《はら》えます か。", "Can I pay by card?"],
      [1, "申《もう》し訳《わけ》 ございません、 現金《げんきん》 だけ に なります。 では、 お大事《だいじ》 に どうぞ。", "I'm very sorry, we only take cash. Take care of yourself."]
    ]
  },
  {
    id: 'shiyakusho-de', level: 'N4', topic: 'life', title: "At the city office",
    roles: ['You (resident)', 'Counter staff'], you: 0,
    lines: [
      [0, "すみません。 住民票《じゅうみんひょう》 は この 窓口《まどぐち》 で いい です か。", "Excuse me. Is this the right counter for a resident certificate?"],
      [1, "はい、 こちら です。 先《さき》 に あの 機械《きかい》 で 番号札《ばんごうふだ》 を 取《と》って ください。", "Yes, it's here. First, please take a number ticket from that machine."],
      [0, "あ、 すみません。 番号札《ばんごうふだ》 を 取《と》って きます。", "Oh, sorry. I'll go and take a ticket."],
      [1, "それから、 待《ま》って いる 間《あいだ》 に、 この 申請書《しんせいしょ》 に 記入《きにゅう》して ください。", "And while you wait, please fill in this application form."],
      [0, "四十二番《よんじゅうにばん》 です。 申請書《しんせいしょ》 は これ で 大丈夫《だいじょうぶ》 でしょう か。", "(Later) I'm number 42. Is this form all right?"],
      [1, "拝見《はいけん》します。 ここ に 生年月日《せいねんがっぴ》 も 書《か》いて いただけます か。", "Let me see. Could you also write your date of birth here?"],
      [0, "すみません、 忘《わす》れて いました。 はい、 書《か》きました。", "Sorry, I forgot. There, I've written it."],
      [1, "ありがとう ございます。 では、 ご本人《ほんにん》 の 確認《かくにん》 が できる もの を 見《み》せて いただけます か。", "Thank you. Now, could I see something that shows who you are?"],
      [0, "どんな もの が いい です か。", "What kind of thing do you need?"],
      [1, "写真《しゃしん》 の ついた カード など です。 お持《も》ち でしょう か。", "A card with your photo on it, for example. Do you have one?"],
      [0, "すみません、 今日《きょう》 は 家《いえ》 に 忘《わす》れて しまいました。", "I'm sorry, I've left it at home today."],
      [1, "そう です か。 申《もう》し訳《わけ》 ございません が、 また 今度《こんど》 お持《も》ち いただけます か。", "I see. I'm very sorry, but could you bring it another time?"],
      [0, "わかりました。 では、 別《べつ》 の 日《ひ》 に また 来《き》ます。 この 申請書《しんせいしょ》 は 持《も》って 帰《かえ》って も いい です か。", "I understand. Then I'll come back another day. May I take this form home?"],
      [1, "はい、 どうぞ。 次《つぎ》 は この 申請書《しんせいしょ》 と、 写真《しゃしん》 の ついた カード を お持《も》ち ください。", "Yes, of course. Next time, please bring this form and a card with your photo."],
      [0, "はい。 窓口《まどぐち》 は 何時《なんじ》 まで です か。", "OK. Until what time is the counter open?"],
      [1, "曜日《ようび》 に よって 違《ちが》います ので、 入《い》り口《ぐち》 の 案内《あんない》 を 見《み》て ください。", "It depends on the day of the week, so please check the notice at the entrance."]
    ]
  },
  {
    id: 'kyuukyuu-119', level: 'N4', topic: 'life', title: "Calling 119 for a neighbour",
    roles: ['You (caller)', '119 operator'], you: 0,
    lines: [
      [1, "はい、 ｜119番《ひゃくじゅうきゅうばん》 消防《しょうぼう》 です。 火事《かじ》 です か、 救急《きゅうきゅう》 です か。", "This is 119, fire service. Is it a fire or an ambulance?"],
      [0, "救急《きゅうきゅう》 です。 隣《となり》 の 人《ひと》 の 具合《ぐあい》 が 悪《わる》い です。", "An ambulance. My neighbour is unwell."],
      [1, "わかりました。 住所《じゅうしょ》 を 教《おし》えて ください。", "All right. Please tell me the address."],
      [0, "みどり町《ちょう》 三丁目《さんちょうめ》 の さくら アパート、 ｜102号室《ひゃくにごうしつ》 です。", "Sakura Apartments, Midori-chō 3-chōme, room 102."],
      [1, "さくら アパート の ｜102号室《ひゃくにごうしつ》 です ね。 どう されました か。", "Sakura Apartments, room 102. What happened?"],
      [0, "隣《となり》 の 森下《もりした》さん が、 ふらふら する と 言《い》って、 廊下《ろうか》 に 座《すわ》り込《こ》んで しまいました。", "My neighbour Mr. Morishita said he felt dizzy and sat down in the corridor."],
      [1, "声《こえ》 を かけたら、 答《こた》えます か。 息《いき》 は して います か。", "Does he answer when you speak to him? Is he breathing?"],
      [0, "はい、 答《こた》えます。 息《いき》 も ふつう に して います。", "Yes, he answers. He's breathing normally too."],
      [1, "森下《もりした》さん は おいくつ ぐらい です か。", "About how old is Mr. Morishita?"],
      [0, "八十歳《はちじゅっさい》 ぐらい だ と 思《おも》います。", "I think he's about eighty."],
      [1, "わかりました。 今《いま》、 救急車《きゅうきゅうしゃ》 が そちら に 向《む》かって います。", "All right. An ambulance is on its way to you now."],
      [0, "ありがとう ございます。 私《わたし》 は 何《なに》 を すれば いい です か。", "Thank you. What should I do?"],
      [1, "救急車《きゅうきゅうしゃ》 が 着《つ》く まで、 森下《もりした》さん の そば に いて ください。 ドア の 鍵《かぎ》 も 開《あ》けて おいて ください。", "Please stay with Mr. Morishita until the ambulance arrives. Please also unlock the door."],
      [0, "わかりました。 そば に いて、 鍵《かぎ》 を 開《あ》けて おきます。", "I understand. I'll stay with him and unlock the door."],
      [1, "最後《さいご》 に、 お名前《なまえ》 を 教《おし》えて ください。 必要《ひつよう》 な とき は、 こちら から この 電話《でんわ》 に かけ直《なお》します。", "Lastly, please tell me your name. If needed, we will call you back on this phone."],
      [0, "サントス です。 よろしく お願《ねが》いします。", "My name is Santos. Thank you for your help."]
    ]
  }
);
