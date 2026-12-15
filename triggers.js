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
      "puta, baho mo, layo ka nga"
      "lahka bot ako ha",
      "teka bot ako bili lang ako ng pake",
      "bot ako ha la pake owner sayo",
      "tadyakan ng kapwa bot ko lola mo",
      
    ]
  },
  {
    name: "trash-talk",
    triggers: ["weak", "laro", "tanginamo", "lala", "patawa", "gago", "bobo", "tanga", "hahahaa", "pake ko", "sino yan", "lamya"],
    replies: [
 "bugok galit ka na ba jan",
 "bugok lsm ka pa jan",
  "bugok halatang pikon na pikon ka",
 "bugok bakit parang nasasaktan ka na?",
 "bugok ramdam ko pagkapikon mo",
 "bugok ayan na naman 'yung iyak mo",
 "bugok seryoso ka talaga sa ganyan?",
 "bugok nag-effort ka pa para jan?",
 "bugok ang taas ng blood pressure mo",
 "bugok hindi ka pa rin tapos sa pag-iyak?",
  "bugok sige, defend mo pa sarili mo",
  "bugok halatang wala ka nang masabi",
  "bugok sasabayn mo pa rin talaga ako?",
 "bugok ayaw patalo kahit aning na",
 "bugok bakit ka pa nag-rreply?",
 "bugok sige magalit ka pa lalo",
 "bugok nakakatawa na 'yang gigil mo",
 "bugok wala ka pa ring point",
 "bugok ang lala ng pagka-iyakin mo",
 "bugok pinipilit mo pa rin sarili mo",
 "bugok halatang banas ka na po",
 "bugok sige exp lane ka pa makikinig kami",
 "bugok naaaning ka na, pramis",
 "bugok nagexp lane pa talaga siya",
 "bugok parang ikaw lang may pake",
 "bugok ang ingay mo pero walang laman",
 "bugok sige, i-justify mo pa 'yan",
 "bugok halata namang pilit lang 'yan",
 "bugok ang bagal mong maka-gets, may utak ka ba",
 "bugok bakit parang ikaw lang aso rito?",
 "bugok sige patunayan mo katangahan mo",
 "bugok pikon ka naman masyado",
 " bugok wala ka na pong bagong banat?",
 " bugok nag-type ka pa talaga, no?",
 " bugok halatang gigil na gigil ka na po",
 " bugok di ka po ba napapagod aningin sarili mo?",
 " bugok ang babaw mo po",
 " bugok muka kang kawawa jan",
 " bugok sige aningin mo po utak mo kung meron ka non",
 "bugok nakakasabay ka pa po ba samen?",
 "bugok hindi po ba parang lugi ka ako may utak ikaw wala?",
 "bugok pag inofferan ka po ng utak tatanggapin mo ba?",  
 "bugok nasubukan mo na bang tumahimik?",
 "bugok may sumungalngal na ba sa bibig mo?",
 "bugok kung bibigyan ako ng chance sapakin ulo mo itatake ko po",
 "bugok kung tadyakan kita okay lang po ba sayo?",
 "bugok gusto mo po ba sumubok ng 50 inch ko?",
 "bugok baka willing ka mag try ng arabic dih ko?",
 "bugok sana mag-patadyak ka na po saken:)",
 "bugok bakit parang ikaw lang po may pake sa pinagsasabi mo?",
 "bugok pero legit po ba na hybrid kang aso?",
 "bugok naniniwala po ako sa kasabihang tanga ka",
 "bugok di ka po ba napapagod sa katarantaduhan mo?",
 "bugok baka pagod na po daliri mo kaka-type jan, sa oten ko nalang po ikaw", 
    ]
  },
  {
    name: "koda",
    triggers: ["aso"],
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
      "mokaka oslo",
      "mokaka janitorfish",
      "mokaka libagen",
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
