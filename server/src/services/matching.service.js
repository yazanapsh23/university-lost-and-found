function normalize(value) {
  return String(value || '').toLowerCase().replace(/[^\\p{L}\\p{N}\\s]/gu, ' ').replace(/\\s+/g, ' ').trim();
}
function tokenSimilarity(textA, textB) {
  const a = new Set(normalize(textA).split(' ').filter(Boolean));
  const b = new Set(normalize(textB).split(' ').filter(Boolean));
  if (!a.size || !b.size) return 0;
  const intersection = [...a].filter((word) => b.has(word)).length;
  const union = new Set([...a, ...b]).size;
  return union ? intersection / union : 0;
}
function locationSimilarity(a, b) {
  const left = normalize(a), right = normalize(b);
  if (!left || !right) return 0;
  if (left === right) return 1;
  if (left.includes(right) || right.includes(left)) return 0.5;
  return 0;
}
function dateProximity(dateA, dateB) {
  const first = new Date(dateA), second = new Date(dateB);
  if (Number.isNaN(first.getTime()) || Number.isNaN(second.getTime())) return 0;
  const days = Math.abs(first.getTime() - second.getTime()) / 86400000;
  return Math.max(0, 1 - days / 30);
}
function calculateMatchScore(report, candidate) {
  if (report.report_type === candidate.report_type) return { score: 0, reasons: [] };
  const category = Number(report.category_id) === Number(candidate.category_id) ? 1 : 0;
  const location = locationSimilarity(report.location, candidate.location);
  const description = tokenSimilarity(`${report.item_name || ''} ${report.description || ''}`, `${candidate.item_name || ''} ${candidate.description || ''}`);
  const date = dateProximity(report.item_date, candidate.item_date);
  const score = Math.round((category * 30 + location * 25 + description * 25 + date * 20) * 100) / 100;
  const reasons = [];
  if (category) reasons.push('Same category');
  if (location > 0) reasons.push(location === 1 ? 'Same location' : 'Similar location');
  if (description >= 0.25) reasons.push('Similar item name or description');
  if (date >= 0.5) reasons.push('Dates are relatively close');
  return { score, reasons };
}
function rankMatches(report, candidates, limit = 5) {
  const oppositeType = report.report_type === 'LOST' ? 'FOUND' : 'LOST';
  return candidates.filter((candidate) => candidate.report_id !== report.report_id)
    .filter((candidate) => candidate.report_type === oppositeType && candidate.status === 'OPEN')
    .map((candidate) => { const result = calculateMatchScore(report, candidate); return { ...candidate, similarity_score: result.score, match_reasons: result.reasons }; })
    .filter((candidate) => candidate.similarity_score > 0)
    .sort((a, b) => b.similarity_score - a.similarity_score).slice(0, limit);
}
module.exports = { calculateMatchScore, rankMatches, tokenSimilarity, locationSimilarity, dateProximity };
