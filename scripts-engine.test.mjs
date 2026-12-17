import test from 'node:test';
import assert from 'node:assert/strict';
import { TONES, SCENARIOS, PRO_LOCKED_SCENARIOS, formatTwd, generateScript } from './scripts-engine.js';

test('formatTwd formats numeric and string amounts cleanly with fallback', () => {
  assert.equal(formatTwd(45000), 'NT$45,000');
  assert.equal(formatTwd('38,000'), 'NT$38,000');
  assert.equal(formatTwd(0, '20,000'), 'NT$20,000');
});

test('all 6 free scenarios x 3 tones generate non-empty Traditional Chinese scripts', () => {
  assert.equal(SCENARIOS.length, 6);
  assert.equal(TONES.length, 3);
  assert.equal(PRO_LOCKED_SCENARIOS.length, 4);

  for (const sc of SCENARIOS) {
    for (const tone of TONES) {
      const text = generateScript(sc.id, tone.id, {
        clientName: '林經理',
        quoteAmount: 50000,
        clientBudget: 30000,
        scopeSummary: '首頁設計與切版',
        testFee: 5000,
        depositPct: 50,
        draftDate: '下週三',
        freeRevisions: 2,
        extraFee: 4000,
        extraDays: 3,
        projectName: '官網改版',
        overdueDays: 10,
        bankInfo: '822-123456'
      });
      assert.ok(text.includes('林經理'), `${sc.id}/${tone.id} should include client name`);
      assert.ok(text.length > 60, `${sc.id}/${tone.id} should be substantive`);
    }
  }
});

test('lowball and chase_payment reflect custom numbers accurately', () => {
  const lowball = generateScript('lowball', 'pro', {
    clientName: '王總監',
    quoteAmount: 60000,
    clientBudget: 35000,
    scopeSummary: '品牌主視覺＋3 頁重點頁'
  });
  assert.ok(lowball.includes('NT$60,000'));
  assert.ok(lowball.includes('NT$35,000'));
  assert.ok(lowball.includes('品牌主視覺＋3 頁重點頁'));

  const chase = generateScript('chase_payment', 'firm', {
    clientName: '張窗口',
    projectName: '電商活動頁',
    quoteAmount: 28000,
    overdueDays: 14,
    bankInfo: '013-99887766'
  });
  assert.ok(chase.includes('逾期 14 日'));
  assert.ok(chase.includes('NT$28,000'));
  assert.ok(chase.includes('013-99887766'));
});
