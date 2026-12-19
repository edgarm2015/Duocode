/*! Duocode v1.11 — the quirky emoji system. Add to any page:
 *  <script src="duocode/duocode.js" data-auto></script>
 *  data-auto turns every emoji and Duocode code on the page into Duocode art, including text added later.
 *  Or call Duocode.render(element) / Duocode.toHTML("hi D+02") yourself.
 *  Font: D"hello" for glossy letters, or font-family: Duocode in CSS.
 *  Codes: D+ emoji · D# chess move · D! chess piece · D- symbol · D~ animated · D* giant · D=a+b combo · :name:
 */
(function(){
const SCRIPT = document.currentScript;
const BASE = (SCRIPT && SCRIPT.src ? SCRIPT.src.replace(/[^/]*$/, "") : "duocode/");
const VERSION = "1.11";
// Duocode style: the emojis everyone knows, drawn the Duocode way.
const STYLE = [
  ["😀","grin"],["😂","joy"],["😍","hearteyes"],["😎","cool"],["🤔","thinking"],["😭","sob"],
  ["😡","angry"],["🥺","pleading"],["😴","sleeping"],["🤯","mindblown"],["😱","scream"],["😜","wink"],
  ["👍","thumbsup"],["👏","clap"],["🙏","pray"],["💪","muscle"],["👋","wave"],["✌","peace"],
  ["❤","heart"],["🔥","fire"],["✨","sparkles"],["⭐","star"],["🎉","party"],["💯","100"],
  ["🐶","dog"],["🐱","cat"],["🐸","frog"],["🦆","duck"],["👻","ghost"],["🤖","robot"],
  ["🍕","pizza"],["🍩","donut"],["🚀","rocket"],["🌈","rainbow"],["🏆","trophy"],["💀","skull"],
  ["🤞","crossed"],["🫠","melting"],["🥰","hearts"],["😤","huff"],["🙄","eyeroll"],["😏","smirk"],
  ["🤡","clown"],["🫡","salute"],["😅","sweat"],["🥲","smiletear"],["😬","grimace"],["🤩","starstruck"],
  ["👀","eyes"],["💅","nails"],["🤝","handshake"],["👉","point"],["👌","ok"],["🫶","hearthands"],
  ["💔","broken"],["💖","sparkleheart"],["⚡","zap"],["🌟","glow"],["💥","boom"],["💤","zzz"],
  ["🐵","monkey"],["🦄","unicorn"],["🐢","turtle"],["🐧","penguin"],["🦋","butterfly"],["👽","alien"],
  ["🍔","burger"],["🍟","fries"],["🍦","softserve"],["☕","coffee"],["🎮","controller"],["🎂","cake"],
  // Sea & phone batch (for SUNKSHIP): D+73 and up.
  ["📶","signal"],["🌊","wave"],["📞","phone"],["📷","camera"],["📸","flash"],["🖼","picture"],
  ["🛍","shopping"],["💳","card"],["🌐","globe"],["🧮","abacus"],["🐝","bee"],["🚢","ship"],
  ["🫧","bubbles"],["🪣","bucket"],["🐟","fish"],["🦀","crab"],["🐙","octopus"],["🐳","whale"],
  ["🦈","shark"],["🏝","island"],["⚓","anchor"],["⛵","sailboat"],["🌴","palm"],["🧭","compass"],
  ["🐠","tropicalfish"],["🐡","blowfish"],["🦞","lobster"],["🦐","prawn"],["🐚","shell"],["🪸","coral"],
  ["⛱","umbrella"],["🛟","lifering"],["🌅","sunset"],["📱","smartphone"],["💰","moneybag"],["","treasure"],
  ["😇","angel"],["😈","devil"]];
// Duocode exclusives: emojis that only exist in Duocode.
const EXCL = ["blobduo","melty","smugcube","moonwink","raincloud","dizzystar",
  "coolduck","axolotl","froggo","catloaf","rocketsnail","flameking",
  "halfheart","bolt","flame","slice","sprinkles","gamepad",
  "wand","gem","duorocket","crown","cup","note",
  "bigcookie","planet","arc","shroom","cactus","icecream",
  "flowerskull","eyeball","battery","bomb","propbot","nervouspotato"];
// Symbols block: D-01 and up.
const SYM = [
  ["➡","right"],["⬅","left"],["⬆","up"],["⬇","down"],["🔄","refresh"],["↩","return"],
  ["✅","check"],["❌","cross"],["❓","question"],["❗","exclaim"],["⚠","warning"],["🚫","noentry"],
  ["➕","plus"],["➖","minus"],["✖","times"],["➗","divide"],["🟰","equals"],["♾","infinity"],
  ["♠","spade"],["♣","club"],["♦","diamondsuit"],["♥","heartsuit"],["☮","peacesign"],["☯","yinyang"],
  ["🎵","notes"],["⚙","gear"],["🔒","lock"],["🔑","key"],["💡","bulb"],["🔔","bell"],
  ["⭕","ring"],["🔺","triangle"],["🟦","square"],["🟢","circle"],["💬","speech"],["💲","dollar"]];
// Food block: D+200 and up.
const FOOD = [
  ["🍎","apple"],["🍌","banana"],["🍓","strawberry"],["🍉","watermelon"],["🍇","grapes"],["🍒","cherries"],
  ["🍑","peach"],["🍍","pineapple"],["🥑","avocado"],["🌽","corn"],["🥕","carrot"],["🌶","chili"],
  ["🌭","hotdog"],["🌮","taco"],["🌯","burrito"],["🍣","sushi"],["🍜","ramen"],["🍝","spaghetti"],
  ["🍳","egg"],["🥞","pancakes"],["🥐","croissant"],["🍞","bread"],["🧀","cheese"],["🥓","bacon"],
  ["🍪","cookie"],["🧁","cupcake"],["🍫","chocolate"],["🍬","candy"],["🍭","lollipop"],["🍿","popcorn"],
  ["🥤","soda"],["🧋","bubbletea"],["🍵","tea"],["🧃","juicebox"],["🍯","honey"],["🥨","pretzel"],
  ["🧅","onion"],["🧄","garlic"],["🍅","tomato"],["🥔","potato"],["🥦","broccoli"],["🥒","cucumber"],
  ["🍋","lemon"],["🍊","orange"],["🍐","pear"],["🥥","coconut"],["🥝","kiwi"],["🫐","blueberries"],
  ["🥭","mango"],["🍆","eggplant"],["🍄","mushroom"],["🫑","bellpepper"],["🥬","lettuce"],["🥜","peanuts"],
  ["🥗","salad"],["🥪","sandwich"],["🥯","bagel"],["🧇","waffle"],["🥖","baguette"],["🍗","drumstick"],
  ["🥩","steak"],["🍤","shrimp"],["🥟","dumpling"],["🍱","bento"],["🍛","curry"],["🍚","rice"],
  ["🍰","shortcake"],["🥧","pie"],["🍼","bottle"],["🥛","milk"],["🍧","shavedice"],["🧂","salt"]];
// Chess block: D#01 and up. Rate any message like a chess move.
const CHESS = ["brilliant","great","best","excellent","good","book","inaccuracy","mistake","blunder","miss","checkmate","forced",
  // Fan-made moves: blorne is so bad it breaks the physics of chess; spectacular forces the king into checkmate.
  "blorne","spectacular"];
// Chess pieces: D!01 and up. White then black: king, queen, rook, bishop, knight, pawn.
const PIECES = [["♔","whiteking"],["♕","whitequeen"],["♖","whiterook"],["♗","whitebishop"],["♘","whiteknight"],["♙","whitepawn"],
  ["♚","blackking"],["♛","blackqueen"],["♜","blackrook"],["♝","blackbishop"],["♞","blackknight"],["♟","blackpawn"]];
const pad2 = n => String(n).padStart(2,"0");
const DUO = [
  // D+01–D+99, then the everyday block continues at D+300 so it never collides with exclusives (D+100) or food (D+200).
  ...STYLE.map(([ch,name],i) => { const n = i < 99 ? i+1 : 300 + (i-99); return { n, code:"D+"+pad2(n), ch, name, src:BASE+`emoji/s/${pad2(i+1)}.webp` }; }),
  ...SYM.map(([ch,name],i) => ({ n:-(i+1), code:"D-"+pad2(i+1), ch, name, block:"sym", src:BASE+`emoji/y/${pad2(i+1)}.webp` })),
  ...FOOD.map(([ch,name],i) => ({ n:200+i, code:"D+"+(200+i), ch, name, block:"food", src:BASE+`emoji/f/${pad2(i+1)}.webp` })),
  // Exclusives live at D+100 and up. D+100 is pord, the secret third temperature.
  { n:100, code:"D+100", ch:null, name:"pord", src:BASE+"emoji/e/37.webp" },
  ...EXCL.map((name,i) => ({ n:101+i, code:"D+"+(101+i), ch:null, name, src:BASE+`emoji/e/${pad2(i+1)}.webp` })),
  ...PIECES.map(([ch,name],i) => ({ n:2000+i+1, code:"D!"+pad2(i+1), ch, name, block:"pieces", src:BASE+`emoji/p/${pad2(i+1)}.webp` })),
  ...CHESS.map((name,i) => ({ n:1000+i+1, code:"D#"+pad2(i+1), ch:null, name, block:"chess", src:BASE+`emoji/c/${pad2(i+1)}.webp` })),
  // D+137: pord triple banana split hot dog sauce, invented by hsrelo. Cooked at pleccative 379 pord celsius until purple.
  { n:137, code:"D+137", ch:null, name:"pordsplit", src:BASE+"emoji/e/38.webp" },
  // D+138: flappy mozzarella stick, by hsrelo. It's a mozzarella stick. It has wings.
  { n:138, code:"D+138", ch:null, name:"flappymozz", src:BASE+"emoji/e/39.webp" },
  // D+139: dumb phone. Not a smartphone. Separated.
  { n:139, code:"D+139", ch:null, name:"dumbphone", src:BASE+"emoji/e/40.webp" },
  // D+140: angeldevil, half angel half devil. "I could be your angel, or your devil."
  { n:140, code:"D+140", ch:null, name:"angeldevil", src:BASE+"emoji/e/41.webp" },
];
// New version, new picture addresses, so browsers never show an outdated emoji.
for (const d of DUO) d.src += "?v=" + VERSION;
// Duocode font: D"any text" draws it in glossy Duocode letters. Lowercase uses the capitals.
const FONT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789£§[]€°×=?!@#$%&*()+-/<>{}~^:;,._|'\"÷";
const fontSrc = ch => BASE + "emoji/t/u" + ch.codePointAt(0).toString(16).padStart(4,"0") + ".webp?v=" + VERSION;
const byNum = Object.fromEntries(DUO.map(d => [d.n, d]));
const byName = Object.fromEntries(DUO.map(d => [d.name, d]));
const strip = e => e.replace(/[\uFE0F\u200D]|\p{Emoji_Modifier}/gu, "");
const byChar = Object.fromEntries(DUO.filter(d => d.ch).map(d => [strip(d.ch), d]));
// Tokens: D=a+b combo, D+ D- D~ D* codes, :name:, any non-Duocode emoji (blocked), plain text.
// D+ emoji, D- symbol, D~ animated emoji, D* giant emoji, D=a+b two emojis fused half and half.
const TOKEN = /[dD]"([^"\n]{1,200})"|[dD]=(\d{1,3})\+(\d{1,3})(?!\d)|[dD]([+\-~*#!])([~*]{0,2})(\d{1,3})(?!\d)|:([a-z0-9]+):|([\u2654-\u265F]|[\u{1F1E6}-\u{1F1FF}]{2}|[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)/gu;

