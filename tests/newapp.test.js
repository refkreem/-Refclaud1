// تطبيق 2027: بداية مستقلة، القراءة من القديم فقط، ولا كتابة فيه أبدًا
const { chromium } = require('playwright'); const path = require('path');
let f = 0, p = 0; const ck = (n, c, x) => { c ? p++ : f++; console.log(c ? '  ✔' : '  ✘', n, c ? '' : JSON.stringify(x)); };
const OLD = { claude_v4_meta: { config: { ns: 'v4', company: { name: 'شركة تجريبية' }, roles: { 'boss@x.com': 'admin', 'acc@x.com': 'accountant' }, contractors: [{ id: 'k1', name: 'مقاول أ', open: 700 }], suppliers: [], trash: [{ x: 1 }], cashStart: '2026-12-01' } },
  claude_v4_projects: { p1: { ns: 'v4', name: 'مشروع أ', code: 'P1', value: 1000, boq: [{ id: 'b1', desc: 'بند', unit: 'م2', qty: 10, price: 100 }] } },
  claude_v4_accounts: { a1: { ns: 'v4', name: 'الخزينة الرئيسية', kind: 'cash', opening: 5000 } },
  claude_v4_txs: { t1: { ns: 'v4', type: 'expense', status: 'approved', project_id: 'p1', date: '2026-12-10', amount: 300, account: 'a1' }, t2: { ns: 'v4', type: 'expense', purged: true, date: '2026-12-10', amount: 9 } } };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const url = 'file://' + path.resolve(__dirname, '../index.html');
  const open = async (old, mail) => { const pg = await (await b.newContext()).newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); await pg.route(/gstatic|cdnjs|googleapis/, r => r.abort());
    /* البيانات تُزرع مرة واحدة ثم يُعاد التحميل (لا سكربت بداية: كان يعيد الزرع أحيانًا عند إعادة التحميل) */
    await pg.goto(url.replace('index.html', 'README.md')); await pg.evaluate(([o, m]) => { localStorage.setItem('mp27_local', JSON.stringify(o)); localStorage.setItem('moqawel_test_email', m) }, [old, mail]);
    await pg.goto(url); await pg.waitForFunction(() => window.S && S.db && S.role); await pg.waitForTimeout(300); return pg; };
  const db = pg => pg.evaluate(() => JSON.parse(localStorage.getItem('mp27_local')));
  const oldOf = d => JSON.stringify(Object.keys(d).filter(k => /^claude_v4_/.test(k)).sort().map(k => [k, d[k]]));
  const before = oldOf(OLD);
  const go = async (pg, k) => { await pg.click(`[data-a=naGo][data-p=${k}]`); await pg.waitForFunction(() => !S.setup && !S.naBusy); await pg.waitForTimeout(400); };

  let pg = await open(OLD, 'boss@x.com');
  ck('المدير يرى ثلاث طرق للبداية', await pg.locator('[data-a=naGo]').count() === 3);
  ck('لا شيء يُكتب قبل الاختيار', !Object.keys(await db(pg)).some(k => /^mp27_/.test(k)), Object.keys(await db(pg)));
  await go(pg, 'base'); let d = await db(pg), r = await pg.evaluate(() => ({ p: S.projects.length, bq: S.projects[0].boq.length, t: S.txs.length, op: S.accounts[0].opening, con: S.cfg.contractors[0], tr: S.cfg.trash, cs: S.cfg.cashStart, face: nfOn(), role: S.role }));
  ck('«المشاريع والأسماء»: مشروع ومقايسته بلا حركات ولا أرصدة', r.p === 1 && r.bq === 1 && r.t === 0 && !r.op && !r.con.open && r.con.name === 'مقاول أ' && !r.cs, r);
  ck('الواجهة الجديدة افتراضية والدور محفوظ', r.face && r.role === 'admin', r);
  ck('القديم لم يتغير', oldOf(d) === before);
  await pg.evaluate(async () => { await dbSet('txs', { id: 'n1', type: 'expense', status: 'approved', date: '2027-01-02', amount: 50, project_id: 'p1' }); await dbDel('projects', 'p1') }); d = await db(pg);
  ck('حركة جديدة وحذف مشروع لا يمسان القديم', oldOf(d) === before && d.mp27_txs.n1 && !d.mp27_projects.p1);
  await pg.reload(); await pg.waitForFunction(() => window.S && S.db && S.role); await pg.waitForTimeout(300);
  ck('لا تعود شاشة البداية ولا المحذوف', await pg.evaluate(() => !S.setup && !S.projects.length), await pg.evaluate(() => [S.setup, S.projects.map(x => x.id), S.role, S.loadErr, S.txs.length])); ck('بلا أخطاء', !pg.errs.length, pg.errs);

  pg = await open(OLD, 'boss@x.com'); await go(pg, 'all'); r = await pg.evaluate(() => ({ t: S.txs.length, op: S.accounts[0].opening, c: costOf('p1').total === undefined ? costOf('p1') : costOf('p1').total }));
  ck('«كل شيء»: الحركات والأرصدة بلا المحذوف', r.t === 1 && r.op === 5000, r); ck('القديم لم يتغير بعد النقل الكامل', oldOf(await db(pg)) === before);

  pg = await open(OLD, 'boss@x.com'); await go(pg, 'new'); r = await pg.evaluate(() => ({ p: S.projects.length, a: S.accounts.length, con: (S.cfg.contractors || []).length, roles: S.cfg.roles }));
  ck('«بلا بيانات»: الصلاحيات فقط', r.p === 0 && r.con === 0 && r.roles['acc@x.com'] === 'accountant', r);

  pg = await open(OLD, 'acc@x.com'); ck('المحاسب لا يبدأ التطبيق', await pg.locator('[data-a=naGo]').count() === 0 && /المدير/.test(await pg.textContent('#main')));
  await pg.evaluate(() => ACT.naGo('all')); ck('ولا بالأمر المباشر', !Object.keys(await db(pg)).some(k => /^mp27_/.test(k)));
  pg = await open(OLD, 'stranger@x.com'); ck('بريد غريب لا يصبح مديرًا', await pg.evaluate(() => S.role) === 'none' && await pg.locator('[data-a=naGo]').count() === 0);

  pg = await open(OLD, 'boss@x.com'); await pg.evaluate(() => { const B = S.db.batch; let n = 0; S.db.batch = function () { if (++n === 2) { const e = new Error('x'); e.code = 'unavailable'; throw e } return B.call(S.db) } });
  await pg.click('[data-a=naGo][data-p=all]'); await pg.waitForFunction(() => !S.naBusy && /مرة أخرى/.test(document.getElementById('na_p').textContent)); d = await db(pg);
  ck('انقطاع النقل: تبقى شاشة البداية', await pg.evaluate(() => S.setup === 1) && !(d.mp27_meta || {}).config); await go(pg, 'all');
  ck('الإعادة تكمل بلا تكرار', await pg.evaluate(() => S.projects.length === 1 && S.txs.length === 1 && S.accounts.length === 1));
  await b.close(); console.log(`\nنجح ${p} / فشل ${f}`); process.exit(f ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
