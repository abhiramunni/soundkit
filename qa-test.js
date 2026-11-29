/* SoundKit QA — headless jsdom, no external resources.
   Ground truth (hand-verified 29 Nov 2026, defaults: music / 40h+ / mic yes / bass-heavy, EQ 7/6/6):
   - Finder scores: r430 95, zeb 90, ptron 90, r450 80, muffs 70, noise2 65, r518 65,
     glide 55, r425 45, phil 20. Top 3: r430, zeb, ptron (zeb before ptron: 60h vs 40h).
   - EQ match at 7/6/6: r430 97, r518 93, zeb 93, ptron 93, r450 90, r425 90, glide 90,
     muffs 90, noise2 87, phil 83.
   - Combined (finder*0.6 + eq*0.4): r430 95.8, zeb 91.2, ptron 91.2, r450 84, muffs 78,
     r518 76.2, noise2 73.8, glide 72, r425 63, phil 45.2. Rail top 5: r430, zeb, ptron, r450, muffs.
   - EQ sliders 5/7/7 (Noise profile): rail becomes r430, zeb, ptron, muffs, noise2
     (muffs 80.8, noise2 79.0, r450 drops to 78.8).
   - EQ sliders 4/6/8 (Philips profile): phil eqMatch 100.
   - Taste bright (music/40h): muffs 70, noise2 65, r430 60 top 3 (glide 55: its 32mm
     drivers earn only +5 for music, not +10 — the earlier 60 estimate was wrong).
   - Rs/hour: r430 20, zeb 15, glide 21, r450 37, noise2 26, r425 56, r518 75,
     phil 87, muffs 25, ptron 22. Best battery Glide 510 72h. Lightest Philips 150g.
   - Filters: all 10, under1000 3 (zeb, muffs, ptron), battery50 4 (r430, zeb, noise2, glide),
     mic 4 (r430, noise2, glide, muffs), light 10 (first row Philips by weight).
   - Sort price: zeb first (899, 60h beats ptron 899, 40h). Sort battery: glide first.
   - Deal: 17 Oct 999 -> 23 Nov 1499 -> 28 Nov 1199. Verdict: "Good time to buy — Rs.300 below list, Rs.200 above its lowest."
*/
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/publish/washkit/node_modules/jsdom');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => {
  const msg = e.detail && e.detail.stack ? e.detail.stack.split('\n')[0] : e.message;
  if (/Could not load|getContext|Not implemented/.test(msg)) return;
  errors.push('jsdomError: ' + msg);
});
vc.on('error', e => errors.push('console.error: ' + (e && e.message ? e.message : e)));

let pass = 0, fail = 0;
let document, window;
function ok(cond, label) {
  if (cond) { pass++; }
  else { fail++; console.log('FAIL: ' + label); }
}
function eq(a, b, label) { ok(a === b, label + ' (got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b) + ')'); }
function txt(id) { const el = document.getElementById(id); return el ? el.textContent.trim() : null; }
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
const dom = new JSDOM(html, {
  url: 'https://abhiramunni.github.io/soundkit/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  virtualConsole: vc
});
window = dom.window;
document = window.document;
const SK = window.SoundKit;
const byId = id => SK.PHONES.find(h => h.id === id);

/* --- structure --- */
ok(!/@@NEXT@@/.test(html), 'no @@NEXT@@ markers');
ok(!/\{\{HERO_IMG\}\}|\{\{FLATLAY_IMG\}\}/.test(html), 'no image placeholders');
eq((html.match(/data:image\/webp;base64/g) || []).length, 2, '2 embedded images');
ok(html.trimEnd().endsWith('</html>'), 'ends with </html>');
eq((html.match(/<style>/g) || []).length, 1, 'one <style>');
eq((html.match(/<script>/g) || []).length, 1, 'one <script>');
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/u.test(html), 'no pictographic emoji in source');
ok(!/[✓✕✔⚠♪★☆]/.test(html), 'no dingbat glyphs in source');
ok(html.indexOf('/[&<>"]/g') !== -1, 'esc regex present');
ok(html.indexOf('/[&<>"/]/g') === -1, 'no corrupted esc regex');
ok(!!SK, 'window.SoundKit exposed');
ok(document.body.textContent.indexOf('undefined') === -1, 'no "undefined" in rendered text');

