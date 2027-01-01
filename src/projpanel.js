/* ===== لوحة المشروع كاملة داخل شاشة المشروع (طلب صاحب التطبيق 1-1-2027) =====
   أوامر المشروع كلها في مكان واحد، وتحتها تبويبات الشاشة القديمة نفسها (projectDetail) بأرقامها. وتحميل المقايسة من كل مكان يُحتاج فيه. */
var PP_TABS=['dash','boq','final','costs','txs'];
ACT.ppBoq=function(id){if(!proj(id))return;S.vp=id;ACT.boqImport()};
ACT.ppTab=function(a){var x=a.split('|');S.ppid=x[0];go('n_project',x[0],x[1]);ppScroll()};
function ppScroll(){setTimeout(function(){var e=$('pptabs');if(e)e.scrollIntoView({block:'start'})},60)}
ACT.ppLed=function(id){S.led.pid=id;S.led.rows=null;S.led.done='';go('ledimp')};
ACT.ppSmart=function(id){S.sqf.p=id;go('n_smart',id)};
function ppTools(p){var ms=pdMissing(p).length,nb=(p.boq||[]).length,G=[
 ['بيانات المشروع',[['projEdit',p.id,'تعديل البيانات',ms?'ناقص '+ms:''],['voEdit',p.id,'أوامر التغيير',(p.variations||[]).length||''],['nfPlan',p.id,'الجدول الزمني'],['nfDw',p.id,'المخططات']]],
 ['المقايسة والتنفيذ',[['ppBoq',p.id,nb?'إضافة إلى المقايسة':'تحميل المقايسة',nb?nb+' بند':'',!nb],['ppTab',p.id+'|boq','المقايسة وتكلفة كل بند'],['nfGo','n_items|'+p.id,'الكميات المنفذة'],['nfGo','n_cons|'+p.id,'المقاولون']]],
 ['المصروفات والإيراد',[['nfNewP',p.id,'تسجيل حركة','',1],['ppLed',p.id,'تحميل سجل المصروفات'],['nfIpc',p.id,'مستخلص العميل'],['nfGo','n_client|'+p.id,'دفعات العميل']]],
 ['المتابعة والتقارير',[['nfGo','n_ptx|'+p.id,'كل الحركات'],['bndGo',p.id,'التكلفة حسب بند الأعمال'],['ppSmart',p.id,'المقاول الذكي'],['nfPf',p.id,'الكشف الشامل والطباعة'],['pjwOpen',p.id,'مسح الحركات']]]];
 return'<section class="shc ppt noprint" aria-label="أوامر المشروع">'+G.map(function(g){return'<div><h3>'+g[0]+'</h3>'+g[1].filter(function(x){return ACT[x[0]]&&(x[0]!=='pjwOpen'||isAdmin())}).map(function(x){return'<button class="nb'+(x[4]?' p':'')+'" data-a="'+x[0]+'" data-p="'+x[1]+'">'+x[2]+(x[3]?' <small>'+x[3]+'</small>':'')+'</button>'}).join('')+'</div>'}).join('')+'</section>'}
function ppBody(p){if(S.ppid!==p.id){S.ppid=p.id;S.tab='dash'}if(PP_TABS.indexOf(S.tab)<0)S.tab='dash';var o=projectDetail(p),i=o.indexOf('<div class="tabs">');if(i<0)return'';o=o.slice(i).replace('🧭 ','');
 /* أزرار الشاشة القديمة مكررة في الأعلى */if(S.tab==='dash')o=o.replace(/<div class="flt noprint" style="margin-bottom:10px;flex-wrap:wrap">[\s\S]*?<\/div>/,'');return'<div id="pptabs">'+o+'</div>'}
