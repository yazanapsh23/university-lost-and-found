const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateMatchScore, rankMatches } = require('../src/services/matching.service');

const lost = {
  report_id: '1', report_type: 'LOST', category_id: 2,
  item_name: 'Black backpack', description: 'Backpack with red keychain',
  location: 'Engineering Building', item_date: '2026-12-20', status: 'OPEN'
};
const found = {
  report_id: '2', report_type: 'FOUND', category_id: 2,
  item_name: 'Backpack', description: 'Black backpack with a red keychain',
  location: 'Engineering Building', item_date: '2026-12-21', status: 'OPEN'
};

test('matching score is higher for similar opposite-type reports', () => {
  const result = calculateMatchScore(lost, found);
  assert.ok(result.score > 70);
  assert.ok(result.reasons.length >= 3);
});
test('same report type cannot be a match', () => {
  const sameType = { ...found, report_type: 'LOST' };
  assert.equal(calculateMatchScore(lost, sameType).score, 0);
});
test('rankMatches excludes resolved reports and returns highest scores first', () => {
  const weaker = { ...found, report_id: '3', category_id: 9, location: 'Library', description: 'Water bottle' };
  const resolved = { ...found, report_id: '4', status: 'RESOLVED' };
  const results = rankMatches(lost, [weaker, found, resolved]);
  assert.equal(results.length, 2);
  assert.ok(results[0].similarity_score >= results[1].similarity_score);
  assert.ok(results.every((row) => row.status === 'OPEN'));
});
