const STORAGE_KEY = "patriot-or-loyalist-state";

const SOURCE_LIBRARY = {
  lexington_concord_background: {
    title: "Need a refresher? Lexington and Concord",
    resourceLabel: "Background: Lexington and Concord",
    quote:
      "April 19, 1775 was the first armed conflict of the American Revolution.",
    context:
      "Student background: British troops marched from Boston to Concord to seize colonial military supplies. Fighting broke out first in Lexington and then again at Concord's North Bridge. These battles are usually treated as the start of the Revolutionary War.",
    citation:
      "April 19, 1775, Minute Man National Historical Park, U.S. National Park Service",
    link: "https://www.nps.gov/mima/learn/historyculture/april-19-1775.htm",
  },
  colonists_divided: {
    title: "National Archives: colonists were divided in 1775",
    resourceLabel: "Background: Why colonists were divided",
    quote:
      "Some wished to remain in the British Empire. Others saw a break with Great Britain as unavoidable, but acknowledged that most colonists did not favor independence at the time.",
    context:
      "In plain language: people in 1775 were not all on one side. A lot of colonists still wanted peace with Britain, and many others were unsure what to do.",
    citation:
      "The Olive Branch Petition, National Archives Museum",
    link: "https://visit.archives.gov/whats-on/explore-exhibits/olive-branch-petition",
  },
  olive_branch: {
    title: "Olive Branch Petition, 1775",
    resourceLabel: "Background: Olive Branch Petition",
    quote: "A year before declaring independence, Congress made a final appeal for a \"happy and permanent reconciliation.\"",
    context:
      "In plain language: even after shooting had started, many colonists still hoped things could be worked out without full independence.",
    citation:
      "The Olive Branch Petition, National Archives Museum",
    link: "https://visit.archives.gov/whats-on/explore-exhibits/olive-branch-petition",
  },
  rebellion: {
    title: "King George III's reply, August 23, 1775",
    resourceLabel: "Background: Britain's response to the colonies",
    quote: "The American colonies [were] in \"open and avowed Rebellion.\"",
    context:
      "In plain language: when the king treated the colonies as rebels instead of listening to them, some undecided people started moving toward independence.",
    citation:
      "The Olive Branch Petition, National Archives Museum",
    link: "https://visit.archives.gov/whats-on/explore-exhibits/olive-branch-petition",
  },
  common_sense: {
    title: "Thomas Paine, Common Sense, 1776",
    resourceLabel: "Background: Thomas Paine and Common Sense",
    quote:
      "Where there are no distinctions, there can be no superiority; perfect equality affords no temptation.",
    context:
      "In plain language: Paine was saying that no person is naturally born above everyone else. He wrote so regular people, not just elites, could understand the case for independence.",
    citation:
      "Common Sense Transcription, Library of Congress",
    link: "https://www.loc.gov/exhibits/creating-the-united-states/interactives/declaration-of-independence/equal/enlarge2-transcribe.html",
  },
  causes_arms: {
    title: "Declaration of the Causes and Necessity of Taking Up Arms, 1775",
    resourceLabel: "Background: Why colonists took up arms",
    quote:
      "Our cause is just. Our union is perfect. Our internal resources are great, and, if necessary, foreign assistance is attainable.",
    context:
      "In plain language: this is Congress saying, 'We think our side is right, we are united, and we have enough strength to keep fighting if we must.'",
    citation:
      "Founders Online, National Archives",
    link: "https://founders.archives.gov/documents/Jefferson/01-01-02-0113-0001",
  },
  not_yet_independent: {
    title: "Congress still hesitates in 1775",
    resourceLabel: "Background: Why independence was delayed",
    quote:
      "\"Necessity has not yet driven us into that desperate measure.\"",
    context:
      "In plain language: even people angry with Britain were not always ready to break away right away. In 1775, full independence still felt extreme to many colonists.",
    citation:
      "Founders Online, National Archives",
    link: "https://founders.archives.gov/documents/Jefferson/01-01-02-0113-0001",
  },
  chalmers: {
    title: "James Chalmers, Plain Truth, 1776",
    resourceLabel: "Background: A loyalist answer to Paine",
    quote:
      "I entreat the Reader to impute my indignation, to honest zeal against the Author's Insidious Tenets.",
    context:
      "In plain language: loyalists also wrote persuasive arguments. Chalmers thought Paine's ideas were dangerous and would push society into chaos.",
    citation:
      "Founded on a Set of Beliefs, Library of Congress",
    link: "https://www.loc.gov/exhibits/creating-the-united-states/founded-on-a-set-of-beliefs.html",
  },
  mob_violence: {
    title: "Library of Congress on crowd pressure",
    resourceLabel: "Background: Patriot and loyalist pressure",
    quote:
      "Patriots and loyalists tried to coerce their opponents to submit.",
    context:
      "In plain language: pressure did not only come from Britain. Colonists could also threaten each other, especially if someone was suspected of supporting the Crown.",
    citation:
      "Battle Joined, Library of Congress",
    link: "https://www.loc.gov/exhibits/creating-the-united-states/battle-joined.html",
  },
  dunmore: {
    title: "Lord Dunmore's Proclamation, November 1775",
    resourceLabel: "Background: Lord Dunmore's Proclamation",
    quote:
      "Dunmore issued this proclamation offering to free any indentured servants or enslaved people belonging to \"Rebels\" who would join \"his Majesty's Troops.\"",
    context:
      "In plain language: this made the idea of 'liberty' much more complicated. The British were trying to hurt rebel slaveholders, but they were also offering freedom to some enslaved people.",
    citation:
      "Lord Dunmore's Proclamation, Library of Congress",
    link: "https://www.loc.gov/exhibitions/two-georges/about-this-exhibition/american-revolution/the-georges-at-war/lord-dunmores-proclamation/",
  },
};

