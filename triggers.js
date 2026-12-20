"use strict";

const { rememberBanatReply, pickBanatReply } = require("./banat-memory");

// Banat-only local reply pools. Nothing here calls an AI service.
const groups = [
  {
    name: "bot",
    triggers: ["bot", "robot", "ai",],
    replies: [
      "ikaw bot",
      "mama mo bot",
      "moka ka naman paa ko",
      "bot nang bot, aning ka?",
      "ikaw mukhang bot tanga",
      "mas malake oten ko ket bot ako",
      "bot nganii yung lolo mo",
      "ona bot mo na boyat ku",
      "pumapalag ka pala sa bot e",
      "may bot ba?",
      "asan yung bot",
      "paulit-ulit ka para ka pong robocop",
      "mas robot pa utak mo saken",
      "bot ka nang bot, tolongges kaba",
      "wala akong pake sa sinasabi mo e, pano yan?",
      "edi bot, kwento mo 'yan",
      "amoy garapa tong kumag na 'to",
      "kinginang amoy yan, layo ka nga",
      "teka bot ako bili lang ako ng pake",
      "bot ako ha la pake owner sayo",
      "tadyakan ng kapwa bot ko lola mo",
      "edi wag ka pasibak sa bot ko",
      "bot nang bot may naniniwala ba sayo",
      "bot eno, tanga",
      "bot nang bot, siraulo",
      "amoy kulob ka pa, nagmamarunong ka na",
      "isa pang bot, tadyakan ko lolo mo",
      "teka bot ako, hanap lang ako ng kausap na may utak",
      "bot ako pero mas may silbi pa ko sayo tanginaka",
      "mama mo bot tanga",
      "kung bot ako sopaen mo nga to",
      "wag ka maaning dyan tanga",
      "ako yung bot na sosopaen mo ngayon",
      "sino muna may pake",
      "kung bot ako sopa mo dickbot ko",
    ]
  },
  {
    name: "trash-talk",
    triggers: ["weak", "laro", "tanginamo", "lala", "patawa", "gago", "bobo", "tanga", "hahahaa", "pake ko", "sino yan", "lamya", "aso", "boyat", "tite", "oten"],
    replies: [
 "lods galit ka na ba jan?",
 "lsm ka pa jan lods",
 "lods halatang pikon na pikon ka na",
 "lods bakit parang nasasaktan ka na",
 "lods ramdam ko pagka-pikon mo jan",
 "lods ayan na naman 'yung dabog mo",
 "lods seryoso ka niyan?",
 "lods nag-effort ka pa para jan?",
 "lods ang taas na ng blood pressure mo",
 "hindi ka pa rin tapos sa magbadog lods?",
  "sige lods, defend mo pa sarili mo jan",
  "lods halatang wala ka nang masabi",
  "sasabayan mo pa rin talaga ako lods?",
 "lods ayaw mo patalo kahit aning ka na huh",
 "lods bakit ka pa nag-rreply?",
 "sige lods magalit ka pa lalo",
 "lods nakakatawa na 'yang gigil mo",
 "lods wala pa ring point yang sinasabi mo",
 "ang lala ng pagkataba mo lods",
 "pinipilit mo pa rin sarili mo lods",
 "lods halatang banas ka na po",
 "sige lods xp lane ka pa, di kame makikinig",
 "lods naaaning ka na, pramis",
 "lahka jan lods nagexp lane ka pa talaga",
 "lods parang ikaw lang may pake",
  "lods ang ingay mo pero walang laman utak mo",
 "sige lods, i-prove mo katangahan mo",
 "lods halata namang pilit lang 'yan",
 "lods ang bagal mong maka-gets, may utak ka ba?",
 "bakit parang ikaw lang aso rito?",
 "sige lods, patunayan mo katangahan mo",
 "pikon ka naman masyado lods",
 "seryoso ka na niyan lods?",    
 "wala ka na pong bagong banat lods?",
 " lods nag-type ka pa talaga, no?",
 " lods halatang gigil na gigil ka na po",
 " di ka ba napapagod aningin sarili mo lods?",
 " ang babaw mo jan lods",
 "lods muka kang kawawa jan",
 "sige lods aningin mo utak mo kung meron ka non",
 "nakakasabay ka pa ba saken lods?",
 "lods hindi ba parang lugi ka ako may utak ikaw wala?",
 "lods pag inofferan ka ng utak tatanggapin mo ba?",  
 "lods nasubukan mo na bang tumahimik?",
 "lods may sumungalngal na ba sa bibig mo?",
 "lods kung bibigyan ako ng chance sapakin ulo mo itatake ko po",
 "lods kung tadyakan kita okay lang po ba sayo?",
 "lods gusto mo po ba sumubok ng 50 inch ko?",
 "lods baka willing ka mag try ng arabic dih ko?",
 "lods mag-patadyak ka na saken dawg ",
 "lods parang ikaw lang may pake sa pinagsasabi mo dawg?",
 "pero lods legit po ba na hybrid kang aso?",
 "naniniwala po ako sa kasabihang tanga ka lods",
 "di ka ba napapagod sa katarantaduhan mo lods?",
 "lods baka pagod na daliri mo kaka-type jan, sa oten ko nalang ikaw", 
 "lods sino kausap mo jan",
 "lods basahen ko ba yan",
 "lods pansinin ko ba yan",
 "lods di ko mabasa", 
 "lods sino muna nag tanong?",
 "lods wag ka muna matulog jan",
 "lods di ako mawawala",
 "lods wag ka mawala tadyakan ko ulo mo",
 "lods dito ka lang para supalpalen kita",
 "pero lods papasapak mo na ulo mo saken?",
 "lods papalagan ka raw ng oten ko",
 "lods bigyab kita chance magdabog sa oten ko",
 "lods pinakalake ka talagang malamya?",
 "lods sana di ka mapagod jan",
 "lods meet my dog 🫵🏻",
 "lods wala ka nga chance saken",
 "lods anlala mo jan",
 "lods sinabi ko bang lumamya ka jan",
 "kulata nga lang abot mo saken kulet",
 "lods testing nga natin kung matigas yang olo mo kotongan ko",
 "lods na try mo na ma uppercut sa muka?",
 "lods naghahanap ako ng bubugbugin e, ikaw nalang pwede ba?",
 "lods kung tutuusin pag nakita ko muka mo duduraan kita e",
 "lods sana hindi ka panget sa personal",
 "lods talagang isasabuhay mo pagiging obese?",
 "lods wag mo sanayin sarili mo maging mataba, bigat niyan",
 "lods di kita hahayaan mag dabog jan, magccrash tong gc", 
 "parang tao rin talaga to eno",
 "lods parang totoong robot ka talaga jan",
    ]
  },
  {
    name: "koda",
    triggers: ["moka", "muka"],
    replies: [
      "wag mo naman pairalin kabaklaan mo jan",
      "mokaka indaysara",
      "mokaka ingrown",
      "mokaka kuyukot",
      "mokaka tumbong",
      "bai-yag",
      "bai-cycle",
      "aso to ni koda? yung mukhang paa ba?",
      "la, badap ulit",
      "gusto mo mabatukan ng hardcore?",
      "dawg mukhang nahulugan ka ng langka",
      "iyak si gago",
      "pake ko nga?",
      "turo mo sino nag tanong",
      "bilang ka nga",
      "moka ka libro",
      "moka ka fan",
      "moka ka mama mo",
      "moka ka lapis",
      "moka ka tiles",
      "moka ka bahay",
      "moka ka semento",
      "moka ka aspalto",
      "moka ka tanga",
      "moka ka gago",
      "mokamo puro tigidig",
      "pinagpapawisan na to",
      "punasan mo pawis mo taba", 
      "lah ka obese",
      "mokakakuko",
      "mokakapalaka", 
      "wag ka mapagod pls huh",
      "tabaan mo lang huh",
      "mokabayawak",
      "bat may amoy lupa, ah ikaw yon",
      "mata mo banlag",
      "mata mo baleleng",
      "moka ka oslo",
      "moka ka janitorfish",
      "moka ka libagen",
      "moka ka tarsier",
      "moka ka galunggong",
      "moka ka sealion",
      "moka ka butiki",
      "moka ka tsinelas",
      "moka ka patatas",
      "moka ka talong",
      "moka ka tuko",
      "moka ka tambucho",
      "moka ka kaldero",
      "moka ka balut",
      "moka ka fishball",
      "moka ka lizard",
      "moka ka paa",
      "moka ka monggoloid",
      "moka ka kuto",
      "moka ka unggoy",
      "moka ka abnoy",
      "moka ka bayawak",
      "moka ka talakitok",
      "moka ka banlag",
    ]
  }
];

