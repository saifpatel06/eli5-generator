// ===== WORD REPLACEMENT DICTIONARY =====
export const WORD_MAP = {
  // verbs
  utilize: 'use',
  utilise: 'use',
  implement: 'put in place',
  facilitate: 'help',
  demonstrate: 'show',
  indicate: 'show',
  commence: 'start',
  terminate: 'end',
  endeavour: 'try',
  endeavor: 'try',
  ascertain: 'find out',
  obtain: 'get',
  acquire: 'get',
  require: 'need',
  necessitate: 'need',
  comprehend: 'understand',
  elucidate: 'explain',
  elaborate: 'explain more',
  anticipate: 'expect',
  formulate: 'create',
  accomplish: 'do',
  execute: 'do',
  construct: 'build',
  consume: 'use up',
  propagate: 'spread',
  aggregate: 'combine',
  interpolate: 'fill in',
  extrapolate: 'guess from data',
  synthesize: 'combine',
  optimise: 'improve',
  optimize: 'improve',
  maximise: 'make bigger',
  maximize: 'make bigger',
  minimise: 'make smaller',
  minimize: 'make smaller',
  configure: 'set up',
  initialise: 'start up',
  initialize: 'start up',
  instantiate: 'create',
  authenticate: 'confirm who you are',
  authorize: 'give permission',
  // nouns
  functionality: 'feature',
  methodology: 'method',
  utilization: 'use',
  implementation: 'setup',
  infrastructure: 'system',
  architecture: 'design',
  paradigm: 'model',
  mechanism: 'way',
  component: 'part',
  parameter: 'setting',
  variable: 'value',
  algorithm: 'step-by-step recipe',
  repository: 'storage place',
  authentication: 'login check',
  authorization: 'permission',
  configuration: 'settings',
  documentation: 'instructions',
  specification: 'description',
  abstraction: 'simplified idea',
  iteration: 'round',
  integration: 'joining together',
  deployment: 'launch',
  environment: 'place where it runs',
  transaction: 'exchange',
  synchronization: 'matching up',
  optimization: 'improvement',
  instantiation: 'creation',
  encapsulation: 'wrapping up',
  polymorphism: 'many forms',
  inheritance: 'getting traits from parent',
  interface: 'connection point',
  protocol: 'set of rules',
  endpoint: 'address you call',
  // adjectives
  significant: 'big',
  substantial: 'large',
  fundamental: 'basic',
  subsequent: 'next',
  initial: 'first',
  essential: 'needed',
  critical: 'very important',
  complex: 'complicated',
  comprehensive: 'complete',
  sophisticated: 'fancy',
  straightforward: 'simple',
  concurrent: 'at the same time',
  asynchronous: 'not at the same time',
  synchronous: 'at the same time',
  // misc
  therefore: 'so',
  however: 'but',
  furthermore: 'also',
  consequently: 'so',
  nevertheless: 'still',
  notwithstanding: 'even though',
  approximately: 'about',
  specifically: 'exactly',
  particularly: 'especially',
};

// ===== ANALOGY MAPPING =====
const ANALOGIES = {
  api: '(think of it like a waiter who takes your order to the kitchen and brings back what you asked for)',
  database: '(like a big storage box where the computer keeps all its stuff)',
  server: '(like a powerful computer that answers questions from other computers)',
  client: '(like your computer or phone asking questions to a server)',
  cache: '(like a sticky-note where the computer writes down answers so it doesn\'t have to look them up again)',
  'machine learning': '(like teaching a dog tricks — you show it lots of examples until it gets it right)',
  'neural network': '(like a brain made of math — it learns by seeing tons of examples)',
  encryption: '(like a secret code that scrambles your message so only the right person can read it)',
  recursion: '(like looking at a mirror that faces another mirror — it goes on and on inside itself)',
  loop: '(like spinning in circles until something says "stop!")',
  function: '(like a little machine: put something in, get something out)',
  array: '(like a row of boxes, each holding one thing)',
  object: '(like a box with labels on it, so you know what\'s inside)',
  class: '(like a cookie cutter — you use it to make many cookies with the same shape)',
  'version control': '(like having a time machine for your code — you can go back to any point in the past)',
  git: '(like a save button that remembers every single save you\'ve ever made)',
  compiler: '(like a translator that turns your instructions into a language the computer understands)',
  framework: '(like a ready-made house skeleton — you just add the walls and furniture)',
  library: '(like a toolbox full of ready-made tools you can pick and use)',
  cloud: '(like storing your stuff in someone else\'s giant warehouse instead of your own closet)',
  firewall: '(like a bouncer at a club who checks who\'s allowed in)',
  bandwidth: '(like the width of a pipe — bigger means more water, or data, can flow through)',
  latency: '(like the time it takes for a letter to arrive after you send it)',
  algorithm: '(like a recipe with step-by-step instructions)',
  thread: '(like one worker doing one task at a time)',
};