/* --- finder ground truth (defaults) --- */
eq(SK.finderScore(byId('r430')), 95, 'finder r430 95');
eq(SK.finderScore(byId('zeb')), 90, 'finder zeb 90');
eq(SK.finderScore(byId('ptron')), 90, 'finder ptron 90');
eq(SK.finderScore(byId('r450')), 80, 'finder r450 80');
eq(SK.finderScore(byId('muffs')), 70, 'finder muffs 70');
eq(SK.finderScore(byId('noise2')), 65, 'finder noise2 65');
eq(SK.finderScore(byId('r518')), 65, 'finder r518 65');
eq(SK.finderScore(byId('glide')), 55, 'finder glide 55');
eq(SK.finderScore(byId('r425')), 45, 'finder r425 45');
eq(SK.finderScore(byId('phil')), 20, 'finder phil 20');
const picks = document.querySelectorAll('#finderTop .pick');
eq(picks.length, 3, '3 finder picks');
ok(picks[0].textContent.indexOf('boAt Rockerz 430 Gen 2') !== -1, 'finder #1 is 430 Gen 2');
ok(picks[0].textContent.indexOf('Best for you') !== -1, 'finder #1 badge Best for you');
ok(picks[0].textContent.indexOf('Recommended') !== -1, 'finder #1 Recommended badge');
ok(picks[1].textContent.indexOf('Zebronics Zeb-Thunder') !== -1, 'finder #2 is Zeb-Thunder');
ok(picks[2].textContent.indexOf('pTron Studio Pro') !== -1, 'finder #3 is Studio Pro');
ok(picks[0].textContent.indexOf('Finder score 95/100') !== -1, 'finder #1 score 95');
ok(picks[0].textContent.indexOf('₹1,199') !== -1, 'finder #1 price 1199');
ok(txt('finderLine').indexOf('music') !== -1 && txt('finderLine').indexOf('40h+') !== -1, 'finder line reflects defaults');

/* --- EQ ground truth --- */
eq(SK.eqMatch(byId('r430')), 97, 'eq r430 97');
eq(SK.eqMatch(byId('zeb')), 93, 'eq zeb 93');
eq(SK.eqMatch(byId('ptron')), 93, 'eq ptron 93');
eq(SK.eqMatch(byId('r518')), 93, 'eq r518 93');
eq(SK.eqMatch(byId('r450')), 90, 'eq r450 90');
eq(SK.eqMatch(byId('noise2')), 87, 'eq noise2 87');
eq(SK.eqMatch(byId('phil')), 83, 'eq phil 83');
ok(Math.abs(SK.combined(byId('r430')) - 95.8) < 0.01, 'combined r430 95.8');
ok(Math.abs(SK.combined(byId('zeb')) - 91.2) < 0.01, 'combined zeb 91.2');
const railIds = () => Array.from(document.querySelectorAll('#railEl .rcard')).map(c => c.getAttribute('data-id'));
eq(railIds().join(','), 'r430,zeb,ptron,r450,muffs', 'rail top 5 default order');
ok(document.querySelector('#railEl .rcard[data-id="r430"] .match').textContent.indexOf('97%') !== -1, 'rail r430 match 97%');
ok(document.querySelector('#railEl .rcard[data-id="r430"]').textContent.indexOf('Best value') !== -1, 'rail r430 Best value badge');
eq(txt('eqNote').indexOf('boAt Rockerz 430 Gen 2') !== -1, true, 'eq note names top match');

/* --- Rs/hour ground truth --- */
eq(SK.perHour(byId('r430')), 20, 'per-hour r430 20');
eq(SK.perHour(byId('zeb')), 15, 'per-hour zeb 15');
eq(SK.perHour(byId('glide')), 21, 'per-hour glide 21');
eq(SK.perHour(byId('r450')), 37, 'per-hour r450 37');
eq(SK.perHour(byId('noise2')), 26, 'per-hour noise2 26');
eq(SK.perHour(byId('r425')), 56, 'per-hour r425 56');
eq(SK.perHour(byId('r518')), 75, 'per-hour r518 75');
eq(SK.perHour(byId('phil')), 87, 'per-hour phil 87');
eq(SK.perHour(byId('muffs')), 25, 'per-hour muffs 25');
eq(SK.perHour(byId('ptron')), 22, 'per-hour ptron 22');
eq(txt('statBest'), '72h', 'stat best battery 72h');
eq(txt('statLight'), '150g', 'stat lightest 150g');
eq(txt('statCheap'), '₹15 / hour', 'stat cheapest per hour 15');