function normalize(text) { return String(text || "").toLowerCase().replace(/\s+/g, " ").trim(); }

function findGroups(body) {
  const text = normalize(body);
  return groups.filter(group => group.triggers.some(trigger => {
    const t = String(trigger).toLowerCase();
    return t.length <= 4 ? new RegExp(`\\b${t.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&")}\\b`, "i").test(text) : text.includes(t);
  }));
}

function getTriggerReply(body, threadID = "") {
  const matched = findGroups(body);
  if (!matched.length) return null;
  const group = matched[Math.floor(Math.random() * matched.length)];
  const reply = pickBanatReply(threadID, group.replies);
  if (reply) rememberBanatReply(threadID, reply);
  return reply;
}

function getBanatConversationReply(body, threadID = "") {
  const direct = getTriggerReply(body, threadID);
  if (direct) return direct;

  const fallback = groups.flatMap(g => g.replies);
  // The no-repeat shuffle bag can temporarily have only recently-used items
  // left. In that edge case, pickBanatReply returns null; active Banat must
  // still answer ordinary chat instead of silently skipping the message.
  const reply =
    pickBanatReply(threadID, fallback) ||
    fallback[Math.floor(Math.random() * fallback.length)] ||
    null;

  if (reply) rememberBanatReply(threadID, reply);
  return reply;
}

module.exports = { groups, getTriggerReply, getBanatConversationReply };