function parse(text){
  const parts = []; let last = 0, m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(text))){
    if (m.index > last) parts.push({t:"text", v:text.slice(last, m.index)});
    if (m[1] !== undefined){
      parts.push({t:"font", v:m[1]});
    } else if (m[2] !== undefined){
      const a = byNum[+m[2]], b = byNum[+m[3]];
      parts.push(a && b ? {t:"duo", d:a, d2:b} : {t:"bad", v:m[0]});
    } else if (m[4] !== undefined){
      // D!~03: block sign, then optional ~ (animated) and * (giant). D~02 and D*02 are emoji shortcuts.
      let sign = m[4], mods = m[5], n = +m[6];
      if (sign === "~" || sign === "*"){ mods = sign + mods; sign = "+"; }
      const d = byNum[sign === "-" ? -n : sign === "#" ? 1000 + n : sign === "!" ? 2000 + n : n];
      parts.push(d ? {t:"duo", d, anim: mods.includes("~"), big: mods.includes("*")} : {t:"bad", v:m[0]});
    } else if (m[7] !== undefined){
      const d = byName[m[7]];
      parts.push(d ? {t:"duo", d} : {t:"text", v:m[0]});
    } else {
      const d = byChar[strip(m[8])];
      parts.push(d ? {t:"duo", d} : {t:"nope", v:m[8]});
    }
    last = TOKEN.lastIndex;
  }
  if (last < text.length) parts.push({t:"text", v:text.slice(last)});
  return parts;
}