const SCENES = {
  intro: {
    date: "April 1775",
    location: "Westchester County, New York",
    title: "The News Reaches Your Town",
    text:
      "You are a working colonist with a small household, a little debt, and family tied to both the countryside and the New York market. News arrives that blood has been spilled at Lexington and Concord. Neighbors argue in the road: some call the soldiers murderers; others say the empire is unraveling because colonists refuse lawful authority.",
    resources: [
      {
        label: "Need context? Read about Lexington and Concord",
        url: "https://www.nps.gov/mima/learn/historyculture/april-19-1775.htm",
      },
      {
        label: "Quick background: What was the American Revolution?",
        url: "https://www.britannica.com/question/What-was-the-American-Revolution",
      },
    ],
    prompt: "Where do you go first?",
    sources: ["lexington_concord_background", "colonists_divided"],
    choices: [
      {
        label: "Go to the town meeting and hear the local committee.",
        note: "You listen to people leaning toward resistance.",
        effects: { patriot: 1, liberty: 1, engagement: 1 },
        next: "meeting",
      },
      {
        label: "Go to the wharf and hear merchants and Crown supporters.",
        note: "You start with people worried about trade, law, and imperial order.",
        effects: { crown: 1, order: 1, engagement: 1 },
        next: "wharf",
      },
    ],
  },
  meeting: {
    date: "April 1775",
    location: "Meeting House Green",
    title: "Calls for Local Action",
    text:
      "The committee says that if ordinary people do nothing, British troops and royal officials will decide everything for them. A blacksmith says your town must organize before the army marches south. An older farmer mutters that talking big is easier than paying for powder and losing sons.",
    resources: [
      {
        label: "Background: Committees of Correspondence",
        url: "https://www.britannica.com/topic/Committees-of-Correspondence",
      },
      {
        label: "Background: What was a militia?",
        url: "https://www.britannica.com/topic/militia",
      },
    ],
    prompt: "How do you respond?",
    sources: ["causes_arms", "not_yet_independent"],
    choices: [
      {
        label: "Volunteer to help the committee gather supplies and news.",
        note: "You step closer to the patriot network.",
        effects: { patriot: 2, liberty: 1, engagement: 1 },
        next: "boycott_market",
      },
      {
        label: "Stay quiet and hold back. Resistance may go too far too fast.",
        note: "You remain skeptical of local radicals.",
        effects: { crown: 1, order: 1 },
        next: "crowd_scene",
      },
    ],
  },
  wharf: {
    date: "April 1775",
    location: "Hudson River Wharf",
    title: "Merchants Talk of Ruin",
    text:
      "A ship captain says rebellion will choke trade, destroy credit, and bring the navy down on every port. A dockworker replies that Britain already uses force and expects obedience without respect. Men nod at both arguments.",
    resources: [
      {
        label: "Background: Who were the Loyalists?",
        url: "https://www.britannica.com/topic/loyalist",
      },
      {
        label: "Background: Causes of the American Revolution",
        url: "https://www.britannica.com/summary/Causes-and-Effects-of-the-American-Revolution",
      },
    ],
    prompt: "What sounds more convincing?",
    sources: ["colonists_divided", "mob_violence"],
    choices: [
      {
        label: "Order matters most. Trade and daily life need stability.",
        note: "You worry rebellion will hurt ordinary families first.",
        effects: { crown: 2, order: 1, engagement: 1 },
        next: "boycott_market",
      },
      {
        label: "If Britain uses force first, people must push back.",
        note: "You begin to see resistance as self-defense.",
        effects: { patriot: 1, liberty: 1, engagement: 1 },
        next: "pamphlet_stall",
      },
    ],
  },
  boycott_market: {
    date: "May 1775",
    location: "Town Market",
    title: "The Boycott Hits Home",
    text:
      "Your town debates whether to enforce nonimportation more strictly. A shopkeeper says British goods keep families clothed and accounts settled. A committee member answers that every purchase strengthens the same empire now threatening the colonies with arms.",
    resources: [
      {
        label: "Background: What were nonimportation agreements?",
        url: "https://www.britannica.com/money/Nonimportation-Agreements",
      },
      {
        label: "Background: Continental Association boycott",
        url: "https://www.britannica.com/topic/Continental-Association",
      },
    ],
    prompt: "What do you do when your household needs imported cloth and tea?",
    sources: ["causes_arms", "olive_branch"],
    choices: [
      {
        label: "Support the boycott, even if it hurts and prices rise.",
        note: "You accept sacrifice for political pressure.",
        effects: { patriot: 2, liberty: 1, sacrifice: 1 },
        next: "crowd_scene",
      },
      {
        label: "Keep buying where you can. Politics should not starve families.",
        note: "You put household survival ahead of symbolic resistance.",
        effects: { crown: 2, order: 1, sacrifice: 1 },
        next: "petition_scene",
      },
    ],
  },
  crowd_scene: {
    date: "Summer 1775",
    location: "Outside a Neighbor's Shop",
    title: "Crowd Pressure",
    text:
      "A crowd gathers outside a man accused of speaking too favorably of the Crown. Some demand a public apology. Others whisper that this is not liberty at all, only intimidation with better slogans. You know the man slightly, and you know crowds can turn quickly.",
    resources: [
      {
        label: "Background: Who were the Loyalists?",
        url: "https://www.britannica.com/topic/loyalist",
      },
      {
        label: "Background: Continental Association and local enforcement",
        url: "https://en.wikipedia.org/wiki/Continental_Association",
      },
    ],
    prompt: "How do you act?",
    sources: ["mob_violence", "colonists_divided"],
    choices: [
      {
        label: "Stand with the crowd. Loyalism must be checked before it spreads.",
        note: "You accept coercion in the name of the cause.",
        effects: { patriot: 1, order: 1, coercion: 2 },
        next: "pamphlet_stall",
      },
      {
        label: "Urge the crowd to disperse. Liberty cannot begin with threats.",
        note: "You distrust mob politics, even if Britain is wrong.",
        effects: { crown: 1, liberty: 1, coercion: -1 },
        next: "oath_scene",
      },
    ],
  },
  pamphlet_stall: {
    date: "January 1776",
    location: "A Printer's Stall",
    title: "Words on the Page",
    text:
      "You read two pamphlets discussed all over the colonies. Thomas Paine writes in a blunt style that ordinary people can follow. James Chalmers answers that Paine's ideas are dangerous and reckless. Around you, apprentices and laborers argue as fiercely as lawyers do.",
    resources: [
      {
        label: "Background: Thomas Paine's Common Sense",
        url: "https://www.britannica.com/topic/Common-Sense",
      },
      {
        label: "Background: Who were the Loyalists?",
        url: "https://www.britannica.com/topic/loyalist",
      },
    ],
    prompt: "Which line of argument moves you more?",
    sources: ["common_sense", "chalmers"],
    choices: [
      {
        label: "Paine is right. Authority should rest on the people, not a distant king.",
        note: "Independence begins to sound practical, not impossible.",
        effects: { patriot: 2, liberty: 2, engagement: 1 },
        next: "petition_scene",
      },
      {
        label: "Chalmers is right to fear rash political ideas and disorder.",
        note: "Radical writing now seems more dangerous than royal power.",
        effects: { crown: 2, order: 2, engagement: 1 },
        next: "shortages_scene",
      },
    ],
  },
  petition_scene: {
    date: "Late 1775",
    location: "A Tavern Parlor",
    title: "One Last Hope for Reconciliation",
    text:
      "A traveler reads aloud from Congress's Olive Branch Petition and then from news of the king's answer. Some in the room had hoped the empire could still be repaired. Others say the king has answered with contempt, not compromise.",
    resources: [
      {
        label: "Background: Olive Branch Petition overview",
        url: "https://en.wikipedia.org/wiki/Olive_Branch_Petition",
      },
      {
        label: "Background: Continental Congress overview",
        url: "https://www.britannica.com/topic/Continental-Congress",
      },
    ],
    prompt: "What do you conclude from the petition and the king's response?",
    sources: ["olive_branch", "rebellion"],
    choices: [
      {
        label: "The colonies tried peace first. Britain's answer makes resistance more just.",
        note: "You see the break as forced by the Crown.",
        effects: { patriot: 2, liberty: 1 },
        next: "oath_scene",
      },
      {
        label: "Petitions failed, but rebellion still risks more suffering than reform.",
        note: "You are disappointed, but not ready to abandon the empire.",
        effects: { crown: 2, order: 1 },
        next: "dunmore_scene",
      },
    ],
  },
  oath_scene: {
    date: "Early 1776",
    location: "County Courthouse",
    title: "The Oath Question",
    text:
      "Local leaders want residents to sign associations promising support for the colonial cause. Refusing may isolate you. Signing may make you complicit in a rebellion that still frightens you. Your family asks whether safety comes from belonging to the crowd or from keeping distance from it.",
    resources: [
      {
        label: "Background: Continental Association",
        url: "https://www.britannica.com/topic/Continental-Association",
      },
      {
        label: "Background: How local committees enforced the boycott",
        url: "https://en.wikipedia.org/wiki/Continental_Association",
      },
    ],
    prompt: "Do you sign?",
    sources: ["mob_violence", "causes_arms"],
    choices: [
      {
        label: "Sign the local association and stand with the colonial cause.",
        note: "You accept risk for belonging and political commitment.",
        effects: { patriot: 2, liberty: 1, community: 1 },
        next: "shortages_scene",
      },
      {
        label: "Refuse for now. You do not want to swear under pressure.",
        note: "You resent being cornered by neighbors.",
        effects: { crown: 2, order: 1, community: -1 },
        next: "declaration_scene",
      },
    ],
  },
  shortages_scene: {
    date: "Spring 1776",
    location: "Your Household Table",
    title: "Shortages and Prices",
    text:
      "Salt is dear. Cloth is scarce. Credit is uncertain. Your household feels the war before seeing a battlefield. A patriot cousin says liberty has a cost. A loyalist aunt says ordinary people are paying for gentlemen's speeches.",
    resources: [
      {
        label: "Background: Nonimportation and shortages",
        url: "https://www.britannica.com/money/Nonimportation-Agreements",
      },
      {
        label: "Background: The wider war in 1775-1776",
        url: "https://www.britannica.com/event/American-Revolution",
      },
    ],
    prompt: "Where do you place the blame?",
    sources: ["colonists_divided", "common_sense"],
    choices: [
      {
        label: "British policy and military pressure are making normal life impossible.",
        note: "You harden against imperial rule.",
        effects: { patriot: 2, sacrifice: 1, liberty: 1 },
        next: "dunmore_scene",
      },
      {
        label: "The rebellion has turned hardship into a daily reality.",
        note: "The cost of resistance now feels personal.",
        effects: { crown: 2, order: 1, sacrifice: 1 },
        next: "occupation_scene",
      },
    ],
  },
  dunmore_scene: {
    date: "1775-1776",
    location: "Roadside Conversation",
    title: "Liberty for Whom?",
    text:
      "News spreads about Lord Dunmore's proclamation promising freedom to some enslaved people who flee rebel masters and join the British. The news unsettles everyone. Some patriots call it cynical warfare. Others cannot ignore the fact that the British are offering liberty while many colonists speak of liberty more narrowly.",
    resources: [
      {
        label: "Background: Dunmore's Proclamation overview",
        url: "https://en.wikipedia.org/wiki/Dunmore%27s_Proclamation",
      },
      {
        label: "Background: PBS on Dunmore's Proclamation",
        url: "https://www.pbs.org/wgbh/aia/part2/2h42.html",
      },
    ],
    prompt: "How does this affect your view of the conflict?",
    sources: ["dunmore", "colonists_divided"],
    choices: [
      {
        label: "It exposes patriot hypocrisy and makes the Crown's side more complicated.",
        note: "You become less certain that the rebels own the language of liberty.",
        effects: { crown: 2, liberty: 1, empathy: 1 },
        next: "declaration_scene",
      },
      {
        label: "It feels like wartime manipulation, not proof of British justice.",
        note: "You see the Crown using freedom as a weapon.",
        effects: { patriot: 2, order: 1, empathy: 1 },
        next: "occupation_scene",
      },
    ],
  },
  declaration_scene: {
    date: "July 1776",
    location: "Town Square",
    title: "The Declaration is Read Aloud",
    text:
      "The Declaration of Independence reaches your town and is read in public. Some cheer. Some stare in silence. Breaking with the king is no longer an argument only in pamphlets; it is now a public act. You feel how much has changed since spring 1775.",
    resources: [
      {
        label: "Background: Declaration of Independence overview",
        url: "https://www.britannica.com/topic/Declaration-of-Independence",
      },
      {
        label: "Background: Key facts about the Declaration",
        url: "https://www.britannica.com/summary/Declaration-of-Independence-Key-Facts",
      },
    ],
    prompt: "What is your reaction?",
    sources: ["common_sense", "rebellion", "not_yet_independent"],
    choices: [
      {
        label: "This is the necessary step. Reconciliation is over.",
        note: "You now accept the argument for separation.",
        effects: { patriot: 2, liberty: 2 },
        next: "occupation_scene",
      },
      {
        label: "This goes too far. Independence invites a long and dangerous war.",
        note: "You see the declaration as a reckless leap.",
        effects: { crown: 2, order: 2 },
        next: "final_scene",
      },
    ],
  },
  occupation_scene: {
    date: "Late 1776",
    location: "Road Near New York City",
    title: "War Comes Closer",
    text:
      "British troops, patriot militias, and rumor all move through the region. Whatever you once imagined about distant policy now feels immediate. Armies need food, wagons, labor, and information. The war reaches common households whether they welcome it or not.",
    resources: [
      {
        label: "Background: The battle for New York",
        url: "https://www.britannica.com/event/American-Revolution/The-battle-for-New-York",
      },
      {
        label: "Background: The American Revolution in overview",
        url: "https://www.britannica.com/event/American-Revolution",
      },
    ],
    prompt: "What matters most to you now?",
    sources: ["causes_arms", "mob_violence"],
    choices: [
      {
        label: "Political liberty still matters most, even in danger.",
        note: "You decide some risks are worth taking.",
        effects: { patriot: 2, liberty: 2 },
        next: "final_scene",
      },
      {
        label: "Security and order matter most when armies are nearby.",
        note: "You decide survival requires stability before ideals.",
        effects: { crown: 2, order: 2 },
        next: "final_scene",
      },
    ],
  },
  final_scene: {
    date: "End of 1776",
    location: "Your Final Commitment",
    title: "You Must Choose",
    text:
      "A final request arrives. One side wants your name on a patriot association and your help with supplies. The other wants a declaration of loyalty to the Crown and obedience to imperial authority. You may still feel torn, but you cannot remain invisible forever.",
    resources: [
      {
        label: "Background: Patriots and Loyalists overview",
        url: "https://www.britannica.com/topic/loyalist",
      },
      {
        label: "Background: Why independence happened",
        url: "https://www.britannica.com/topic/Declaration-of-Independence",
      },
    ],
    prompt: "Which side do you choose?",
    sources: ["colonists_divided", "olive_branch", "common_sense", "chalmers"],
    choices: [
      {
        label: "Choose the patriot cause.",
        note: "You back the colonies and their break from Britain.",
        effects: { patriot: 3, liberty: 1 },
        finalDecision: "patriot",
        next: "ending",
      },
      {
        label: "Remain with Britain.",
        note: "You stay loyal to Crown authority.",
        effects: { crown: 3, order: 1 },
        finalDecision: "loyalist",
        next: "ending",
      },
    ],
  },
};