(function(){var _v=VIEWS.n_project;VIEWS.n_project=function(){var o=_v.apply(this,arguments),p=proj(S.vp);if(!p||!isFin())return o;var i=o.indexOf('</section>')+10,j=o.indexOf('<div><h2>تفاصيل المشروع</h2>'),N=sqNotes(p).filter(function(n){return n.sev>=2});
  /* روابط «تفاصيل المشروع» صارت أوامر في الأعلى، ومكانها ملاحظات المقاول الذكي */
  if(j>0){var z=o.indexOf('</div></section>',j),tail=z<0?'':o.slice(z+16);o=o.slice(0,j)+'<div><h2>رأي المقاول الذكي</h2>'+(N.slice(0,4).map(function(n){return sqRow(n)}).join('')||'<p class="nmu">لا ملاحظات مهمة على هذا المشروع.</p>')+(N.length>4?'<p>'+nBtn('ppSmart',p.id,'باقي الملاحظات ('+(N.length-4)+')')+'</p>':'')+'</div></section>'+tail}
  return o.slice(0,i)+ppTools(p)+o.slice(i)+ppBody(p)};
 /* مشاريع بلا مقايسة عند تحميل المصروفات */
 function need(ids){return ids.map(proj).filter(function(p){return p&&!p.hold&&!(p.boq||[]).length})}
 function card(L){return L.length?'<div class="card ppn"><h3>المقايسة</h3><div class="hint w">تحميل المصروفات بلا مقايسة ← لا يظهر ربح أي بند ولا نسبة الصرف ← حمّل مقايسة المشروع الآن أو اتركها لوقت آخر.</div><div class="flt">'+L.map(function(p){return'<button class="btn" data-a="ppBoq" data-p="'+p.id+'">تحميل مقايسة «'+h(p.name)+'»</button>'}).join('')+'</div></div>':''}
 var _l=VIEWS.ledimp;VIEWS.ledimp=function(){var L=S.led,p0=proj(L.pid),ids={};
  if(L.rows){/* فُتح من مشروع، والملف لمشروع واحد: يُقترح المشروع نفسه ويمكن تغييره */var K={};L.rows.forEach(function(r){K[r.proj]=1});K=Object.keys(K);if(p0&&K.length===1&&L.map[K[0]]===undefined)L.map[K[0]]=p0.id}
  var o=_l.apply(this,arguments);if(p0&&!L.rows)o=o.replace('<div class="card">','<div class="hint">تحميل مصروفات: <b>'+h(p0.name)+'</b>. المشروع مقترح فقط، ويمكنك تغييره قبل التحميل.</div><div class="card">');
  Object.keys(L.map||{}).forEach(function(k){ids[L.map[k]]=1});if(L.done)S.txs.forEach(function(t){if(t.src==='import'&&t.project_id&&/^سجل مجمّع/.test(t.imp_batch||''))ids[t.project_id]=1});
  if(!L.rows&&!L.done)return o;var c=card(need(Object.keys(ids)));if(!c)return o;if(L.done)return o+c;var i=o.indexOf('<div class="card"><h3>٢) المشاريع');i=i<0?-1:o.indexOf('</div><div class="card">',i+10);return i<0?o+c:o.slice(0,i+6)+c+o.slice(i+6)};
 var _g=go;go=function(v,p,tab){if(v!=='ledimp'&&S.led)S.led.pid=null;if(v==='n_project'&&!tab)S.tab='dash';return _g.apply(this,arguments)};
 var s=document.createElement('style');s.textContent=`
.ppt{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 22px}.nfv .ppt h3{margin:2px 0 8px;padding-bottom:5px;border-bottom:1.5px solid var(--nl);font-size:16px}.ppt .nb{display:flex;width:100%;justify-content:space-between;align-items:center;gap:8px;text-align:start;margin-bottom:6px;min-height:42px;padding:5px 12px}.ppt .nb.p small{color:#fff}.nfv .ppt .nb:not(.p) small{color:#8a4b00}
#pptabs{scroll-margin-top:130px;margin-top:20px}#pptabs .tabs{display:flex;flex-wrap:wrap;gap:2px 4px;border-bottom:2px solid var(--nl);overflow:visible}#pptabs .tabs a{font-weight:700;padding:10px 14px;cursor:pointer;color:var(--ni);border-bottom:3px solid transparent;margin-bottom:-2px}#pptabs .tabs a.on{color:var(--nbl);border-color:var(--nbl)}
@media(max-width:900px){.ppt{grid-template-columns:repeat(2,minmax(0,1fr))}.ppt .nb{font-size:14px;padding:5px 9px;flex-wrap:wrap}}@media(max-width:340px){.ppt{grid-template-columns:1fr}}`;document.head.appendChild(s)})();
