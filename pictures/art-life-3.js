/* Line drawings for the picture sets added in 1.6.0 (Living in Japan, part 3). No language in here: labels come from the sets. */
window.PICTURE_ART = window.PICTURE_ART || {};
window.PICTURE_ART['bousai'] = { vb: [420, 420], svg: '<g stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
  '<rect x="0" y="300" width="420" height="120" fill="currentColor" fill-opacity="0.06" stroke="none"/><path d="M0 300 H420"/>' +
  // window with curtains
  '<rect x="22" y="30" width="96" height="96" rx="2"/><rect x="28" y="36" width="84" height="84" fill="currentColor" fill-opacity="0.08" stroke-width="2"/><path d="M70 36 V120" stroke-width="2"/>' +
  '<path d="M14 24 H126" stroke-width="3"/><path d="M18 24 Q30 70 20 132 H38 Q44 80 34 24 Z M122 24 Q110 70 120 132 H102 Q96 80 106 24 Z" fill="var(--surface)" stroke-width="2"/>' +
  // map on the wall
  '<rect x="150" y="38" width="82" height="80" rx="2" fill="var(--surface)"/><circle cx="191" cy="38" r="3" fill="currentColor" fill-opacity="0.2"/>' +
  '<path d="M150 70 H232 M196 38 V118" stroke-width="1.5" stroke-dasharray="2 4"/>' +
  '<path d="M162 108 v-8 l7 -6 l7 6 v8 z" stroke-width="2"/><path d="M172 94 Q180 80 196 82 Q212 84 214 64" stroke-width="2" stroke-dasharray="4 4"/>' +
  '<path d="M214 64 V46 l10 4 l-10 4" stroke-width="2" fill="currentColor" fill-opacity="0.2"/><circle cx="214" cy="62" r="10" stroke-width="1.5"/>' +
  // shelf fixed to the wall
  '<rect x="321" y="58" width="12" height="26" rx="2" fill="currentColor" fill-opacity="0.2" stroke-width="2"/><rect x="381" y="58" width="12" height="26" rx="2" fill="currentColor" fill-opacity="0.2" stroke-width="2"/>' +
  '<circle cx="327" cy="65" r="1.5" stroke-width="1.5"/><circle cx="387" cy="65" r="1.5" stroke-width="1.5"/>' +
  '<rect x="310" y="80" width="94" height="226" fill="var(--surface)"/><path d="M316 150 H398 M316 222 H398 M316 86 H398 V306 M316 86 V306" stroke-width="2"/>' +
  // first-aid box
  '<rect x="328" y="104" width="58" height="42" rx="4" fill="currentColor" fill-opacity="0.1"/><path d="M347 104 v-8 h20 v8" stroke-width="2"/><path d="M357 114 v22 M346 125 h22" stroke-width="3"/>' +
  // radio
  '<rect x="324" y="176" width="64" height="40" rx="5" fill="currentColor" fill-opacity="0.1"/><path d="M380 176 L394 154" stroke-width="2"/><circle cx="342" cy="196" r="11" stroke-width="2"/><path d="M335 192 h14 M334 196 h16 M335 200 h14" stroke-width="1.5"/><path d="M362 188 h18 M362 198 h18" stroke-width="2"/><circle cx="371" cy="208" r="3"/>' +
  // water bottles
  '<g stroke-width="2"><path d="M324 304 V250 q0 -6 5 -9 v-7 h8 v7 q5 3 5 9 V304 Z M348 304 V250 q0 -6 5 -9 v-7 h8 v7 q5 3 5 9 V304 Z M372 304 V250 q0 -6 5 -9 v-7 h8 v7 q5 3 5 9 V304 Z" fill="currentColor" fill-opacity="0.1"/>' +
  '<path d="M324 266 h18 M348 266 h18 M372 266 h18 M324 284 h18 M348 284 h18 M372 284 h18"/></g>' +
  // bed with blanket
  '<rect x="8" y="200" width="12" height="112" rx="3"/><rect x="146" y="234" width="10" height="78" rx="3"/>' +
  '<rect x="20" y="276" width="126" height="16"/><path d="M28 292 V312 M138 292 V312"/>' +
  '<rect x="20" y="254" width="126" height="22" fill="var(--surface)"/><ellipse cx="38" cy="246" rx="16" ry="9" fill="var(--surface)"/>' +
  '<path d="M58 250 Q100 242 146 248 V284 Q120 290 100 284 Q78 290 58 282 Z" fill="currentColor" fill-opacity="0.15"/><path d="M58 258 Q100 250 146 256" stroke-width="2"/>' +
  // table
  '<rect x="160" y="226" width="118" height="12" rx="3" fill="currentColor" fill-opacity="0.12"/><path d="M168 238 V310 M270 238 V310 M168 256 H270" stroke-width="3"/>' +
  // fire extinguisher
  '<rect x="282" y="246" width="20" height="64" rx="8" fill="currentColor" fill-opacity="0.18"/><path d="M288 246 v-8 h8 v8 M292 238 h12 M288 240 Q278 246 278 262 V280" stroke-width="2"/>' +
  // torch with light
  '<path d="M10 352 h36 l16 -8 v34 l-16 -8 h-36 z" fill="currentColor" fill-opacity="0.15"/><path d="M46 352 v18" stroke-width="2"/><path d="M68 346 l10 -6 M69 361 h12 M68 376 l10 6" stroke-width="2"/>' +
  // shoes by the bed
  '<g transform="translate(112 340)"><path d="M0 24 V6 Q0 0 6 0 H16 Q20 9 30 9 Q46 11 50 20 V24 Z" fill="var(--surface)"/><path d="M0 19 H50 M22 7 l3 -5 M29 9 l3 -5" stroke-width="2"/></g><g transform="translate(88 356)"><path d="M0 24 V6 Q0 0 6 0 H16 Q20 9 30 9 Q46 11 50 20 V24 Z" fill="var(--surface)"/><path d="M0 19 H50 M22 7 l3 -5 M29 9 l3 -5" stroke-width="2"/></g>' +
  // backpack
  '<path d="M170 410 V352 q0 -22 24 -22 q24 0 24 22 V410 Z" fill="currentColor" fill-opacity="0.12"/><path d="M182 330 q12 -14 24 0" stroke-width="2"/><path d="M170 362 q24 10 48 0" stroke-width="2"/><rect x="180" y="378" width="28" height="24" rx="4" stroke-width="2"/>' +
  // helmet with brim and strap
  '<path d="M240 400 q0 -38 30 -38 q30 0 30 38 Z" fill="currentColor" fill-opacity="0.15"/><path d="M234 400 H310 Q312 406 304 406 H240 Q232 406 234 400 Z M270 362 V400" stroke-width="2"/><path d="M248 406 q22 10 44 0" stroke-width="1.5"/>' +
  // batteries
  '<g stroke-width="2"><rect x="324" y="368" width="20" height="40" rx="3" fill="currentColor" fill-opacity="0.15"/><rect x="352" y="368" width="20" height="40" rx="3" fill="currentColor" fill-opacity="0.15"/><path d="M330 368 v-5 h8 v5 M358 368 v-5 h8 v5 M324 384 h20 M352 384 h20 M362 392 v10 M357 397 h10 M357 377 h10"/></g>' +
  '</g>' };

