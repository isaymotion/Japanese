/* DRAFT: all Japanese here is a draft until a native Japanese-speaking clinician reviews it. */
/* Signs added in 1.6.0: Living in Japan. Shape: see js/data/signs.js. Ids continue from sg-120; append only. */
window.SIGNS.groups.push(
  { id: 'life', title: 'At home and in the neighbourhood', note: 'Signs at rubbish points, flats, shops and on the train. Rules differ by town: check your town\'s guide.' },
  { id: 'safety', title: 'Earthquakes and staying safe', note: 'Signs that show where to go and what to use in an earthquake or another emergency. Learn the ones near your home.' });
window.SIGNS.signs.push(
  /* life */
  { id: 'sg-121', g: 'life', ja: 'ごみ 集積所《しゅうせきじょ》', en: 'Rubbish collection point', lv: 'N3', style: 'plain', note: 'The place where your street puts out its rubbish. A board here usually shows which rubbish goes out on which day.' },
  { id: 'sg-122', g: 'life', ja: '燃《も》える ごみ', en: 'Burnable rubbish', lv: 'N4', style: 'plain', note: 'Kitchen waste, paper scraps and the like. Some towns write 可燃《かねん》 ごみ or 燃《も》やす ごみ. Check your town\'s chart.' },
  { id: 'sg-123', g: 'life', ja: '燃《も》えない ごみ', en: 'Non-burnable rubbish', lv: 'N4', style: 'plain', note: 'Also written 不燃《ふねん》 ごみ. What goes here differs by town: check your town\'s chart.' },
  { id: 'sg-124', g: 'life', ja: '資源《しげん》 ごみ', en: 'Recyclables', lv: 'N3', style: 'plain', note: 'Cans, bottles, paper and other things that can be used again. Many towns sort them further on separate days.' },
  { id: 'sg-125', g: 'life', ja: '粗大《そだい》 ごみ', en: 'Oversized rubbish', lv: 'N3', style: 'plain', note: 'Furniture and other large items. Do not leave them at the usual point: ask at the city office or check your town\'s guide.' },
  { id: 'sg-126', g: 'life', ja: 'ごみ は 収集日《しゅうしゅうび》 の 朝《あさ》 に 出《だ》して ください', en: 'Put rubbish out on the morning of collection day', lv: 'N4', style: 'blue', note: 'Not the night before. The time and the days are on the board at the collection point.' },
  { id: 'sg-127', g: 'life', ja: '靴《くつ》 を お脱《ぬ》ぎ ください', en: 'Please take your shoes off', lv: 'N4', style: 'blue', note: 'At the entrance of homes, clinics, temples and some restaurants. Leave your shoes on the shelf or the lower step.' },
  { id: 'sg-128', g: 'life', ja: '上履《うわば》き に 履《は》き替《か》えて ください', en: 'Please change into indoor shoes', lv: 'N3', style: 'blue', note: '上履《うわば》き are shoes worn only inside, at schools and some offices. Change into them at the entrance; clinics often say スリッパ (slippers) instead.' },
  { id: 'sg-129', g: 'life', ja: '携帯《けいたい》 電話《でんわ》 は マナーモード に', en: 'Set your phone to silent', lv: 'N4', style: 'blue', note: 'On trains, buses and in waiting rooms. マナーモード (manner mode) is the Japanese word for silent mode.' },
  { id: 'sg-130', g: 'life', ja: '通話《つうわ》 は ご遠慮《えんりょ》 ください', en: 'Please do not make phone calls', lv: 'N3', style: 'blue', note: 'ご遠慮《えんりょ》 ください is a polite way to say please do not. Step outside, or on a long-distance train go to the deck at the end of the carriage, to talk.' },
  { id: 'sg-131', g: 'life', ja: '撮影《さつえい》 禁止《きんし》', en: 'No photographs', lv: 'N3', style: 'red', note: 'Often in temples, museums and shops. Put your camera and phone away here.' },
  { id: 'sg-132', g: 'life', ja: '本日《ほんじつ》 休業《きゅうぎょう》', en: 'Closed today', lv: 'N3', style: 'plain', note: '本日《ほんじつ》 is the formal word for today. Unlike 定休日《ていきゅうび》 (regular day off), this is usually a one-off closure: come back another day.' },
  { id: 'sg-133', g: 'life', ja: 'こちら で お待《ま》ち ください', en: 'Please wait here', lv: 'N4', style: 'blue', note: 'Often on the floor or at the end of a queue. Stand here until a member of staff calls you.' },
  { id: 'sg-134', g: 'life', ja: 'ご用《よう》 の 方《かた》 は ベル を 鳴《な》らして ください', en: 'Ring the bell for service', lv: 'N4', style: 'plain', note: 'At an empty counter or a small shop. Ring once and wait for someone to come.' },
  { id: 'sg-135', g: 'life', ja: '従業員《じゅうぎょういん》 専用《せんよう》', en: 'Staff only', lv: 'N3', style: 'plain', note: 'On doors and lifts in shops and restaurants. Customers do not go in.' },
  { id: 'sg-136', g: 'life', ja: '駐輪場《ちゅうりんじょう》', en: 'Bicycle parking', lv: 'N3', style: 'blue', note: 'Park your bicycle here, not on the pavement. Some places ask you to register your bicycle: ask at the counter.' },
  { id: 'sg-137', g: 'life', ja: '路上《ろじょう》 喫煙《きつえん》 禁止《きんし》', en: 'No smoking on the street', lv: 'N3', style: 'red', note: 'Common near stations. Smoke only where a smoking area is marked.' },
  { id: 'sg-138', g: 'life', ja: '犬《いぬ》 の フン は 持《も》ち帰《かえ》りましょう', en: 'Please take your dog\'s mess home', lv: 'N4', style: 'yellow', note: 'In parks and on paths. フン (droppings) is often written in katakana on signs, sometimes ふん. Carry a bag when you walk a dog.' },
  { id: 'sg-139', g: 'life', ja: 'チラシ 投函《とうかん》 お断《ことわ》り', en: 'No flyers, please', lv: 'N3', style: 'plain', note: 'A sticker on a letterbox. お断《ことわ》り means the owner does not want it.' },
  { id: 'sg-140', g: 'life', ja: 'お静《しず》か に お願《ねが》いします', en: 'Please keep quiet', lv: 'N4', style: 'plain', note: 'In flats, libraries and hospital corridors, often with 夜間《やかん》 (at night). Keep voices and music low.' },

  /* safety */
  { id: 'sg-141', g: 'safety', ja: '避難所《ひなんじょ》', en: 'Evacuation shelter', lv: 'N3', style: 'green', note: 'Often a school or a public hall where people can stay after a disaster. Find the nearest one on your town\'s map.' },
  { id: 'sg-142', g: 'safety', ja: '広域《こういき》 避難《ひなん》 場所《ばしょ》', en: 'Wide-area evacuation site', lv: 'N3', style: 'green', note: 'A large park or open ground where many people gather when a big area is unsafe, for example during a large fire.' },
  { id: 'sg-143', g: 'safety', ja: '津波《つなみ》 避難《ひなん》 ビル', en: 'Tsunami evacuation building', lv: 'N3', style: 'green', note: 'Near the sea. If a tsunami warning sounds, go up to the high floors of this building when you cannot reach high ground.' },
  { id: 'sg-144', g: 'safety', ja: '避難《ひなん》 経路《けいろ》', en: 'Evacuation route', lv: 'N3', style: 'green', note: 'A map or arrow showing the way out of a building. Look at it once in any building where you stay or work.' },
  { id: 'sg-145', g: 'safety', ja: 'AED', en: 'AED (heart defibrillator)', lv: 'N5', style: 'green', note: 'Said エーイーディー. A box with a machine that helps a heart beat normally again. It is there for people nearby to use, and it talks you through each step. Call ｜119番《ひゃくじゅうきゅうばん》 too.' },
  { id: 'sg-146', g: 'safety', ja: '消火栓《しょうかせん》', en: 'Fire hydrant (fire hose)', lv: 'N3', style: 'red', note: 'A red box with a hose inside a building, or a red sign on the street. Keep the space in front of it clear.' },
  { id: 'sg-147', g: 'safety', ja: '救護所《きゅうごじょ》', en: 'First-aid station', lv: 'N3', style: 'green', note: 'At events and after disasters. Go here if you or someone with you feels unwell or is hurt.' },
  { id: 'sg-148', g: 'safety', ja: '飲料水《いんりょうすい》', en: 'Drinking water', lv: 'N3', style: 'blue', note: 'Water that is safe to drink. Opposite: 飲用《いんよう》 不可《ふか》 (not for drinking).' },
  { id: 'sg-149', g: 'safety', ja: '非常《ひじょう》 電話《でんわ》', en: 'Emergency phone', lv: 'N3', style: 'red', note: 'In road tunnels, on expressways and in some stations. Lift the handset or press the button and a person answers. (In a lift, use the button marked 非常《ひじょう》 or 呼出《よびだし》.)' },
  { id: 'sg-150', g: 'safety', ja: '地震《じしん》 の とき は 窓《まど》 から 離《はな》れて ください', en: 'In an earthquake, stay away from windows', lv: 'N4', style: 'yellow', note: 'Glass can break when the building shakes. Get under a table and wait until the shaking stops.' },
  { id: 'sg-151', g: 'safety', ja: '集合《しゅうごう》 場所《ばしょ》', en: 'Assembly point (gather here)', lv: 'N3', style: 'green', note: 'Where people from a building or a street meet after leaving, so everyone can be counted. Stay here until you are told it is safe.' },
  { id: 'sg-152', g: 'safety', ja: '非常《ひじょう》 の 際《さい》 は ここ を 破《やぶ》って 隣戸《りんこ》 へ 避難《ひなん》 できます', en: 'In an emergency, you can break through here to escape to the next flat', lv: 'N3', style: 'yellow', note: 'On the thin panel (隔《へだ》て板《いた》) between balconies in a block of flats. 隣戸《りんこ》 means the next-door home. Do not put anything in front of it.' }
);
