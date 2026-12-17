"use strict";

const { rememberBanatReply, pickBanatReply } = require("./banat-memory");

// Banat-only local reply pools. Nothing here calls an AI service.
const groups = [
  {
    name: "bot",
    triggers: ["bot", "robot", "ai"],
    replies: [
      "ikaw bot",
      "mama mo bot",
      "moka ka paa ko",
      "bot nang bot, aning ka?",
      "ikaw mukhang bot tanga",
      "wag aning sa ope",
      "bot nganii yung lolo mo",
      "ona bot mo na boyat ku",
      "pumapalag ka pala sa bot e",
      "may bot pala?",
      "asan nga yung bot, kulit mo",
      "paulit-ulit ka para ka pong robocop",
      "paulit-ulit ka ba?",
      "bot ka nang bot, nagiging meme ka na",
      "wala akong pake sa sinasabi mo e, pano yan?",
      "edi bot, kwento mo 'yan",
      "amoy basang aso tong kumag na 'to",
      "puta, baho mo, layo ka nga",
      "teka bot ako bili lang ako ng pake",
      "bot ako ha la pake owner sayo",
      "tadyakan ng kapwa bot ko lola mo",
      "wag ka pasibak sa bot ko hoy",
      "bot nang bot may naniniwala ba sayo",
      "bot eno, tanga",
      "bot nang bot, siraulong nilalang",
      "amoy kulob ka pa, nagmamarunong ka na",
      "isa pang bot, tadyakan ko lolo mo",
      "teka bot ako, hanap lang ako ng kausap na may utak",
      "bot ako pero mas may silbi pa ko sayo tanginaka",
      "mama mo bot tanga",
      "kung bot ako sopaen mo nga to",
      "wag ka maaning dyan tanga",
      "ako yung bot na sosopaen mo ngayon",
      "sino muna may pake",
    ]
  },
  {
    name: "trash-talk",
    triggers: ["weak", "laro", "tanginamo", "lala", "patawa", "gago", "bobo", "tanga", "hahahaa", "pake ko", "sino yan", "lamya", "aso", "boyat", "tite", "oten"],
    replies: [
 "galit ka na ba jan dawg?",
 "lsm ka pa jan dawg",
 "halatang pikon na pikon ka dawg",
 "dawg bakit parang nasasaktan ka na?",
 "dawg ramdam ko pagka-pikon mo",
 "dawg ayan na naman 'yung iyak mo",
 "dawg, seryoso ka talaga sa ganyan?",
 "dawg nag-effort ka pa para jan?",
 "dawg ang taas na ng blood pressure mo",
 "dawg hindi ka pa rin tapos sa pag-iyak?",
  "sige dawg, defend mo pa sarili mo",
  "dawg halatang wala ka nang masabi",
  "sasabayan mo pa rin talaga ako dawg?",
 "dawg ayaw mo patalo kahit aning ka na",
 "dawg bakit ka pa nag-rreply?",
 "sige dawg magalit ka pa lalo",
 "dawg nakakatawa na 'yang gigil mo",
 "dawg wala ka pa ring point",
 "ang lala ng pagka-iyakin mo dawg",
 "pinipilit mo pa rin sarili mo dawg",
 "dawg halatang banas ka na po",
 "sige dawg exp lane ka pa, makikinig kami",
 "dawg naaaning ka na, pramis",
 "lahka jan daw nagexp lane pa talaga siya",
 "dawg parang ikaw lang may pake",
  "dawg ang ingay mo pero walang laman utak mo",
 "sige dawg, i-justify mo pa 'yan",
 "halata namang pilit lang 'yan dawg",
 "dawg ang bagal mong maka-gets, may utak ka ba",
 "bakit parang ikaw lang aso rito?",
 "sige dawg, patunayan mo katangahan mo",
 "pikon ka naman masyado dawg",
 "seryoso ka na niyan dawg?",    
 "wala ka na pong bagong banat dawg?",
 " dawg nag-type ka pa talaga, no?",
 " dawg halatang gigil na gigil ka na po",
 " di ka ba napapagod aningin sarili mo dawg?",
 " ang babaw mo jan dawg",
 "dawg muka kang kawawa jan",
 "sige dawg aningin mo utak mo kung meron ka non",
 "nakakasabay ka pa ba saken dawg?",
 "dawg hindi ba parang lugi ka ako may utak ikaw wala?",
 "dawg pag inofferan ka ng utak tatanggapin mo ba?",  
 "dawg nasubukan mo na bang tumahimik?",
 "dawg may sumungalngal na ba sa bibig mo?",
 "dawg kung bibigyan ako ng chance sapakin ulo mo itatake ko po",
 "dawg kung tadyakan kita okay lang po ba sayo?",
 "dawg gusto mo po ba sumubok ng 50 inch ko?",
 "dawg baka willing ka mag try ng arabic dih ko?",
 "sana mag-patadyak ka na saken dawg ",
 "bakit parang ikaw lang may pake sa pinagsasabi mo dawg?",
 "pero legit po ba na hybrid kang aso?",
 "naniniwala po ako sa kasabihang tanga ka dawg",
 "di ka ba napapagod sa katarantaduhan mo dawg?",
 "baka pagod na daliri mo kaka-type jan, sa oten ko nalang ikaw dawg", 
 "dawg sino kausap mo jan",
 "dawg basahen ko ba yan",
 "dawg pansinin ko ba yan",
 "dawg di ko mabasa", 
 "dawg sino muna nag tanong?",
    ]
  },
  {
    name: "koda",
    triggers: ["moka", "muka"],
    replies: [
      "si badap na naman",
      "al-bai-no",
      "bai-gone",
      "bai-tamins",
      "one bai one",
      "aso to ni koda? yung mukhang paa ba?",
      "la, badap ulit",
      "gusto mo mabatukan ng hardcore?",
      "dawg mukhang nahulugan ka ng langka",
      "iyak si gago",
      "pake ko nga?",
      "turo mo sino nag tanong",
      "bilang ka muna",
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
      "takot ako sa moka mo mokabayawak",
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
