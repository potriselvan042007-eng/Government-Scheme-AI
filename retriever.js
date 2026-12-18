
const schemes = require("../data/schemes.json");

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter(word => word.length > 1);
}

function retrieveSchemes(question, limit = 4) {
  const questionWords = tokenize(question);

  const scored = schemes.map(scheme => {
    const searchableText = [
      scheme.name,
      scheme.state,
      scheme.category,
      scheme.details,
      scheme.eligibility
    ].join(" ");

    const documentWords = tokenize(searchableText);

    let score = 0;

    for (const word of questionWords) {
      if (documentWords.includes(word)) {
        score += 1;
      }

      if (scheme.name.toLowerCase().includes(word)) {
        score += 3;
      }
    }

    return { scheme, score };
  });

  return scored
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.scheme);
}

module.exports = { retrieveSchemes };