// Most emojis get one of five moves; some get their own special one.
const SPECIAL_ANIM = { eyes: "look", blorne: "a4", spectacular: "a3", flappymozz: "flap",
  whiterook: "slide", blackrook: "slide", whiteknight: "lhop", blackknight: "lhop" };
const animFor = d => SPECIAL_ANIM[d.name] || "a" + (Math.abs(d.n) % 5);
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// Build a DOM node for one parsed part (null for plain text).
function node(p){
  if (p.t === "duo"){
    let el;
    if (p.d2){
      el = document.createElement("span"); el.className = "duocode duocode-combo";
      for (const d of [p.d, p.d2]){ const i = new Image(); i.src = d.src; i.alt = ""; i.draggable = false; el.appendChild(i); }
      el.title = `D=${p.d.n}+${p.d2.n}`; el.setAttribute("role","img"); el.setAttribute("aria-label", `${p.d.name} ${p.d2.name}`);
    } else {
      el = new Image(); el.src = p.d.src; el.alt = p.d.ch || `:${p.d.name}:`; el.title = `${p.d.code} :${p.d.name}:`;
      el.className = "duocode"; el.draggable = false;
    }
    if (p.big) el.classList.add("duocode-big");
    if (p.anim) el.classList.add("duocode-anim", "duocode-" + animFor(p.d));
    return el;
  }
  if (p.t === "font"){
    const el = document.createElement("span"); el.className = "duocode-text"; el.setAttribute("role","img"); el.setAttribute("aria-label", p.v);
    for (const raw of p.v){
      const ch = raw.toUpperCase();
      if (ch === " "){ const g = document.createElement("span"); g.className = "duocode-gap"; el.appendChild(g); }
      else if (FONT_CHARS.includes(ch)){ const i = new Image(); i.src = fontSrc(ch); i.alt = ""; i.draggable = false; el.appendChild(i); }
      else el.appendChild(document.createTextNode(raw));
    }
    return el;
  }
  if (p.t === "nope"){ const s = document.createElement("span"); s.className = "duocode-nope"; s.title = "Not in Duocode yet"; return s; }
  if (p.t === "bad"){ const s = document.createElement("span"); s.className = "duocode-bad"; s.textContent = p.v; return s; }
  return null;
}