const TOTAL_DECISIONS = 7;

const defaultState = () => ({
  currentScene: "intro",
  history: [],
  viewedSources: [],
  scores: {
    patriot: 0,
    crown: 0,
    liberty: 0,
    order: 0,
    coercion: 0,
    engagement: 0,
    empathy: 0,
    community: 0,
    sacrifice: 0,
  },
  finalDecision: null,
  completed: false,
});

let state;

const elements = {
  sceneDate: document.getElementById("scene-date"),
  sceneLocation: document.getElementById("scene-location"),
  sceneTitle: document.getElementById("scene-title"),
  sceneText: document.getElementById("scene-text"),
  sceneResources: document.getElementById("scene-resources"),
  scenePrompt: document.getElementById("scene-prompt"),
  choices: document.getElementById("choices"),
  sources: document.getElementById("sources"),
  historyList: document.getElementById("history-list"),
  leaningLabel: document.getElementById("leaning-label"),
  leaningMeter: document.getElementById("leaning-meter"),
  progressLabel: document.getElementById("progress-label"),
  sourcesLabel: document.getElementById("sources-label"),
  endingPanel: document.getElementById("ending-panel"),
  endingTitle: document.getElementById("ending-title"),
  endingSummary: document.getElementById("ending-summary"),
  endingStance: document.getElementById("ending-stance"),
  endingRationale: document.getElementById("ending-rationale"),
  reflection: document.getElementById("reflection"),
  restart: document.getElementById("restart"),
};

