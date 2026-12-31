/* ===== ما قبل 2027 لكل مشروع =====
   p.pre = {cost, net, ret}: إجماليات مرجعية اختيارية. لا تدخل الخزينة ولا المستحقات ولا costOf، وتُضاف إلى نموذج المشروع في الواجهة الجديدة فقط (nfM).
   المنفَّذ القديم يُحفظ كميات «progress» بتاريخ PRI_CUT، فتُكمل عليه كميات 2027 ولا يتكرر. */
var PRI_CUT='2026-12-31';
function priHas(p){var x=p.pre;return!!(x&&(num(x.cost)||num(x.net)||num(x.ret)))}
function priOldTx(t){return!!t.date&&String(t.date).slice(0,10)<=PRI_CUT}
/* نفس محرك المشروع على مجموعة حركات أخرى، ثم تعود الحركات كما كانت */
function priOn(txs,f){var T=S.txs;S.txs=txs;perfClear();try{return f()}finally{S.txs=T;perfClear()}}
function priCalc(p,txs){return priOn(txs,function(){var m=psModel(p);return{cost:m.cost,net:m.net,ret:m.ret,ev:m.ev,evN:m.evN,secs:nfSecs(p).map(function(g){return{k:g.k,pc:g.v?r2(g.e/g.v*100):0}})}})}
function priLocal(p){var L=S.txs.filter(function(t){return t.project_id===p.id&&priOldTx(t)});return L.length?priCalc(p,L):{cost:0,net:0,ret:0,ev:0,evN:0,secs:[]}}
(function(){var _m=nfM;nfM=function(p){var C=pdCache(),k='pri|'+p.id;if(!priHas(p))return _m(p);if(C[k])return C[k];var x=p.pre,m=Object.assign({},_m(p)),c=num(x.cost),n=num(x.net),r=num(x.ret);
 m.cost=r2(m.cost+c);m.net=r2(m.net+n);m.ret=r2(m.ret+r);m.wh=r2(m.wh+r);m.got=r2(m.got+n);m.res=r2(m.got-m.cost);m.evp=r2(m.ev-m.cost);if(c)m.kinds=by(m.kinds.concat([{l:'ما قبل 2027 (إجمالي)',v:c,n:0}]),function(q){return-q.v});return C[k]=m}})();
function priCard(p){var L=priLocal(p),x=p.pre||{},m=nfM(p),B={cost:r2(L.cost+num(x.cost)),net:r2(L.net+num(x.net)),ev:L.ev};
 if(!B.cost&&!B.net&&!B.ev)return'<h2>قبل 2027 وبعدها</h2><p class="nmu">الأرقام أعلاه لما سُجّل في هذا التطبيق فقط. إن بدأ المشروع قبل 2027 فاكتب إجمالياته.</p><p>'+nBtn('priEdit',p.id,'كتابة ما قبل 2027')+'</p>';
 var R=[['التكلفة',B.cost,m.cost],['وصلنا من العميل',B.net,m.net],['قيمة المنفَّذ',B.ev,m.evN?m.ev:0]],w=m.evN&&!B.ev&&B.cost?'تكلفة ما قبل 2027 مكتوبة بلا نسبة منفَّذ ← يظهر ربح التنفيذ أقل من الحقيقة ← اكتب نسبة المنفَّذ حتى 31-12.':B.ev&&!B.cost?'المنفَّذ قبل 2027 مكتوب بلا تكلفته ← يظهر ربح غير حقيقي ← اكتب التكلفة.':'';
 return'<div class="nhd"><h2>قبل 2027 وبعدها</h2>'+nBtn('priEdit',p.id,'تعديل')+'</div><table class="npri"><thead><tr><th></th><th>قبل 2027</th><th>من 2027</th><th>الإجمالي</th></tr></thead><tbody>'+R.map(function(r){return'<tr><th>'+r[0]+'</th><td>'+nM(r[1])+'</td><td>'+nM(r2(r[2]-r[1]))+'</td><td><b>'+nM(r[2])+'</b></td></tr>'}).join('')+'</tbody></table>'+(w?'<p class="nnote">'+w+'</p>':'')}