window.PICTURE_ART['delivery'] = { vb: [420, 400], svg: '<g stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
  '<path d="M0 250 H420"/><rect x="0" y="264" width="420" height="136" fill="currentColor" fill-opacity="0.06" stroke="none"/><path d="M0 264 H420"/>' +
  // letterbox on a post, with a newspaper
  '<rect x="54" y="150" width="12" height="100" fill="currentColor" fill-opacity="0.1"/>' +
  '<path d="M34 104 L52 54 L94 70 L80 106" fill="var(--surface)" stroke-width="2"/><path d="M52 68 l30 11" stroke-width="3"/><path d="M49 77 l12 4 M46 86 l14 5 M64 92 l12 4 M72 85 l10 4" stroke-width="1.5"/><path d="M73 62 l-21 58" stroke-width="1.5"/><path d="M60 58 l-4 12 l14 5 l4 -12 z" fill="currentColor" fill-opacity="0.2" stroke-width="1.5"/>' +
  '<rect x="24" y="100" width="72" height="52" rx="4" fill="var(--surface)"/><rect x="24" y="100" width="72" height="52" rx="4" fill="currentColor" fill-opacity="0.12"/><path d="M36 116 H84" stroke-width="3"/>' +
  // intercom
  '<rect x="116" y="100" width="30" height="50" rx="4" fill="currentColor" fill-opacity="0.08"/><circle cx="131" cy="111" r="4" stroke-width="2"/><circle cx="131" cy="139" r="6" stroke-width="2"/>' +
  // door
  '<rect x="158" y="34" width="94" height="216" fill="currentColor" fill-opacity="0.08"/><rect x="170" y="48" width="70" height="70" rx="2" stroke-width="2"/><rect x="170" y="130" width="70" height="104" rx="2" stroke-width="2"/><path d="M232 146 h-14" stroke-width="3"/>' +
  // parcel delivery box
  '<rect x="262" y="150" width="60" height="100" rx="3" fill="currentColor" fill-opacity="0.08"/><path d="M262 196 H322" stroke-width="2"/><rect x="304" y="160" width="12" height="16" rx="1" stroke-width="1.5"/>' +
  '<path d="M280 216 l12 -6 l12 6 v14 l-12 6 l-12 -6 z M280 216 l12 6 l12 -6 M292 222 v14" stroke-width="2"/><path d="M314 214 v12" stroke-width="3"/>' +
  // delivery person holding a parcel
  '<circle cx="376" cy="60" r="13"/><circle cx="371" cy="62" r="1.2" fill="currentColor" fill-opacity="0.2" stroke-width="2"/><circle cx="381" cy="62" r="1.2" fill="currentColor" fill-opacity="0.2" stroke-width="2"/><path d="M371 67 q5 4 10 0" stroke-width="1.5"/><path d="M362 54 q14 -14 28 0 Z M388 54 h10" fill="currentColor" fill-opacity="0.2" stroke-width="2"/>' +
  '<path d="M354 196 V96 q0 -18 22 -18 q22 0 22 18 V196 Z" fill="currentColor" fill-opacity="0.15"/><path d="M362 196 V246 M390 196 V246 M356 246 h10 M386 246 h10" stroke-width="3"/>' +
  '<path d="M358 92 Q340 112 342 146 M394 92 Q412 112 402 146" stroke-width="3"/>' +
  '<rect x="340" y="128" width="64" height="44" fill="var(--surface)"/><rect x="340" y="128" width="64" height="44" fill="currentColor" fill-opacity="0.15"/><path d="M340 140 H404" stroke-width="2"/><rect x="380" y="148" width="18" height="16" stroke-width="1.5"/>' +
  // envelope with stamp and address
  '<rect x="14" y="280" width="112" height="70" rx="2" fill="var(--surface)"/><rect x="90" y="285" width="30" height="34" stroke-width="2" stroke-dasharray="3 2"/><circle cx="105" cy="296" r="4" stroke-width="1.5"/><path d="M95 314 l10 -10 l10 10" stroke-width="1.5"/>' +
  '<path d="M36 320 H86 M36 330 H80 M36 340 H70" stroke-width="2"/>' +
  // letter
  '<path d="M138 276 H184 L196 288 V358 H138 Z" fill="var(--surface)"/><path d="M184 276 V288 H196" stroke-width="2"/><path d="M146 298 q4 -4 8 0 t8 0 t8 0 t8 0 M146 312 q4 -4 8 0 t8 0 t8 0 t8 0 M146 326 q4 -4 8 0 t8 0 t8 0 t8 0 M146 340 q4 -4 8 0 t8 0" stroke-width="1.5"/>' +
  // postcard
  '<rect x="208" y="282" width="68" height="46" rx="2" fill="var(--surface)"/><path d="M214 322 l16 -20 l10 12 l8 -8 l14 16 z" fill="currentColor" fill-opacity="0.2" stroke-width="1.5"/><circle cx="262" cy="294" r="5" stroke-width="1.5"/>' +
  // missed-delivery slip
  '<rect x="288" y="276" width="52" height="74" rx="2" fill="var(--surface)"/><path d="M296 296 v-10 h16 v10 z M312 290 h6 l4 6 h-10 z" stroke-width="1.5"/><circle cx="301" cy="298" r="2"/><circle cx="317" cy="298" r="2"/><path d="M296 312 H332 M296 322 H332 M296 332 H320" stroke-width="1.5"/>' +
  // phone
  '<rect x="356" y="278" width="40" height="68" rx="6" fill="var(--surface)"/><rect x="362" y="288" width="28" height="44" fill="currentColor" fill-opacity="0.12" stroke-width="1.5"/>' +
  // seal and its mark
  '<rect x="40" y="356" width="22" height="40" rx="4" fill="currentColor" fill-opacity="0.15"/><path d="M40 366 h22" stroke-width="2"/><circle cx="88" cy="380" r="12" fill="currentColor" fill-opacity="0.2" stroke-width="1.5"/><circle cx="88" cy="380" r="6" stroke-width="1.5"/>' +
  // pen
  '<path d="M196 386 L292 366 L298 368 L294 372 L198 392 Z" fill="currentColor" fill-opacity="0.15" stroke-width="2"/>' +
  '</g>' };