function loadState() {
  const local = safeJSONParse(localStorage.getItem(STORAGE_KEY));
  const suspendData = ScormBridge.loadSuspendData();
  const loaded = {
    ...defaultState(),
    ...(local || {}),
    ...(suspendData || {}),
    scores: {
      ...defaultState().scores,
      ...((local && local.scores) || {}),
      ...((suspendData && suspendData.scores) || {}),
    },
  };
  delete loaded.reflection;
  return loaded;
}

function safeJSONParse(raw) {
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  ScormBridge.saveProgress(state);
}

function applyChoice(choice, scene) {
  Object.entries(choice.effects || {}).forEach(([key, value]) => {
    state.scores[key] = (state.scores[key] || 0) + value;
  });

  state.history.push({
    sceneTitle: scene.title,
    choiceLabel: choice.label,
    note: choice.note,
  });

  if (choice.finalDecision) {
    state.finalDecision = choice.finalDecision;
  }

  if (choice.next === "ending") {
    state.completed = true;
    saveState();
    ScormBridge.completeCourse();
    render();
    return;
  }

  state.currentScene = choice.next;
  saveState();
  render();
}

function toggleSource(sourceId) {
  if (!state.viewedSources.includes(sourceId)) {
    state.viewedSources.push(sourceId);
    saveState();
    updateStatus();
  }

  const card = document.querySelector(`[data-source-id="${sourceId}"]`);
  if (card) {
    card.classList.toggle("open");
  }
}

