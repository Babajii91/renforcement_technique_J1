/**
 * CodeQuest 2.3 - N00 Warmup Tutorial
 * 
 * Mission: Implémenter la fonction ping() qui préfixe un message avec "pong: "
 * 
 * Exemples:
 *   ping("hello") → "pong: hello"
 *   ping("world") → "pong: world"
 *   ping("")      → "pong: "
 */

function ping(message) {
  // TODO: Retourner le message préfixé par "pong: "
  // Indice: Utiliser la concaténation de strings ou template literals
  return "pong: ${message}".replace('${message}', String(message));
}

/**
 * Supplément: 20 mini-défis (strings)
 * 5 simples, 5 faciles, 5 moyens, 5 complexes
 */

// Simples
function echoUpper(s) {
  // TODO: Retourner s en majuscules
  return String(s).toUpperCase();
}

function trimAndPing(s) {
  // TODO: `pong: ${s.trim()}`
  return `pong: ${s.trim()}`;
}

function prefix(s, p = '>> ') {
  // TODO: Préfixer s par p
  return `${p}${s}`;
}

function suffix(s, suf = ' <<') {
  // TODO: Suffixer s par suf
  return `${s}${suf}`;
}

function surround(s, left = '[', right = ']') {
  // TODO: Entourer s avec left/right
  return `${left}${s}${right}`;
}

// Faciles
function countWords(s) {
  // TODO: Compter mots séparés par espaces multiples
  return s.trim() === '' ? 0 : s.trim().split(/\s+/).length;
}

function maskEmail(email) {
  // TODO: 'john.doe@example.com' → 'j***@example.com'
  const parts = email.split('@');
  return parts[0][0] + '***@' + parts[1];
}

function kebab(str) {
  // TODO: Kebab-case
  return String(str).replace(/[_\s]+/g, '-').toLowerCase();
}

function snake(str) {
  // TODO: Snake_case
  return String(str).replace(/[-\s]+/g, '_').toLowerCase();
}

function capitalizeWords(str) {
  // TODO: Capitaliser chaque mot
  return String(str).replace(/\b\w/g, char => char.toUpperCase());
}

// Moyens
function wrapAt(s, width) {
  // TODO: Couper en lignes <= width sans casser mots si possible
}

function parseQuery(query) {
  // TODO: '?a=1&b=2' → { a:'1', b:'2' }
  return Object.fromEntries(new URLSearchParams(query));
}

function serializeQuery(obj) {
  // TODO: { a:1, b:'x y' } → '?a=1&b=x%20y'
  return '?' + new URLSearchParams(obj).toString();
}

function stripAnsi(s) {
  // TODO: Retirer séquences ANSI
  return String(s).replace(/\x1B\[[0-9;]*m/g, '');
}

function isAnagram(a, b) {
  // TODO: Tester anagrammes (ignorer espaces/casse)
}

// Complexes
function wrapMarkdownCodeBlocks(md) {
  // TODO: Détecter ```blocs``` et les entourer de balises <pre><code>
  return md.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
}

function highlightKeyword(s, kw) {
  // TODO: Retourner string avec [kw] entouré de ** (markdown)
}

function justifyText(s, width) {
  // TODO: Justifier lignes à width (espaces redistribués)
}

function diffStrings(a, b) {
  // TODO: Retourner liste minimale d'opérations (insert/delete/keep)
}

function slugifyWithStopwords(s, stopwords = ['the','a','of']) {
  // TODO: Slugifier en supprimant stopwords
}

// Export pour les tests
module.exports = {
  ping,
  echoUpper,
  trimAndPing,
  prefix,
  suffix,
  surround,
  countWords,
  maskEmail,
  kebab,
  snake,
  capitalizeWords,
  wrapAt,
  parseQuery,
  serializeQuery,
  stripAnsi,
  isAnagram,
  wrapMarkdownCodeBlocks,
  highlightKeyword,
  justifyText,
  diffStrings,
  slugifyWithStopwords
};


