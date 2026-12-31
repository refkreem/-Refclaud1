// ما قبل 2027: إجماليات مرجعية لا تمس الخزينة ولا المستحقات، والمنفَّذ لا يتكرر، والقديم يُقرأ ولا يُكتب
const { chromium } = require('playwright'); let ok = 0, bad = 0; const T = (n, c, x) => { c ? ok++ : bad++; if (!c) console.log('✘', n, JSON.stringify(x)) };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), pg = await b.newPage({ viewport: { width: +process.env.W || 390, height: 844 } }); pg.on('pageerror', e => { bad++; console.log('PAGEERR', e.message) }); pg.on('dialog', d => d.accept());
  const u = 'file://' + process.cwd() + '/'; await pg.route(/gstatic|cdnjs|googleapis|jsdelivr/, r => r.abort()); await pg.goto(u + 'README.md');
  await pg.evaluate(() => { const boq = [{ id: 'b1', name: 'دهانات بلاستيك', unit: 'م2', qty: 1000, price: 100, group: 'أعمال دهانات' }, { id: 'b2', name: 'سيراميك أرضيات', unit: 'م2', qty: 100, price: 500, group: 'أعمال أرضيات' }], ap = { ns: 'v4', status: 'approved' };
    localStorage.setItem('moqawel_test_email', 'a@x.com'); localStorage.setItem('mp27_local', JSON.stringify({ claude_v4_meta: { config: { ns: 'v4', roles: { 'a@x.com': 'admin' }, contractors: [{ id: 'c1', name: 'مقاول ألف' }], workers: [{ name: 'عامل جيم' }] } },
      claude_v4_projects: { p1: { ns: 'v4', name: 'مبنى الاختبار', code: 'P1', value: 0, boq }, p2: { ns: 'v4', name: 'مبنى جديد', code: 'P2', boq: [] } }, claude_v4_accounts: { a1: { ns: 'v4', name: 'الخزينة الرئيسية', kind: 'cash', opening: 0 } },
      claude_v4_txs: { t1: { ...ap, type: 'expense', category: 'نقل', project_id: 'p1', date: '2026-10-01', amount: 40000, account_id: 'a1' }, t2: { ...ap, type: 'revenue', kind: 'مستخلص جاري', project_id: 'p1', date: '2026-11-01', amount: 70000, account_id: 'a1', wh: [{ k: 'ret', amt: 5000 }] }, t3: { ...ap, type: 'progress', project_id: 'p1', boq_id: 'b1', date: '2026-11-01', qty: 500 }, t4: { ...ap, type: 'expense', category: 'نقل', project_id: 'p1', date: '2027-01-05', amount: 999, account_id: 'a1' }, t5: { ...ap, status: 'pending', type: 'expense', category: 'نقل', project_id: 'p1', date: '2026-12-01', amount: 777 } } })) });
  await pg.goto(u + 'index.html'); await pg.waitForSelector('[data-a=naGo]'); const old0 = await pg.evaluate(() => { const d = JSON.parse(localStorage.mp27_local); return JSON.stringify(Object.keys(d).filter(k => /^claude/.test(k)).map(k => d[k])) });
  await pg.click('[data-a=naGo][data-p=base]'); await pg.waitForFunction(() => !S.setup && !S.naBusy); await pg.waitForTimeout(400);
  const ev = (f, a) => pg.evaluate(f, a), w = (n = 200) => pg.waitForTimeout(n);
  const snap = () => ev(() => { perfClear(); return { box: accStats(S.accounts[0]).bal, av: cyAvail(), owe: nfOwe().t, eng: projTotals('p1').cost } });
  await ev(async () => { S.accounts[0].opening = 9000; await dbSet('accounts', S.accounts[0]) }); const s0 = await snap();
  await ev(() => ACT.nfGo('n_projects')); T('الاقتراح للمشروع ذي المقايسة فقط', await ev(() => document.querySelectorAll('[data-a=priEdit]').length === 1));
  await ev(() => ACT.nfGo('n_project|p1')); await pg.click('[data-a=priEdit]'); await pg.click('[data-a=priRead]'); await pg.waitForFunction(() => /قُرئت/.test(($('pri_r') || {}).textContent || '')); let r = await ev(() => [$('pri_c1').value, $('pri_n').value, $('pri_t').value].map(x => x.replace(/,/g, '')).concat([ S.priG.map((g, i) => [g.k, $('pri_g' + i).value]), $('pri_r').textContent]));
  T('القراءة من القديم: بلا 2027 ولا المعلّق', r[0] === '40000' && r[1] === '65000' && r[2] === '5000' && r[3].some(x => x[1] === '50') && r[3].some(x => x[1] === '') && /4، منها 1/.test(r[4]), r);
  T('القراءة لا تحفظ', await ev(() => !proj('p1').pre && !S.txs.length)); T('النموذج بلا تمرير أفقي', await ev(() => document.documentElement.scrollWidth <= innerWidth));
  const save = async () => { await ev(() => { const L = [...document.querySelectorAll('button')].filter(b => /^\s*حفظ/.test(b.textContent) && b.offsetParent); L[L.length - 1].click() }); await w(400) };
  if (process.env.SHOT) await pg.screenshot({ path: '/tmp/pri0.png' });
  await save(); let m = await ev(() => { const m = nfM(proj('p1')); return { c: m.cost, n: m.net, r: m.ret, ev: m.ev, evp: m.evp, res: m.res, k: m.kinds.reduce((s, x) => s + x.v, 0), t: $('pri_c').innerText } });
  T('الإجماليات والربح', m.c === 40000 && m.n === 65000 && m.r === 5000 && m.ev === 50000 && m.evp === 10000 && m.res === 25000 && m.k === 40000, m); const s1 = await snap(); T('لا أثر على الخزينة والمستحقات والمحرك', JSON.stringify(s0) === JSON.stringify(s1), [s0, s1]);
  if (process.env.SHOT) { await ev(() => $('pri_c').scrollIntoView()); await pg.screenshot({ path: process.env.SHOT }) }
  await pg.click('[data-a=priEdit]'); await save(); T('الحفظ مرتين لا يكرر', await ev(() => nfM(proj('p1')).ev === 50000 && S.txs.length === 1), await ev(() => S.txs.length));
  await ev(async () => { await saveTx({ type: 'progress', date: '2027-01-10', project_id: 'p1', boq_id: 'b1', qty: 100, desc: '' }); await saveTx({ type: 'expense', category: 'نقل', date: '2027-01-10', project_id: 'p1', amount: 3000, account_id: S.accounts[0].id }); perfClear(); ACT.nfGo('n_project|p1') }); await w();
  T('قبل/بعد/الإجمالي', await ev(() => { const c = [...document.querySelectorAll('.npri tbody tr')].map(t => [...t.querySelectorAll('td')].map(x => x.textContent.trim().replace(/[^\d]/g, ''))); return JSON.stringify(c) === JSON.stringify([['40000', '3000', '43000'], ['65000', '0', '65000'], ['50000', '10000', '60000']]) }), await ev(() => document.querySelector('.npri').innerText));
  await pg.click('[data-a=priEdit]'); T('تعديل القديم لا يرى كميات 2027', await ev(() => S.priG.some(g => g.pc === 50))); await pg.fill('#pri_all', '150'); await save(); T('نسبة فوق 100 مرفوضة', await ev(() => !!$('pri_all') && nfM(proj('p1')).ev === 60000));
  await pg.fill('#pri_all', '20'); await save(); T('نسبة واحدة للكل تصحح القديم وتبقي الجديد', await ev(() => nfM(proj('p1')).ev === 20000 + 10000 + 10000), await ev(() => nfM(proj('p1')).ev));
  await pg.reload(); await pg.waitForFunction(() => window.S && S.db && S.projects && S.projects.length); await w(500); T('محفوظ بعد إعادة الفتح', await ev(() => nfM(proj('p1')).cost === 43000 && proj('p1').pre.net === 65000));
  await ev(() => ACT.projEdit('p1')); await save(); T('تعديل بيانات المشروع لا يمسح الخانة', await ev(() => (proj('p1').pre || {}).cost === 40000));
  T('ملاحظة في الشاشة القديمة', await ev(() => /ما قبل 2027 مكتوب إجماليًا/.test(psCard(proj('p1')))));
  /* سلفة قديمة: بتاريخ قبل بداية الخزنة تبقى على العامل ولا تخصم من الجرد */
  r = await ev(async () => { S.cfg.cashStart = '2027-01-01'; perfClear(); const b0 = accStats(S.accounts[0]).bal; await saveTx({ type: 'adv', kind: 'worker', party: 'عامل جيم', amount: 500, date: '2026-12-31', account_id: S.accounts[0].id, pay_method: 'نقدي', desc: '' }); perfClear(); return [b0, accStats(S.accounts[0]).bal, workerAdv('عامل جيم')] }); T('سلفة قديمة على العامل والجرد ثابت', r[0] === r[1] && r[2] === 500, r);
  T('التطبيق القديم لم يتغير', await ev(o => { const d = JSON.parse(localStorage.mp27_local); return JSON.stringify(Object.keys(d).filter(k => /^claude/.test(k)).map(k => d[k])) === o }, old0));
  await ev(() => { S.role = 'engineer'; S.user = 'e@x.com'; ACT.nfGo('n_projects') }); T('المهندس لا يرى المبالغ السابقة', await ev(() => !/ما قبل 2027/.test($('main').innerText)));
  await ev(() => { closeModal(); ACT.priEdit('p1') }); T('ولا يفتح النموذج', await ev(() => !$('pri_c1')));
  console.log('نجح', ok, 'فشل', bad); await b.close(); process.exit(bad ? 1 : 0)
})().catch(e => { console.error(e); process.exit(2) });