function computeLeaning() {
  const delta = state.scores.patriot - state.scores.crown;

  if (delta >= 4) {
    return { label: "Patriot leaning", meter: 82 };
  }
  if (delta >= 1) {
    return { label: "Slightly patriot", meter: 66 };
  }
  if (delta <= -4) {
    return { label: "Loyalist leaning", meter: 18 };
  }
  if (delta <= -1) {
    return { label: "Slightly loyalist", meter: 34 };
  }
  return { label: "Undecided", meter: 50 };
}

function computeProgress() {
  if (state.completed) {
    return 100;
  }
  const raw = Math.round((state.history.length / TOTAL_DECISIONS) * 90);
  return Math.max(0, Math.min(raw, 90));
}

function buildEnding() {
  const decision = state.finalDecision || "patriot";
  const libertyGap = state.scores.liberty - state.scores.order;
  const patriotGap = state.scores.patriot - state.scores.crown;
  const coercion = state.scores.coercion;

  if (decision === "patriot") {
    if (libertyGap >= 2 && coercion <= 1) {
      return {
        title: "Committed Patriot",
        stance: "Patriot",
        rationale: "Liberty and self-government outweighed fear.",
        summary:
          "You side with the colonies because the king's refusal to reconcile, Paine's arguments, and your growing belief in self-rule convinced you that resistance was justified. Your path suggests a patriot position rooted more in principle than in local pressure.",
      };
    }
    return {
      title: "Reluctant Patriot",
      stance: "Patriot",
      rationale: "You support resistance, but with real doubts.",
      summary:
        "You choose the patriot cause, but not lightly. Crowd pressure, shortages, and the risks of war never stopped troubling you. Your ending fits the many colonists who moved toward independence only after repeated disappointments with Britain.",
    };
  }

  if (patriotGap > 0 || libertyGap > 0) {
    return {
      title: "Pragmatic Loyalist",
      stance: "Loyalist",
      rationale: "Order and survival mattered more than revolution.",
      summary:
        "You remain with Britain not because the empire seemed perfect, but because war, coercion, and instability felt too dangerous for ordinary households. Your path reflects colonists who disliked British policy yet still feared rebellion more.",
    };
  }

  return {
    title: "Cautious Loyalist",
    stance: "Loyalist",
    rationale: "Security, trade, and hierarchy carried the day.",
    summary:
      "You stay loyal to the Crown because imperial order, commercial stability, and suspicion of radical politics outweighed patriot claims. Your ending reflects the colonists who saw rebellion as a gamble likely to make common people poorer and less safe.",
  };
}