/* --- compare table defaults --- */
eq(document.querySelectorAll('#compareBody tr').length, 10, 'compare 10 rows');
eq(txt('compareCount'), 'Showing 10 of 10 headphones.', 'compare count all');
eq(document.querySelector('#compareBody tr').getAttribute('data-id'), 'r430', 'compare first row r430 (score sort)');
ok(document.querySelector('#compareBody tr[data-id="r430"]').textContent.indexOf('Best value') !== -1, 'compare r430 Best value badge');
ok(document.querySelector('#compareBody tr[data-id="r430"]').textContent.indexOf('₹20/h') !== -1, 'compare r430 20/h cell');
ok(document.querySelector('#compareBody tr[data-id="zeb"]').textContent.indexOf('₹15/h') !== -1, 'compare zeb 15/h cell');

/* --- deal watch --- */
ok(txt('dealFallback').indexOf('₹999') !== -1 && txt('dealFallback').indexOf('₹1,499') !== -1 && txt('dealFallback').indexOf('₹1,199') !== -1, 'deal fallback has all 3 prices');
eq(txt('dealVerdict'), 'Good time to buy — ₹300 below list, ₹200 above its lowest.', 'deal verdict');
eq(SK.PRICE_POINTS.length, 3, '3 price points');
eq(SK.PRICE_POINTS[0].p, 999, 'price point 1: 999');
eq(SK.PRICE_POINTS[2].p, 1199, 'price point 3: 1199');

/* --- guides + hero/deal static --- */
eq(document.querySelectorAll('#guideGrid .guide').length, 6, '6 guides');
ok(document.body.textContent.indexOf('Good sound doesn') !== -1, 'hero headline present');
ok(document.body.textContent.indexOf('₹300 below list') !== -1, 'deal save line present');
eq(txt('myCount'), '(0 saved)', 'my shortlist 0 saved at load');

/* --- interaction: EQ sliders re-rank the rail --- */
function setEq(b, m, t) {
  const fire = (id, v) => { const el = document.getElementById(id); el.value = v; el.dispatchEvent(new window.Event('input', { bubbles: true })); };
  fire('eqBass', b); fire('eqMids', m); fire('eqTreble', t);
}
setEq(5, 7, 7);
eq(railIds().join(','), 'r430,zeb,ptron,muffs,noise2', 'rail re-ranks after EQ 5/7/7');
eq(SK.eqMatch(byId('noise2')), 100, 'eq noise2 100 at its own profile');
setEq(4, 6, 8);
eq(SK.eqMatch(byId('phil')), 100, 'eq phil 100 at its own profile');
setEq(7, 6, 6);
eq(railIds().join(','), 'r430,zeb,ptron,r450,muffs', 'rail back to default order after EQ reset');

/* --- interaction: finder re-scores on taste change --- */
document.querySelector('[data-q="taste"] [data-v="bright"]').click();
const picksB = document.querySelectorAll('#finderTop .pick');
ok(picksB[0].textContent.indexOf('Portronics Muffs M2') !== -1, 'bright taste: #1 is Muffs M2');
ok(picksB[1].textContent.indexOf('Noise Two') !== -1, 'bright taste: #2 is Noise Two');
ok(picksB[2].textContent.indexOf('boAt Rockerz 430 Gen 2') !== -1, 'bright taste: #3 is 430 Gen 2');
document.querySelector('[data-q="taste"] [data-v="bass"]').click();
ok(document.querySelector('#finderTop .pick').textContent.indexOf('boAt Rockerz 430 Gen 2') !== -1, 'bass taste restores 430 as #1');

/* --- interaction: filters + sort --- */
document.querySelector('[data-filter="under1000"]').click();
eq(document.querySelectorAll('#compareBody tr').length, 3, 'under-1000 filter: 3 rows');
eq(txt('compareCount'), 'Showing 3 of 10 headphones.', 'under-1000 count line');
document.querySelector('[data-filter="battery50"]').click();
eq(document.querySelectorAll('#compareBody tr').length, 4, 'battery50 filter: 4 rows');
document.querySelector('[data-filter="mic"]').click();
eq(document.querySelectorAll('#compareBody tr').length, 4, 'mic filter: 4 rows');
document.querySelector('[data-filter="light"]').click();
eq(document.querySelectorAll('#compareBody tr').length, 10, 'light filter: 10 rows');
eq(document.querySelector('#compareBody tr').getAttribute('data-id'), 'phil', 'light filter: Philips first');
document.querySelector('[data-filter="all"]').click();
document.getElementById('sortSel').value = 'price';
document.getElementById('sortSel').dispatchEvent(new window.Event('change', { bubbles: true }));
eq(document.querySelector('#compareBody tr').getAttribute('data-id'), 'zeb', 'sort price: Zeb-Thunder first');
document.getElementById('sortSel').value = 'battery';
document.getElementById('sortSel').dispatchEvent(new window.Event('change', { bubbles: true }));
eq(document.querySelector('#compareBody tr').getAttribute('data-id'), 'glide', 'sort battery: Glide 510 first');
document.getElementById('sortSel').value = 'score';
document.getElementById('sortSel').dispatchEvent(new window.Event('change', { bubbles: true }));