// ===== HELPERS =====

const replaceWords = (text) => {
  const replaced = [];
  const result = text.replace(/\b([a-zA-Z]+)\b/g, (match) => {
    const key = match.toLowerCase();
    if (WORD_MAP[key]) {
      // Preserve capitalisation
      const rep = WORD_MAP[key];
      const replacement = match[0] === match[0].toUpperCase()
        ? rep.charAt(0).toUpperCase() + rep.slice(1)
        : rep;
      replaced.push({ original: match, replacement: replacement.split(' ')[0] });
      return replacement;
    }
    return match;
  });
  return { text: result, replaced };
};

const addAnalogies = (text) => {
  let result = text;
  Object.entries(ANALOGIES).forEach(([term, analogy]) => {
    const regex = new RegExp(`\\b${term}\\b`, 'gi');
    let inserted = false;
    result = result.replace(regex, (match) => {
      if (!inserted) {
        inserted = true;
        return `${match} ${analogy}`;
      }
      return match;
    });
  });
  return result;
};

const breakLongSentences = (text) => {
  return text
    .split(/(?<=[.!?])\s+/)
    .map(sentence => {
      const words = sentence.split(' ');
      if (words.length <= 20) return sentence;
      const mid = Math.ceil(words.length / 2);
      const splitWord = words[mid - 1];
      if (/,|;|and|but|or|so|because|which|who|that/.test(splitWord)) {
        return words.slice(0, mid).join(' ') + '. ' + words.slice(mid).join(' ');
      }
      const conjunctionIdx = words.findIndex((w, i) => i > 5 && i < words.length - 5 && /^(and|but|or|so|because|which|who|that)$/i.test(w));
      if (conjunctionIdx !== -1) {
        return words.slice(0, conjunctionIdx).join(' ') + '. ' + words.slice(conjunctionIdx + 1).join(' ');
      }
      return sentence;
    })
    .join(' ');
};

const addFriendlyTone = (text) => {
  const openers = [
    'Okay, imagine this: ',
    'Here\'s a simple way to think about it: ',
    "Let's break this down: ",
    'Think of it this way: ',
  ];
  const opener = openers[Math.floor(Math.random() * openers.length)];
  return opener + text.charAt(0).toLowerCase() + text.slice(1);
};

const summarize = (text) => {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .filter(s => s.trim().length > 0);
  if (sentences.length <= 2) return text;
  const keepCount = Math.max(2, Math.ceil(sentences.length * 0.4));
  const step = Math.floor(sentences.length / keepCount);
  const kept = [];
  for (let i = 0; i < sentences.length && kept.length < keepCount; i += step) {
    kept.push(sentences[i]);
  }
  return kept.join(' ');
};

// ===== MAIN SIMPLIFY FUNCTION =====
export const simplifyText = (text, mode) => {
  if (!text.trim()) return { result: '', replacedWords: [] };

  // Step 1: Replace complex words (all modes)
  const { text: replacedText, replaced } = replaceWords(text);

  let result = replacedText;

  if (mode === 'eli5') {
    result = breakLongSentences(result);
    result = addAnalogies(result);
    result = addFriendlyTone(result);
  } else if (mode === 'normal') {
    result = breakLongSentences(result);
  } else if (mode === 'summary') {
    result = summarize(result);
    const { text: summaryReplaced } = replaceWords(result);
    result = summaryReplaced;
  }

  return { result: result.trim(), replacedWords: replaced };
};