(function(){var _v=VIEWS.n_project;VIEWS.n_project=function(){var s=_v.apply(this,arguments),p=proj(S.vp);return p&&isFin()?s+'<section id="pri_c">'+priCard(p)+'</section>':s};
 var _l=VIEWS.n_projects;VIEWS.n_projects=function(){var s=_l.apply(this,arguments);if(!isFin())return s;var L=S.projects.filter(function(p){return!p.hold&&(p.boq||[]).length&&!priHas(p)&&!S.txs.some(function(t){return t.project_id===p.id&&priOldTx(t)})});return s+(L.length?'<h2>ما قبل 2027</h2><p class="nmu">اختياري: مشاريع لم تُكتب إجمالياتها السابقة.</p><div class="nchips">'+L.map(function(p){return'<button data-a="priEdit" data-p="'+p.id+'">'+h(p.name)+'</button>'}).join('')+'</div>':'')};
 var _c=psCard;psCard=function(p){return(priHas(p)?'<div class="hint">الأرقام التالية لما سُجّل في التطبيق فقط. ما قبل 2027 مكتوب إجماليًا: تكلفة '+fmt(num(p.pre.cost))+'، ومحصّل '+fmt(num(p.pre.net))+'. المجموع في صفحة المشروع بالواجهة الجديدة.</div>':'')+_c(p)}})();

/* ---------- النموذج ---------- */
function priQ(p){var M={};TX().forEach(function(t){if(t.type==='progress'&&t.project_id===p.id&&priOldTx(t))M[t.boq_id]=(M[t.boq_id]||0)+num(t.qty)});return M}
function priSecs(p){var Q=priQ(p);return nfSecs(p).map(function(g){var e=0;g.L.forEach(function(x){e+=Math.min(effQty(x.b),Q[x.b.id]||0)*num(x.b.price)});return{k:g.k,L:g.L.map(function(x){return{b:x.b,pq:Q[x.b.id]||0}}),pc:g.v?Math.round(e/g.v*1000)/10:0}})}
ACT.priEdit=function(id){var p=proj(id);if(!p||!isFin())return;var x=p.pre||{},L=priLocal(p),G=priSecs(p);S.priG=G;
 modal('ما قبل 2027 — '+h(p.name),'<p class="hint">كل الخانات اختيارية. لا تغيّر رصيد أي خزينة ولا مستحقات أحد.</p>'+(L.cost||L.net?'<p class="hint w">مسجّل في التطبيق بتاريخ قبل 2027: تكلفة '+fmt(L.cost)+'، ومحصّل '+fmt(L.net)+' ← كتابتها هنا تكررها ← اكتب الناقص فقط.</p>':S.db?'<p>'+nBtn('priRead',p.id,'اقرأ الأرقام من التطبيق القديم')+'</p><div id="pri_r"></div>':'')
 +'<div class="fg">'+fld('التكلفة حتى 31-12-2026',inp('pri_c1',x.cost||'','number','step="any"'))+fld('ما وصلنا من العميل فعلًا',inp('pri_n',x.net||'','number','step="any"'))+fld('محتجز عند العميل يُسترد',inp('pri_t',x.ret||'','number','step="any"'))+'</div>'
 +(G.length?'<h3>نسبة المنفَّذ حتى 31-12-2026</h3><div class="fg">'+fld('نسبة واحدة لكل الأقسام %',inp('pri_all','','number','step="any" min="0" max="100"'),'full')+G.map(function(g,i){return fld(h(g.k)+' %',inp('pri_g'+i,g.pc||'','number','step="any" min="0" max="100"'))}).join('')+'</div>':'<p class="hint">لا مقايسة للمشروع، فلا تُحسب قيمة المنفَّذ.</p>'),
 {save:async function(){return await priSave(p)}});
 var a=$('pri_all');if(a)a.addEventListener('input',function(){G.forEach(function(g,i){$('pri_g'+i).value=a.value})})};