function updateStatus() {
  const leaning = computeLeaning();
  elements.leaningLabel.textContent = leaning.label;
  elements.leaningMeter.style.width = `${leaning.meter}%`;
  elements.progressLabel.textContent = `${computeProgress()}%`;
  elements.sourcesLabel.textContent = String(state.viewedSources.length);
}

function renderHistory() {
  if (!state.history.length) {
    elements.historyList.innerHTML = "<li>Your choices will appear here.</li>";
    return;
  }

  elements.historyList.innerHTML = state.history
    .slice(-6)
    .map(
      (entry) => `
        <li>
          <strong>${escapeHtml(entry.sceneTitle)}</strong>
          ${escapeHtml(entry.choiceLabel)}
        </li>
      `
    )
    .join("");
}

function renderSources(sourceIds) {
  elements.sources.innerHTML = sourceIds
    .map((sourceId) => {
      const source = SOURCE_LIBRARY[sourceId];
      const viewed = state.viewedSources.includes(sourceId);
      return `
        <article class="source-card ${viewed ? "open" : ""}" data-source-id="${sourceId}">
          <button class="source-toggle" type="button" data-source-button="${sourceId}">
            <strong>${escapeHtml(source.title)}</strong>
            <span>${viewed ? "Opened" : "Open source card"}</span>
          </button>
          <div class="source-body">
            <blockquote>${escapeHtml(source.quote)}</blockquote>
            <p>${escapeHtml(source.context)}</p>
            <p><strong>Source:</strong> ${escapeHtml(source.citation)}</p>
            <p><a href="${source.link}" target="_blank" rel="noreferrer">Open source link</a></p>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll("[data-source-button]").forEach((button) => {
    button.addEventListener("click", () => toggleSource(button.dataset.sourceButton));
  });
}

function renderScene(scene) {
  elements.sceneDate.textContent = scene.date;
  elements.sceneLocation.textContent = scene.location;
  elements.sceneTitle.textContent = scene.title;
  elements.sceneText.textContent = scene.text;
  const explicitResources = scene.resources || [];

  elements.sceneResources.innerHTML = explicitResources.length
    ? `
        <p class="scene-resources-label">Helpful background for this scene</p>
        <div class="scene-resources-list">
          ${explicitResources
            .map(
              (resource) => `
                <a class="scene-link" href="${resource.url}" target="_blank" rel="noreferrer">
                  ${escapeHtml(resource.label)}
                </a>
              `
            )
            .join("")}
        </div>
      `
    : "";
  elements.scenePrompt.textContent = scene.prompt;
  elements.choices.innerHTML = scene.choices
    .map(
      (choice, index) => `
        <button class="choice-card" type="button" data-choice-index="${index}">
          <strong>${escapeHtml(choice.label)}</strong>
          <span>${escapeHtml(choice.note)}</span>
        </button>
      `
    )
    .join("");

  document.querySelectorAll("[data-choice-index]").forEach((button) => {
    button.addEventListener("click", () => {
      applyChoice(scene.choices[Number(button.dataset.choiceIndex)], scene);
    });
  });

  renderSources(scene.sources);
}

function renderEnding() {
  const ending = buildEnding();
  elements.endingTitle.textContent = ending.title;
  elements.endingSummary.textContent = ending.summary;
  elements.endingStance.textContent = ending.stance;
  elements.endingRationale.textContent = ending.rationale;
  elements.reflection.value = "";
  elements.endingPanel.classList.remove("hidden");
}

function render() {
  updateStatus();
  renderHistory();

  if (state.completed) {
    const finalScene = SCENES.final_scene;
    elements.sceneDate.textContent = finalScene.date;
    elements.sceneLocation.textContent = finalScene.location;
    elements.sceneTitle.textContent = finalScene.title;
    elements.sceneText.textContent = finalScene.text;
    elements.sceneResources.innerHTML = "";
    elements.scenePrompt.textContent =
      "You reached an ending. Review it below or restart to explore another path.";
    elements.choices.innerHTML =
      '<p class="small-copy">This attempt is complete and has already been reported to SCORM as finished.</p>';
    renderSources(finalScene.sources);
    renderEnding();
    return;
  }

  elements.endingPanel.classList.add("hidden");
  renderScene(SCENES[state.currentScene]);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const ScormBridge = (() => {
  let api = null;
  let initialized = false;

  function findApi(win) {
    let current = win;
    let depth = 0;

    while (current && depth < 20) {
      if (current.API) {
        return current.API;
      }
      if (current.parent && current.parent !== current) {
        current = current.parent;
      } else {
        break;
      }
      depth += 1;
    }

    if (win.opener && win.opener.API) {
      return win.opener.API;
    }

    return null;
  }

  function init() {
    api = findApi(window);
    if (!api) {
      return false;
    }

    const result = api.LMSInitialize("");
    initialized = result === "true";

    if (initialized) {
      const status = api.LMSGetValue("cmi.core.lesson_status");
      if (!status || status === "not attempted") {
        api.LMSSetValue("cmi.core.lesson_status", "incomplete");
        api.LMSCommit("");
      }
    }

    return initialized;
  }

  function getValue(name) {
    if (!initialized || !api) {
      return "";
    }
    return api.LMSGetValue(name);
  }

  function setValue(name, value) {
    if (!initialized || !api) {
      return false;
    }
    return api.LMSSetValue(name, value);
  }

  function commit() {
    if (initialized && api) {
      api.LMSCommit("");
    }
  }

  function loadSuspendData() {
    init();
    const suspendData = getValue("cmi.suspend_data");
    return safeJSONParse(suspendData);
  }

  function saveProgress(appState) {
    if (!initialized) {
      return;
    }

    const payload = {
      currentScene: appState.currentScene,
      history: appState.history,
      viewedSources: appState.viewedSources,
      scores: appState.scores,
      finalDecision: appState.finalDecision,
      completed: appState.completed,
    };

    setValue("cmi.core.lesson_location", appState.currentScene);
    setValue("cmi.suspend_data", JSON.stringify(payload).slice(0, 4000));
    setValue("cmi.core.score.min", "0");
    setValue("cmi.core.score.max", "100");
    setValue("cmi.core.score.raw", String(computeProgress()));
    if (!appState.completed) {
      setValue("cmi.core.lesson_status", "incomplete");
    }
    commit();
  }

  function completeCourse() {
    if (!initialized) {
      return;
    }
    setValue("cmi.core.score.min", "0");
    setValue("cmi.core.score.max", "100");
    setValue("cmi.core.score.raw", "100");
    setValue("cmi.core.lesson_status", "completed");
    commit();
  }

  function resetForRetry() {
    if (!initialized) {
      return;
    }
    setValue("cmi.core.lesson_location", "intro");
    setValue("cmi.suspend_data", "");
    setValue("cmi.core.score.raw", "0");
    setValue("cmi.core.lesson_status", "incomplete");
    commit();
  }

  window.addEventListener("beforeunload", () => {
    if (initialized && api) {
      api.LMSCommit("");
      api.LMSFinish("");
    }
  });

  return {
    loadSuspendData,
    saveProgress,
    completeCourse,
    resetForRetry,
  };
})();

state = loadState();

elements.restart.addEventListener("click", () => {
  state = defaultState();
  ScormBridge.resetForRetry();
  saveState();
  render();
});

render();