function fragment(text){
  const f = document.createDocumentFragment();
  for (const p of parse(text)){ const n = node(p); f.appendChild(n || document.createTextNode(p.v)); }
  return f;
}

function toHTML(text){
  const box = document.createElement("div"); box.appendChild(fragment(text)); return box.innerHTML;
}

const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|NOSCRIPT|SELECT|OPTION|SVG|CANVAS)$/;
function render(root = document.body){
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n){
      for (let p = n.parentNode; p && p !== root.parentNode; p = p.parentNode){
        if (p.nodeType === 1 && (SKIP.test(p.nodeName.toUpperCase()) || p.isContentEditable || p.hasAttribute("data-duocode-skip"))) return NodeFilter.FILTER_REJECT;
      }
      TOKEN.lastIndex = 0;
      return TOKEN.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  const hits = []; while (walker.nextNode()) hits.push(walker.currentNode);
  for (const n of hits) n.parentNode && n.parentNode.replaceChild(fragment(n.nodeValue), n);
}

function injectCSS(){
  if (document.getElementById("duocode-css")) return;
  const st = document.createElement("style"); st.id = "duocode-css";
  st.textContent = `
.duocode{width:1.35em;height:1.35em;vertical-align:-.3em;margin:0 .03em;display:inline-block;object-fit:contain}
.duocode-combo{position:relative}
.duocode-combo img{position:absolute;inset:0;width:100%;height:100%}
.duocode-combo img:first-child{clip-path:inset(0 50% 0 0)}
.duocode-combo img:last-child{clip-path:inset(0 0 0 50%)}
.duocode-big{width:3em;height:3em;vertical-align:-1em}
.duocode-anim{animation:var(--duocode-a) 1.1s ease-in-out infinite;transform-origin:50% 80%}
.duocode-a0{--duocode-a:duocode-wiggle}.duocode-a1{--duocode-a:duocode-bounce}.duocode-a2{--duocode-a:duocode-spin;transform-origin:50% 50%}.duocode-a3{--duocode-a:duocode-pulse;transform-origin:50% 50%}.duocode-a4{--duocode-a:duocode-shake}
.duocode-flap{--duocode-a:duocode-flap;animation-duration:.9s;animation-timing-function:linear;transform-origin:50% 50%}
@keyframes duocode-flap{0%{transform:translateY(.1em) rotate(18deg)}18%{transform:translateY(-.45em) rotate(-22deg)}45%{transform:translateY(-.5em) rotate(-8deg)}100%{transform:translateY(.1em) rotate(22deg)}}
@keyframes duocode-slide{0%,100%{transform:translateX(0)}25%{transform:translateX(.6em)}50%{transform:translateX(0)}75%{transform:translateX(-.6em)}}
@keyframes duocode-lhop{0%,100%{transform:translate(0,0)}35%{transform:translate(0,-.7em)}65%{transform:translate(.4em,-.7em)}85%{transform:translate(.4em,0)}}
.duocode-slide{--duocode-a:duocode-slide;animation-duration:1.4s}
.duocode-lhop{--duocode-a:duocode-lhop;animation-duration:1.3s}
.duocode-look{--duocode-a:duocode-look;animation-duration:1.6s;transform-origin:50% 50%}
@keyframes duocode-look{0%,38%{transform:scaleX(1)}50%,88%{transform:scaleX(-1)}100%{transform:scaleX(1)}}
@keyframes duocode-wiggle{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}
@keyframes duocode-bounce{0%,100%{transform:translateY(0)}40%{transform:translateY(-.4em) scaleY(1.05)}60%{transform:translateY(0) scaleY(.9)}}
@keyframes duocode-spin{to{transform:rotate(360deg)}}
@keyframes duocode-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
@keyframes duocode-shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-.12em)}40%,80%{transform:translateX(.12em)}}
@media (prefers-reduced-motion:reduce){.duocode-anim{animation-duration:3s}}
.duocode-text{white-space:nowrap}
.duocode-text img{height:1.7em;vertical-align:-.45em;margin:0 -.04em}
.duocode-gap{display:inline-block;width:.45em}
@font-face{font-family:"Duocode";src:url("${BASE}font/Duocode-Regular.otf?v=${VERSION}") format("opentype");font-display:swap}
.duocode-nope{display:inline-block;width:1.2em;height:1.2em;border-radius:.3em;background:#ff4d6d;vertical-align:-.2em;margin:0 .03em;position:relative}
.duocode-nope::after{content:"";position:absolute;inset:18% 44%;background:#fff;transform:rotate(45deg);border-radius:3px}
.duocode-bad{color:#ff4d6d;text-decoration:line-through wavy}`;
  (document.head || document.documentElement).appendChild(st);
}
injectCSS();

function auto(root = document.body){
  render(root);
  let busy = false;
  const mo = new MutationObserver(muts => {
    if (busy) return; busy = true;
    try {
      for (const m of muts){
        if (m.type === "characterData") m.target.parentNode && render(m.target.parentNode);
        else for (const n of m.addedNodes){
          if (n.nodeType === 3 && n.parentNode) render(n.parentNode);
          else if (n.nodeType === 1 && !n.classList.contains("duocode") && !n.classList.contains("duocode-combo")) render(n);
        }
      }
    } finally { busy = false; }
  });
  mo.observe(root, {childList:true, subtree:true, characterData:true});
  return () => mo.disconnect();
}

window.Duocode = { version: VERSION, PIECES, FONT_CHARS, fontSrc, animFor, CHESS, list: DUO, STYLE, SYM, FOOD, EXCL, byNum, byName, byChar, pad2, parse, toHTML, fragment, render, auto, TOKEN };

if (SCRIPT && SCRIPT.hasAttribute("data-auto")){
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => auto());
  else auto();
}
})();
