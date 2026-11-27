(function(){
var ICONS={
'🗣️':'comments','📘':'book-open','📗':'book-open','🎯':'bullseye','⏱️':'clock','⚡':'bolt','✏️':'pen-to-square','✨':'sparkles','👓':'glasses','🧱':'layer-group','📱':'mobile-screen-button','🎚️':'sliders','🔧':'wrench','🔮':'wand-magic-sparkles','✍':'pen','🏫':'school','🙋':'hand','🖌':'paintbrush','🌍':'globe','📝':'clipboard-list','💡':'lightbulb','💬':'comment-dots','📄':'file-lines','🏷':'tag','🔖':'bookmark','🔗':'link','🧠':'brain','📘':'book-open','📖':'book-open','🎮':'gamepad','🖼':'images','🎬':'film','🏆':'trophy','🧩':'puzzle-piece','🎨':'palette','📊':'chart-column','➡':'arrow-left','→':'arrow-left','▶':'play','🔊':'volume-high','🏅':'medal','🚀':'rocket','⭐':'star','🌟':'star','🔍':'magnifying-glass','📌':'thumbtack','💻':'laptop','🛠':'screwdriver-wrench','🔒':'lock','✅':'circle-check','❌':'circle-xmark','✔':'check','✖':'xmark'
};
function icons(s){Object.keys(ICONS).sort(function(a,b){return b.length-a.length}).forEach(function(e){s=s.split(e).join('<i class="fa-solid fa-'+ICONS[e]+' lesson-icon" aria-hidden="true"></i>')});return s}
var R={
cards:function(x){return'<div class="grid">'+x.items.map(function(i){return'<div class="card"><div class="i">'+i[0]+'</div><h3>'+i[1]+'</h3><p>'+i[2]+'</p></div>'}).join('')+'</div>'},
flip:function(x){return'<div class="grid">'+x.items.map(function(i){return'<button class="card flip"><div class="i">'+i[0]+'</div><h3>'+i[1]+'</h3><div class="h">اضغط لتعرف أكتر</div><div class="b">'+i[2]+'</div></button>'}).join('')+'</div>'},
steps:function(x){return'<div class="flow">'+x.items.map(function(i,n){return'<div class="step"><b>'+(n+1)+'</b><p>'+(i[0]?'<em>'+i[0]+':</em> ':'')+i[1]+'</p></div>'}).join('')+'</div>'},
acc:function(x){return x.items.map(function(i){return'<div class="acc"><button>'+i[0]+'</button><div class="in">'+i[1]+'</div></div>'}).join('')},
code:function(x){return(x.cap?'<div class="cap">'+x.cap+'</div>':'')+'<pre class="code">'+x.t+'</pre>'},
raw:function(x){return x.t},
text:function(x){return'<div class="card"><p>'+x.t+'</p></div>'},
act:function(x){return'<div class="tip'+(x.gold?' k':'')+'"><span class="act-label">'+(x.k||'نشاط جماعي')+'</span><span>'+x.t+'</span></div>'},
table:function(x){return'<div class="table-wrap"><table class="tbl"><tr>'+x.head.map(function(h){return'<th>'+h+'</th>'}).join('')+'</tr>'+x.rows.map(function(r){return'<tr>'+r.map(function(c){return'<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'},
image:function(x){return'<figure class="fig media-inline"><img src="'+(window.TLessonRoot||'../')+x.src+'" alt="'+x.alt+'" loading="lazy"><figcaption>'+x.cap+'</figcaption></figure>'},
demo:function(x){return'<section class="css-demo"><div class="demo-head"><div><h3>'+x.h+'</h3><p>'+x.cap+'</p></div><button type="button" class="demo-toggle"><i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> تطبيق التنسيق</button></div><div class="demo-body"><pre class="code">'+x.code+'</pre><div class="demo-preview"><span class="preview-label">معاينة صفحة المدرسة</span><h4 class="preview-title">مدرسة معرفتي الإعدادية</h4><p class="preview-copy">مرحبًا بك في صفحة بيانات المدرسة.</p><span class="preview-chip">محتوى HTML</span></div></div><p class="demo-feedback" aria-live="polite">المعاينة قبل تطبيق CSS: تنسيق بسيط.</p></section>'}
};
window.TLesson={render:function(c){
 var root=c.root||'../';window.TLessonRoot=root;
 var h='<section class="hero"><small>'+c.unit+'</small><h1>'+c.title+'</h1><p>'+c.intro+'</p><ul class="goals">'+c.goals.map(function(g){return'<li>'+g+'</li>'}).join('')+'</ul><a class="bk" href="'+c.pdf+'" target="_blank" rel="noopener"><i class="fa-solid fa-book-open lesson-icon" aria-hidden="true"></i> افتح الكتاب المدرسي • '+c.pages+'</a></section>';
 h+='<figure class="fig media-inline hero-media"><img src="'+root+'assets/img/lesson-media/css-before-after.webp" alt="تحول صفحة ويب بسيطة إلى صفحة منسقة باستخدام CSS" loading="eager"><figcaption>HTML يقدّم محتوى الصفحة، وCSS يضيف إليه التنسيق والمظهر.</figcaption></figure>';
 if(c.key){var r=c.root||'';h+='<img class="ban" src="'+r+'assets/img/'+c.key+'.svg" alt="رسم توضيحي لموضوع الدرس">';if(c.say)h+='<div class="tch"><img src="'+r+'assets/teacher/'+c.key+'.jpg" onerror="this.onerror=null;this.src=\''+r+'assets/teacher/base.jpg\'" alt="مدرّسك"><div class="bub">'+c.say+'</div></div>'}
 c.sections.forEach(function(s){if(s.h)h+='<h2 class="s">'+s.h+'</h2>'+(s.l?'<p class="l">'+s.l+'</p>':'');h+=R[s.type](s)});
 var M=(window.TMEDIA||{})[c.key];if(M){h+='<h2 class="s">صور توضيحية</h2><div class="figs">'+(M.figs||[]).map(function(f){return'<figure class="fig"><img src="'+root+f.src+'" alt="'+f.cap+'" loading="lazy"><figcaption>'+f.cap+'</figcaption></figure>'}).join('')+'</div><h2 class="s">فيديو تعليمي</h2>'+(M.video?'<a class="vid" href="'+M.video.url+'" target="_blank" rel="noopener"><span class="pl"><i class="fa-solid fa-play" aria-hidden="true"></i></span><span><b>'+M.video.title+'</b><small>'+M.video.by+' • يفتح على يوتيوب</small></span></a>':'<div class="tip k">لا يتوفر حاليًا فيديو عربي موثوق ومرتبط بمحتوى هذا الدرس، فلم نضع رابطًا غير مؤكد. شاهد الشرح داخل الدرس وفي الكتاب المدرسي.</div>')}
 h+='<h2 class="s">الخلاصة</h2><div class="card"><p>'+c.summary+'</p></div><div class="cta"><a class="btn p" href="activity.html"><i class="fa-solid fa-gamepad lesson-icon" aria-hidden="true"></i> ابدأ لعبة الدرس</a></div>';
 h=icons(h);
 var m=document.getElementById('app');m.innerHTML=h;
 m.querySelectorAll('.flip').forEach(function(b){b.onclick=function(){b.classList.toggle('open')}});
 m.querySelectorAll('.acc>button').forEach(function(b){b.onclick=function(){b.parentNode.classList.toggle('open')}});
 m.querySelectorAll('.demo-toggle').forEach(function(b){b.onclick=function(){var d=b.closest('.css-demo');var on=d.classList.toggle('applied');b.innerHTML=on?'<i class="fa-solid fa-rotate-left" aria-hidden="true"></i> إعادة المعاينة':'<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> تطبيق التنسيق';d.querySelector('.demo-feedback').textContent=on?'تم تطبيق قواعد CSS: تغيّر لون الخلفية والعنوان وحجم الخط.':'المعاينة قبل تطبيق CSS: تنسيق بسيط.';b.setAttribute('aria-pressed',on?'true':'false')}});
 }};
})();