/* --- interaction: star / my shortlist --- */
document.querySelector('#finderTop [data-star="r430"]').click();
eq(txt('myCount'), '(1 saved)', 'star r430: 1 saved');
ok(document.querySelector('#myList').textContent.indexOf('boAt Rockerz 430 Gen 2') !== -1, 'my list shows r430');
ok(window.localStorage.getItem('soundkit-v1').indexOf('r430') !== -1, 'star persisted in localStorage');
document.querySelector('#myList [data-star="r430"]').click();
eq(txt('myCount'), '(0 saved)', 'unstar r430: 0 saved');
ok(document.querySelector('#myList').textContent.indexOf('Nothing saved yet') !== -1, 'my list empty message returns');

/* --- interaction: target price --- */
document.getElementById('targetIn').value = '1099';
document.getElementById('targetBtn').click();
ok(txt('targetNote').indexOf('₹1,099') !== -1, 'target note shows 1099');
document.getElementById('targetIn').value = '100';
document.getElementById('targetBtn').click();
eq(txt('toast'), 'Enter a target price between ₹500 and ₹1,499.', 'target below range rejected');
ok(txt('targetNote').indexOf('₹1,099') !== -1, 'target still 1099 after rejected input');

/* --- interaction: guide sheet --- */
document.querySelector('[data-guide="0"]').click();
ok(document.getElementById('sheet').classList.contains('open'), 'guide sheet opens');
eq(txt('sheetTitle'), 'The 60-second fit test', 'guide sheet title');
document.getElementById('sheetX').click();
ok(!document.getElementById('sheet').classList.contains('open'), 'guide sheet closes');

/* --- interaction: intro skip opens coach --- */
ok(!document.getElementById('intro').classList.contains('hide'), 'intro visible at load');
document.getElementById('introSkip').click();
ok(document.getElementById('intro').classList.contains('hide'), 'intro hides on skip');
await sleep(700);
ok(document.getElementById('coach').classList.contains('open'), 'coach opens after intro');
eq(txt('coachTitle'), 'Answer 4 questions, get 3 picks', 'coach step 1 title');
document.getElementById('coachNext').click();
eq(txt('coachTitle'), 'Tune the EQ desk, watch the list move', 'coach step 2 title');
document.getElementById('coachNext').click();
eq(txt('coachTitle'), 'Everything stays on your device', 'coach step 3 title');
eq(txt('coachNext'), 'Done', 'coach next becomes Done');
document.getElementById('coachNext').click();
ok(!document.getElementById('coach').classList.contains('open'), 'coach closes on Done');

/* --- interaction: copy summary (jsdom has no clipboard -> fallback path) --- */
document.getElementById('copyBtn').click();
await sleep(50);
eq(txt('toast'), 'Summary copied.', 'copy toast');

/* --- interaction: remove samples --- */
document.querySelector('#finderTop [data-star="zeb"]').click();
eq(txt('myCount'), '(1 saved)', 'star zeb before remove samples');
document.getElementById('removeSamplesBtn').click();
eq(txt('myCount'), '(0 saved)', 'after remove samples, 0 saved');
ok(txt('targetNote').indexOf('No alert set') !== -1, 'after remove samples, target cleared');
eq(document.getElementById('eqBass').value, '7', 'after remove samples, bass fader back to 7');
ok(document.querySelector('#finderTop .pick').textContent.indexOf('boAt Rockerz 430 Gen 2') !== -1, 'after remove samples, finder back to defaults');

/* --- interaction: erase-all two-tap --- */
document.querySelector('#finderTop [data-star="r430"]').click();
document.getElementById('eraseBtn').click();
eq(txt('eraseBtn'), 'Tap again to erase everything', 'erase arms on first tap');
document.getElementById('eraseBtn').click();
eq(txt('myCount'), '(0 saved)', 'after erase, 0 saved');
ok(document.querySelector('#finderTop .pick').textContent.indexOf('boAt Rockerz 430 Gen 2') !== -1, 'after erase, finder back to defaults');
})().then(() => {
  console.log('\nQA: ' + pass + ' passed, ' + fail + ' failed, ' + errors.length + ' jsdom errors');
  errors.forEach(e => console.log('JSERROR: ' + e));
  process.exit(fail || errors.length ? 1 : 0);
}).catch(e => { console.log('QA CRASH: ' + (e && e.stack || e)); process.exit(1); });