async function priSave(p){var o=p.pre,n={cost:r2(num(v$('pri_c1'))),net:r2(num(v$('pri_n'))),ret:r2(num(v$('pri_t'))),by:S.user||'',at:new Date().toISOString()},L=[],bad='';if(n.cost<0||n.net<0||n.ret<0){toast('اكتب مبالغ موجبة');return false}
 (S.priG||[]).forEach(function(g,i){var s=String(v$('pri_g'+i)).trim(),pc=num(s);if(pc<0||pc>100){bad=g.k;return}if(Math.abs(pc-g.pc)<.05)return;g.L.forEach(function(x){var q=Math.round((effQty(x.b)*pc/100-x.pq)*1e4)/1e4;if(Math.abs(q)<1e-4)return;L.push({id:uid(),type:'progress',date:PRI_CUT,project_id:p.id,boq_id:x.b.id,qty:q,pct:pc,desc:'منفَّذ قبل 2027 «'+g.k+'» '+pc+'%',by:S.user,at:n.at,updated:n.at,status:'approved'})})});
 if(bad){toast('نسبة «'+bad+'» يجب أن تكون من 0 إلى 100');return false}
 if(L.length&&typeof closedBlock==='function'&&closedBlock(PRI_CUT)){toast('الفترة مقفلة حتى '+S.cfg.closedTo+' ← لا تُكتب نسبة قديمة ← افتح الفترة أولًا');return false}
 p.pre=n;if(!await dbSet('projects',p)){if(o)p.pre=o;else delete p.pre;return false}
 if(L.length){if(!await dbSetMany('txs',L)){perfClear();toast('حُفظت المبالغ ولم تُحفظ النسب ← اضغط حفظ مرة أخرى');return false}S.txs=S.txs.concat(L)}
 perfClear();closeModal();render();toast('✔ حُفظ ما قبل 2027 لمشروع «'+p.name+'»');return false}
/* قراءة فقط من التطبيق القديم، وتملأ الخانات ولا تحفظ */
ACT.priRead=async function(id){var p=proj(id),e=$('pri_r');if(!p||!e||S.priBusy)return;S.priBusy=1;var P=function(t,w){var x=$('pri_r');if(x)x.innerHTML='<p class="hint '+(w||'')+'">'+t+'</p>'};P('جارٍ القراءة من التطبيق القديم…');
 try{if(!S.priOld)S.priOld={t:await naRead('txs'),p:await naRead('projects')};var O=S.priOld,op=O.p.filter(function(x){return x.id===p.id})[0]||O.p.filter(function(x){return ssNorm(x.name)===ssNorm(p.name)})[0];if(!op){P('لا يوجد مشروع بهذا الاسم في التطبيق القديم ← اكتب الأرقام يدويًا.','w');return}
  var T=O.t.filter(function(t){return t.project_id===op.id&&priOldTx(t)}).map(function(t){return Object.assign({},t,{project_id:p.id})}),pn=T.filter(function(t){return t.status==='pending'}).length;if(!T.length){P('لا حركات لهذا المشروع في التطبيق القديم قبل 2027.','w');return}
  var c=priCalc(p,T);if(!$('pri_c1'))return;$('pri_c1').value=c.cost||'';$('pri_n').value=c.net||'';$('pri_t').value=c.ret||'';(S.priG||[]).forEach(function(g,i){var s=c.secs.filter(function(q){return q.k===g.k})[0],el=$('pri_g'+i);if(s&&s.pc&&el)el.value=Math.round(s.pc*10)/10});
  P('قُرئت الحركات: '+T.length+(pn?'، منها '+pn+' لم تُعتمد ولم تُحسب':'')+'. راجع الأرقام وعدّلها ثم احفظ.')}catch(x){console.error(x);P('تعذّرت القراءة ('+h((x&&(x.code||x.message))||'خطأ')+') ← اكتب الأرقام يدويًا.','w')}finally{S.priBusy=0}};
(function(){var s=document.createElement('style');s.textContent='.npri{width:100%;max-width:760px;border-collapse:collapse}.npri th,.npri td{padding:9px 6px;border-bottom:1px solid var(--nl);text-align:start;font-weight:400}.npri thead th{color:var(--nmu);font-size:13px}.npri td b{font-weight:700}@media(max-width:480px){.npri th,.npri td{padding:8px 3px;font-size:13px}}';document.head.appendChild(s)})();
