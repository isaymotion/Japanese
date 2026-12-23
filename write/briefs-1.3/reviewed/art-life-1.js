/* Line drawings for the Living in Japan picture sets (1.6.0, part 1): konbini, clinic-reception. No language in here: labels come from the sets. */
window.PICTURE_ART = window.PICTURE_ART || {};
window.PICTURE_ART['konbini'] = { vb: [420, 400], svg: '<g stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
  '<rect x="0" y="180" width="420" height="220" fill="currentColor" fill-opacity="0.06" stroke="none"/><path d="M0 180 H420"/>' +
  /* window and magazine rack */
  '<rect x="10" y="18" width="72" height="44" rx="2"/><path d="M46 18 V62" stroke-width="2"/>' +
  '<rect x="10" y="72" width="72" height="108"/><path d="M10 108 H82 M10 144 H82"/>' +
  '<g stroke-width="2" fill="var(--surface)"><rect x="14" y="78" width="20" height="28"/><rect x="37" y="80" width="20" height="26"/><rect x="60" y="78" width="19" height="28"/>' +
  '<rect x="14" y="114" width="20" height="28"/><rect x="37" y="112" width="20" height="30"/><rect x="60" y="114" width="19" height="28"/>' +
  '<rect x="14" y="150" width="20" height="28"/><rect x="37" y="150" width="20" height="28"/><rect x="60" y="152" width="19" height="26"/></g>' +
  '<g stroke-width="1.5"><path d="M17 84h14M40 86h14M63 84h13M17 120h14M40 118h14M63 120h13M17 156h14M40 156h14M63 158h13"/><circle cx="24" cy="96" r="4"/><circle cx="47" cy="96" r="4"/><circle cx="69" cy="96" r="4"/><circle cx="24" cy="132" r="4"/><circle cx="47" cy="131" r="4"/><circle cx="69" cy="132" r="4"/><circle cx="24" cy="168" r="4"/><circle cx="47" cy="168" r="4"/><circle cx="69" cy="168" r="4"/></g>' +
  /* copy machine */
  '<rect x="90" y="100" width="72" height="10" rx="2" fill="currentColor" fill-opacity="0.12"/><rect x="92" y="110" width="68" height="70"/>' +
  '<rect x="128" y="115" width="27" height="10" rx="2" stroke-width="2"/><path d="M133 120h2M140 120h2M147 120h2" stroke-width="2.5"/>' +
  '<path d="M92 134 H160 M92 157 H160 M116 144 h20 M116 167 h20" stroke-width="2"/><path d="M92 120 L80 124 L80 130 L92 130" stroke-width="2"/><path d="M96 100 L102 92 L124 92 L120 100" stroke-width="2" fill="var(--surface)"/>' +
  /* cash machine */
  '<path d="M170 180 V64 Q170 56 178 56 H218 Q226 56 226 64 V180 Z" fill="var(--surface)"/><path d="M166 62 Q198 48 230 62" stroke-width="2"/>' +
  '<rect x="178" y="68" width="40" height="28" rx="2" fill="currentColor" fill-opacity="0.12"/>' +
  '<g stroke-width="2"><rect x="184" y="104" width="7" height="5"/><rect x="195" y="104" width="7" height="5"/><rect x="206" y="104" width="7" height="5"/><rect x="184" y="113" width="7" height="5"/><rect x="195" y="113" width="7" height="5"/><rect x="206" y="113" width="7" height="5"/><rect x="184" y="122" width="7" height="5"/><rect x="195" y="122" width="7" height="5"/><rect x="206" y="122" width="7" height="5"/>' +
  '<path d="M180 136 h14"/><rect x="180" y="146" width="36" height="8" rx="2"/></g>' +
  /* chilled shelf: rice balls and boxed lunches */
  '<rect x="236" y="30" width="80" height="150"/><rect x="236" y="30" width="80" height="12" fill="currentColor" fill-opacity="0.12"/><path d="M236 72 H316 M236 104 H316 M236 154 H316"/>' +
  '<g stroke-width="2" fill="var(--surface)"><path d="M241 72 L250 54 L259 72 Z M262 72 L271 54 L280 72 Z M283 72 L292 54 L301 72 Z"/><path d="M241 104 L250 86 L259 104 Z M262 104 L271 86 L280 104 Z M283 104 L292 86 L301 104 Z"/></g>' +
  '<g stroke-width="1.5" fill="currentColor" fill-opacity="0.2"><rect x="246" y="64" width="8" height="8"/><rect x="267" y="64" width="8" height="8"/><rect x="288" y="64" width="8" height="8"/><rect x="246" y="96" width="8" height="8"/><rect x="267" y="96" width="8" height="8"/><rect x="288" y="96" width="8" height="8"/></g>' +
  '<g stroke-width="2"><rect x="240" y="128" width="35" height="26" rx="2" fill="currentColor" fill-opacity="0.08"/><rect x="278" y="128" width="35" height="26" rx="2" fill="currentColor" fill-opacity="0.08"/>' +
  '<path d="M240 134 H275 M278 134 H313 M257 134 V154 M257 144 H275 M295 134 V154 M278 144 H295"/><circle cx="249" cy="145" r="4"/><circle cx="304" cy="145" r="4"/></g>' +
  /* drinks fridge */
  '<rect x="326" y="18" width="86" height="162" rx="2"/><path d="M369 18 V180"/><path d="M362 80 V110 M376 80 V110" stroke-width="3"/>' +
  '<path d="M330 64 H365 M373 64 H408 M330 110 H365 M373 110 H408 M330 156 H365 M373 156 H408" stroke-width="2"/>' +
  '<g stroke-width="1.8" fill="currentColor" fill-opacity="0.1"><path d="M333 64v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM345 64v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM356 64v-18q0-4 3-6v-5h4v5q3 2 3 6v18z" /><path d="M376 64v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM388 64v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM397 64v-22h9v22z"/>' +
  '<path d="M333 110v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM345 110v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM376 110v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM388 110v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM398 110v-18q0-4 3-6v-5h4v5q3 2 3 6v18z"/>' +
  '<path d="M333 156v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM345 156v-22h9v22zM376 156v-18q0-4 3-6v-5h4v5q3 2 3 6v18zM388 156v-22h9v22zM398 156v-18q0-4 3-6v-5h4v5q3 2 3 6v18z"/></g>' +
  /* sorting bins */
  '<rect x="10" y="290" width="88" height="96" rx="3" fill="var(--surface)"/><path d="M10 298 H98 M39 298 V386 M69 298 V386"/>' +
  '<circle cx="24" cy="314" r="7" fill="currentColor" fill-opacity="0.2"/><circle cx="54" cy="314" r="7" fill="currentColor" fill-opacity="0.2"/><rect x="74" y="308" width="20" height="10" rx="2" fill="currentColor" fill-opacity="0.2"/>' +
  '<g stroke-width="2"><path d="M21 368v-20q0-4 2-5v-5h3v5q2 1 2 5v20z"/><rect x="48" y="346" width="12" height="20" rx="2"/><path d="M48 350h12M48 362h12"/><path d="M76 350 h16 l-3 18 h-10 z M78 356 h12"/></g>' +
  /* counter top */
  '<path d="M116 286 H406 L414 306 H108 Z" fill="currentColor" fill-opacity="0.1"/>' +
  /* shop assistant */
  '<path d="M222 287 Q222 246 255 242 Q288 246 288 287" fill="var(--surface)"/><path d="M246 243 L255 258 L264 243" stroke-width="2"/><rect x="266" y="258" width="12" height="8" rx="1" stroke-width="2"/>' +
  '<circle cx="255" cy="216" r="18" fill="var(--surface)"/><path d="M237 213 Q238 196 255 196 Q272 196 273 213 Q264 204 248 206 Z" fill="currentColor" fill-opacity="0.2"/><path d="M248 218v1M262 218v1" stroke-width="3"/><path d="M249 225 Q255 230 261 225" stroke-width="2"/>' +
  /* parcel with slip */
  '<path d="M112 262 L118 254 H150 L156 262" fill="currentColor" fill-opacity="0.12" stroke-width="2"/><rect x="112" y="262" width="44" height="32" fill="var(--surface)"/><rect x="131" y="254" width="7" height="40" fill="currentColor" fill-opacity="0.2" stroke="none"/><rect x="116" y="272" width="14" height="16" stroke-width="1.8" fill="var(--surface)"/><path d="M119 277h8M119 282h6" stroke-width="1.5"/>' +
  /* till and receipt */
  '<path d="M176 262 V252" stroke-width="3"/><rect x="162" y="232" width="28" height="20" rx="2" fill="currentColor" fill-opacity="0.12"/>' +
  '<rect x="158" y="262" width="54" height="30" rx="3" fill="var(--surface)"/><path d="M162 268 h22" stroke-width="2"/><path d="M188 270h3M195 270h3M188 277h3M195 277h3M188 284h3M195 284h3" stroke-width="2.5"/><path d="M158 284 H184" stroke-width="2"/><path d="M199 264 h10" stroke-width="2"/>' +
  '<path d="M200 264 L196 198 L200 201 L204 197 L208 201 L212 197 L216 201 L220 197 L224 200 L218 264 Z" fill="var(--surface)" stroke-width="2"/><path d="M201 210 h16 M201 218 h16 M201 226 h11 M201 234 h16" stroke-width="1.5"/>' +
  /* chopsticks in a paper sleeve */
  '<path d="M222 302 L280 289 L282 297 L224 310 Z" fill="var(--surface)" stroke-width="2"/><path d="M256 293 L259 301 L265 291" stroke-width="1.5"/><path d="M280 290 L300 286 M281 295 L301 291" stroke-width="2.5"/>' +
  /* plastic bag */
  '<path d="M310 298 L306 262 H342 L338 298 Z" fill="var(--surface)"/><path d="M312 262 Q311 242 320 242 Q326 244 323 262 M328 262 Q325 244 331 242 Q340 242 337 262" stroke-width="2"/><path d="M316 272 l2 18 M330 272 l-2 18" stroke-width="1.5"/>' +
  /* microwave */
  '<rect x="348" y="246" width="62" height="46" rx="3" fill="var(--surface)"/><rect x="353" y="252" width="36" height="34" rx="2" fill="currentColor" fill-opacity="0.12" stroke-width="2"/><path d="M393 254 h12 M393 262 h12" stroke-width="2"/><circle cx="399" cy="276" r="4" stroke-width="2"/>' +
  /* counter front */
  '<rect x="108" y="306" width="306" height="82" fill="var(--surface)"/><path d="M190 306 V388 M332 306 V388" stroke-width="2"/><path d="M0 388 H420" stroke-width="2"/>' +
  '</g>' };
