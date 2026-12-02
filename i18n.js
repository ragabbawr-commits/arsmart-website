/* AR SMART — عربي / English
   اللغة بتتحدد من لغة الموبايل أول مرة، والزائر يقدر يغيّرها من زرار EN / ع (بتتحفظ).
   الصفحة بتتكتب بالعربي زي ما هي، ولو اللغة إنجليزي: الكلام بيتترجم من القاموس في i18n-en.js
   لكل كلمة عربي جديدة تظهر في الموقع: ضيفها في i18n-en.js (اختبار _tools/i18n_check.js بيطلّع الناقص). */
(function(){
  var KEY='arsmart-lang',saved=null;
  try{saved=localStorage.getItem(KEY)}catch(e){}
  var q=/[?&]lang=(ar|en)\b/.exec(location.search);if(q)saved=q[1];
  var nav=((navigator.languages&&navigator.languages[0])||navigator.language||'ar')+'';
  var lang=(saved==='ar'||saved==='en')?saved:(/^ar\b/i.test(nav)?'ar':'en');
  var EN=lang==='en';
  window.LANG=lang;window.EN=EN;
  window.L=function(a,e){return EN?e:a};
  window.setLang=function(l){try{localStorage.setItem(KEY,l)}catch(e){}
    if(/[?&]lang=/.test(location.search)){location.replace(location.pathname+location.hash)}else location.reload()};
  var de=document.documentElement;
  de.setAttribute('lang',lang);de.setAttribute('dir',EN?'ltr':'rtl');
  window.T=function(s){return s};
  if(!EN)return;
  de.classList.add('en');
  var me=document.currentScript&&document.currentScript.src||'';
  document.write('<script src="'+me.replace(/i18n\.js(\?[^#]*)?$/,'i18n-en.js$1')+'"><\/script>');

  var AR=/[؀-ۿ]/;
  var D=null,P=[];
  function dict(){if(!D){var x=window.I18N_EN||{};D=x.d||{};P=x.p||[]}return D}
  function one(s){
    var k=s.replace(/\s+/g,' ').trim();if(!k||!AR.test(k))return null;
    var d=dict();if(Object.prototype.hasOwnProperty.call(d,k))return d[k];
    var ks=keys();for(var j=0;j<ks.length;j++){var key=ks[j];
      if(k.length>key.length&&k.lastIndexOf(key,0)===0&&/[\s\-–(،,:]/.test(k.charAt(key.length))){
        var rest=k.slice(key.length),rr=AR.test(rest)?(/^ [|\-·–] /.test(rest)&&one(rest)!=null?' '+one(rest):null):rest;
        if(rr!=null&&!AR.test(rr))return d[key]+(/^[\s,.:;!?،)]/.test(rr)?'':' ')+rr.replace(/^ +/,' ').replace(/^ ?،/,',')}}
    var part=null;
    for(var i=0;i<P.length;i++){var m=P[i][0].exec(k);if(m){var r=P[i][1];
      var o=typeof r==='function'?r.apply(null,m):k.replace(P[i][0],r);
      if(!AR.test(o))return o;if(part==null&&o!==k)part=o}}
    return part}
  var KS=null;function keys(){if(!KS){KS=Object.keys(dict()).filter(function(x){return x.length>=8}).sort(function(a,b){return b.length-a.length})}return KS}
  /* ترجمة نص كامل، ولو مش موجود: سطر سطر (رسايل الواتساب) */
  function tr(s){if(s==null)return s;s=String(s);if(!AR.test(s))return s;
    if(/\S\s*\n\s*\S/.test(s))return s.split('\n').map(function(l){var x=one(l);return x!=null?keep(l,x):tr2(l)}).join('\n');
    var r=one(s);if(r!=null&&!AR.test(r))return keep(s,r);
    var r2=tr2(s);if(r2!==s)return r2;return r!=null?keep(s,r):s}
  /* سطر فيه "عنوان: قيمة" */
  function tr2(s){var m=/^(\s*)([^:\n]*[؀-ۿ][^:\n]*):\s*(.*)$/.exec(s);
    if(m){var a=one(m[2]);if(a!=null){var b=m[3]?one(m[3]):null;return m[1]+a+': '+(b!=null?b:m[3])}}
    return s}
  function keep(o,r){var a=/^\s*/.exec(o)[0],b=/\s*$/.exec(o)[0];return a+r+b}
  window.T=tr;
  var ATTR=['alt','aria-label','placeholder','title','data-tip'];
  var SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1};
  function waFix(el){var h=el.getAttribute('href');if(!h||h.indexOf('wa.me/')<0||h.indexOf('text=')<0)return;
    var i=h.indexOf('text=')+5,j=h.indexOf('&',i);if(j<0)j=h.length;
    var t;try{t=decodeURIComponent(h.slice(i,j))}catch(e){return}
    if(!AR.test(t))return;var n=tr(t);if(n!==t)el.setAttribute('href',h.slice(0,i)+encodeURIComponent(n)+h.slice(j))}
  function el1(el){
    if(el.closest&&el.closest('[data-noi18n]'))return;
    for(var i=0;i<ATTR.length;i++){var a=ATTR[i],v=el.getAttribute(a);
      if(v&&AR.test(v)){var n=tr(v);if(n!==v)el.setAttribute(a,n)}}
    if(el.tagName==='A')waFix(el);
    if(el.hasAttribute('dir')&&el.getAttribute('dir')==='rtl'&&el!==de)el.setAttribute('dir','ltr');
    if(el.getAttribute('lang')==='ar')el.setAttribute('lang','en');
    if(el.tagName==='INPUT'&&(el.type==='button'||el.type==='submit')&&AR.test(el.value)){el.value=tr(el.value)}
  }
  function txt(n){var p=n.parentNode;if(!p||SKIP[p.nodeName])return;
    if(p.closest&&p.closest('[data-noi18n]'))return;
    var v=n.nodeValue;if(!v||!AR.test(v))return;var r=tr(v);if(r!==v)n.nodeValue=r}
  function walk(root){
    if(root.nodeType===3){txt(root);return}
    if(root.nodeType!==1||(SKIP[root.nodeName]&&root.nodeName!=='TEXTAREA'))return;
    if(root.closest&&root.closest('[data-noi18n]'))return;
    el1(root);
    var w=document.createTreeWalker(root,5,null),n;
    while((n=w.nextNode())){if(n.nodeType===3)txt(n);else if(!SKIP[n.nodeName]||n.nodeName==='TEXTAREA')el1(n)}
  }
  window.trDom=walk;
  var mo=new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++){var m=ms[i];
      if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}
      else if(m.type==='characterData')txt(m.target);
      else if(m.type==='attributes'&&m.target.nodeType===1)el1(m.target)}
  });
  mo.observe(de,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR.concat(['href','dir','value'])});
  /* document.title */
  var td=Object.getOwnPropertyDescriptor(Document.prototype,'title');
  if(td&&td.set)Object.defineProperty(document,'title',{configurable:true,get:function(){return td.get.call(this)},set:function(v){td.set.call(this,tr(v))}});
  /* alert/confirm لو استُخدموا */
  var oa=window.alert;window.alert=function(m){return oa.call(window,tr(m))};
})();
