/* الاختبارات القديمة تفحص الشاشات القديمة: نبدأها بالواجهة القديمة. يُشغَّل بـ node -r ./tests/oldface.js tests/x.test.js */
const pw = require('playwright'); const launch = pw.chromium.launch.bind(pw.chromium);
const seed = t => t.addInitScript(() => { try { localStorage.setItem('mp27Shell', '1'); if (!localStorage.getItem('mp27Face')) localStorage.setItem('mp27Face', 'old') } catch (e) {} });
pw.chromium.launch = async o => { const b = await launch(o); for (const k of ['newContext', 'newPage']) { const f = b[k].bind(b); b[k] = async x => { const t = await f(x); await seed(t); return t } } return b };