window.PICTURE_ART['clinic-reception'] = { vb: [420, 420], svg: '<g stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
  '<rect x="0" y="250" width="420" height="170" fill="currentColor" fill-opacity="0.06" stroke="none"/><path d="M0 250 H420"/>' +
  /* entrance door with a cross on the glass */
  '<rect x="8" y="40" width="60" height="210" fill="var(--surface)"/><rect x="14" y="48" width="48" height="196" fill="currentColor" fill-opacity="0.07" stroke-width="2"/><path d="M54 128 V168" stroke-width="3"/>' +
  '<path d="M34 64h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="currentColor" fill-opacity="0.2" stroke-width="1.8"/>' +
  /* umbrella stand */
  '<g stroke-width="2" fill="currentColor" fill-opacity="0.15"><path d="M25 212 Q35 226 31 254 H19 Q15 226 25 212 Z M40 218 Q50 232 46 254 H34 Q30 232 40 218 Z"/></g><path d="M22 232 L30 230 M37 238 L45 236" stroke-width="1.5"/><path d="M25 212 V200 q0 -6 6 -6 q5 0 5 5 M40 218 V207 q0 -6 -6 -6 q-5 0 -5 5" stroke-width="2.5"/>' +
  '<rect x="12" y="250" width="42" height="50" rx="3" fill="var(--surface)"/><path d="M12 258 H54" stroke-width="2"/>' +
  /* shoe shelf */
  '<rect x="76" y="120" width="54" height="130" fill="var(--surface)"/><path d="M103 120 V250 M76 152 H130 M76 184 H130 M76 216 H130" stroke-width="2"/>' +
  '<g stroke-width="1.8" fill="currentColor" fill-opacity="0.15"><path d="M79 150v-9q0-3 3-3h6q3 0 5 4l4 2q3 1 3 6z M106 182v-9q0-3 3-3h6q3 0 5 4l4 2q3 1 3 6z M79 214v-9q0-3 3-3h6q3 0 5 4l4 2q3 1 3 6z M106 214v-9q0-3 3-3h6q3 0 5 4l4 2q3 1 3 6z M79 246v-9q0-3 3-3h6q3 0 5 4l4 2q3 1 3 6z"/></g>' +
  /* slippers: one pair seen from above, toes away from the door */
  '<g stroke-width="2" fill="var(--surface)"><path d="M82 276 Q82 260 93 260 Q104 260 104 276 V296 Q104 308 93 308 Q82 308 82 296 Z"/><path d="M108 276 Q108 260 119 260 Q130 260 130 276 V296 Q130 308 119 308 Q108 308 108 296 Z"/></g>' +
  '<g stroke-width="2" fill="currentColor" fill-opacity="0.2"><path d="M82 274 Q82 260 93 260 Q104 260 104 274 V286 Q93 280 82 286 Z"/><path d="M108 274 Q108 260 119 260 Q130 260 130 274 V286 Q119 280 108 286 Z"/></g>' +
  /* wall clock */
  '<circle cx="168" cy="50" r="22" fill="var(--surface)"/><path d="M168 31v4M168 65v4M149 50h4M183 50h4" stroke-width="2"/><path d="M168 50 V36 M168 50 L159 44" stroke-width="2.5"/>' +
  /* hanging signs: reception (person) and payment (coin) */
  '<path d="M216 0 V22 M256 0 V22 M354 0 V22 M394 0 V22" stroke-width="1.5"/>' +
  '<rect x="200" y="22" width="72" height="26" rx="3" fill="currentColor" fill-opacity="0.08" stroke-width="2"/><circle cx="236" cy="31" r="4" stroke-width="2"/><path d="M228 44 q8 -9 16 0" stroke-width="2"/>' +
  '<rect x="338" y="22" width="72" height="26" rx="3" fill="currentColor" fill-opacity="0.08" stroke-width="2"/><circle cx="374" cy="35" r="9" stroke-width="2"/><path d="M370 30 L374 35 L378 30 M374 35 V41 M370 36 H378 M370 39 H378" stroke-width="1.5"/>' +
  /* receptionist with a mask */
  '<path d="M206 151 Q206 124 236 120 Q266 124 266 151" fill="var(--surface)"/><path d="M228 121 L236 132 L244 121" stroke-width="2"/>' +
  '<circle cx="236" cy="98" r="17" fill="var(--surface)"/><path d="M219 96 Q219 78 236 78 Q253 78 253 96 Q246 86 228 88 Z" fill="currentColor" fill-opacity="0.2"/><path d="M229 95v1M243 95v1" stroke-width="3"/>' +
  '<path d="M223 101 H249 Q250 112 236 115 Q222 112 223 101 Z" fill="var(--surface)" stroke-width="2"/><path d="M227 105 h18 M228 109 h16" stroke-width="1.5"/><path d="M223 102 Q218 103 220 96 M249 102 Q254 103 252 96" stroke-width="1.5"/>' +
  /* payment window */
  '<path d="M332 54 V150" stroke-width="3"/><rect x="336" y="58" width="70" height="92" fill="currentColor" fill-opacity="0.06" stroke-width="2"/><path d="M346 72 L358 64 M346 86 L370 66" stroke-width="1.5"/><path d="M352 150 V141 Q374 126 396 141 V150" fill="var(--surface)" stroke-width="2"/>' +
  /* counter top */
  '<path d="M146 150 H406 L412 168 H140 Z" fill="currentColor" fill-opacity="0.1"/>' +
  /* number ticket machine */
  '<rect x="143" y="94" width="34" height="60" rx="3" fill="var(--surface)"/><circle cx="160" cy="110" r="6" fill="currentColor" fill-opacity="0.2" stroke-width="2"/><path d="M149 128 H171" stroke-width="2.5"/>' +
  /* digital thermometer in a small stand */
  '<path d="M200 76 Q200 68 206 68 Q212 68 212 76 V112 L208.5 126 H203.5 L200 112 Z" fill="var(--surface)" stroke-width="2"/><rect x="202" y="75" width="8" height="12" rx="1.5" fill="currentColor" fill-opacity="0.15" stroke-width="1.5"/><path d="M204 81 h1 M207 81 h1" stroke-width="1.5"/><circle cx="206" cy="94" r="2.5" stroke-width="1.5"/>' +
  '<path d="M204.5 126 V146 q1.5 2 3 0 V126" fill="currentColor" fill-opacity="0.2" stroke-width="1.8"/><path d="M196 156 L199 146 H213 L216 156 Z" fill="var(--surface)" stroke-width="2"/>' +
  /* insurance card and patient card on a tray */
  '<path d="M240 164 L244 155 H330 L334 164 Z" fill="var(--surface)" stroke-width="2"/>' +
  '<rect x="244" y="118" width="44" height="32" rx="2" fill="var(--surface)" stroke-width="2"/><rect x="249" y="123" width="11" height="14" stroke-width="1.5"/><path d="M264 125h19M264 131h19M264 137h12M249 144h20" stroke-width="1.5"/>' +
  '<rect x="292" y="122" width="38" height="28" rx="2" fill="currentColor" fill-opacity="0.12" stroke-width="2"/><path d="M300 126h5v5h5v5h-5v5h-5v-5h-5v-5h5z" stroke-width="1.5" fill="var(--surface)"/><path d="M314 129h11M314 134h8" stroke-width="1.5"/>' +
  /* money tray at the payment window */
  '<path d="M348 166 L353 156 H395 L400 166 Z" fill="var(--surface)" stroke-width="2"/><g stroke-width="1.8" fill="currentColor" fill-opacity="0.2"><ellipse cx="364" cy="159" rx="6" ry="3"/><ellipse cx="364" cy="156" rx="6" ry="3"/><ellipse cx="378" cy="160" rx="6" ry="3"/></g><rect x="384" y="150" width="10" height="12" rx="1" stroke-width="1.8" fill="var(--surface)"/>' +
  /* counter front and the ticket */
  '<rect x="140" y="168" width="272" height="82" fill="var(--surface)"/><path d="M330 168 V250" stroke-width="2"/>' +
  '<rect x="150" y="128" width="20" height="50" fill="var(--surface)" stroke-width="2"/><path d="M154 137 l2.5 -1.5 v12 M160 137 q5 -3 6 1 q0 3 -6 10 h6" stroke-width="1.8"/>' +
  /* reception plate on the desk front */
  '<rect x="214" y="178" width="44" height="20" rx="3" fill="currentColor" fill-opacity="0.08" stroke-width="2"/><circle cx="236" cy="185" r="3" stroke-width="1.8"/><path d="M230 195 q6 -7 12 0" stroke-width="1.8"/>' +
  /* waiting bench with the questionnaire on a clipboard and a pen */
  '<rect x="152" y="288" width="178" height="44" rx="6" fill="var(--surface)"/><path d="M211 291 V329 M271 291 V329" stroke-width="2"/>' +
  '<path d="M146 332 H336 L332 348 H150 Z" fill="currentColor" fill-opacity="0.1"/><path d="M160 348 V398 M322 348 V398 M241 348 V398 M152 398 h16 M314 398 h16 M233 398 h16"/>' +
  '<rect x="164" y="292" width="40" height="46" rx="3" fill="var(--surface)"/><rect x="177" y="288" width="14" height="8" rx="2" fill="currentColor" fill-opacity="0.2" stroke-width="2"/>' +
  '<g stroke-width="1.5"><rect x="169" y="302" width="5" height="5"/><rect x="169" y="312" width="5" height="5"/><rect x="169" y="322" width="5" height="5"/><path d="M178 305h20M178 315h20M178 325h16M169 332h29"/></g>' +
  '<path d="M204 347 L256 334 L258 339 L206 352 Z" fill="var(--surface)" stroke-width="2"/><path d="M256 334 L264 335 L258 339 M218 343 L234 339" stroke-width="1.5"/>' +
  /* plant */
  '<path d="M372 362 Q356 332 360 310 Q376 332 372 362 Z M372 362 Q390 328 400 320 Q396 346 372 362 Z M372 362 Q366 322 380 302 Q386 332 372 362 Z" fill="currentColor" fill-opacity="0.12" stroke-width="2"/><path d="M356 398 L352 362 H392 L388 398 Z" fill="var(--surface)"/>' +
  '</g>' };
