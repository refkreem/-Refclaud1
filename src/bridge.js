/* ===== لماذا يختلف إجمالي المصروفات عن تكلفة المشروع؟ =====
   صفحة المصروفات تعرض كل ما صُرف، والتكلفة تستبعد ما يعود لنا. السطر يعرض الفرق ببنوده بدل أن يبدو خطأ. عرض فقط، بنفس psBridge */
function brgOf(p){var c=psModel(p).cost,b=psBridge(p,c);return{c:c,t:b.tot,L:b.L}}
function brgTxt(p){var b=brgOf(p);if(!b.L.length)return'';return'إجمالي المصروفات <b>'+fmt(b.t)+'</b>'+b.L.map(function(x){return(x.v<0?' + ':' − ')+h(x.l)+' <b>'+fmt(Math.abs(x.v))+'</b>'}).join('')+' = تكلفة المشروع <b>'+fmt(b.c)+'</b>'}
(function(){var _s=expStrip;expStrip=function(){var s=_s(),f=expFlt(),p=f.project?proj(f.project):S.projects.length===1?S.projects[0]:null;if(!p||!isFin()||f.type||f.cat||f.from||f.to||f.q||f.np||f.band)return s;var t=brgTxt(p);return t?s+'<div class="hint" id="exp_brg" style="margin-bottom:10px">'+t+'. ما يعود لنا ليس تكلفة على المشروع.</div>':s};
 var _v=VIEWS.n_project;VIEWS.n_project=function(){var s=_v.apply(this,arguments),p=proj(S.vp);if(!p||!isFin())return s;var t=brgTxt(p);return t?s+'<p class="nmu" id="n_brg">'+t+'.</p>':s}})();
