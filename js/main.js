(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s,c){return (c||document).querySelector(s)}, $$ = function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  /* ---------- language switch (Arabic default, English in data-en attributes) ---------- */
  var html = document.documentElement, lang = 'ar';
  try { lang = localStorage.getItem('alzey-lang') || 'ar'; } catch(e){}
  var quotes = $$('.litq');
  function splitWords(){
    quotes.forEach(function(q){
      var txt = q.textContent.trim(); q.textContent = '';
      txt.split(/\s+/).forEach(function(w,i){ if(i) q.appendChild(document.createTextNode(' ')); var s=document.createElement('span'); s.className='w'; s.textContent=w; q.appendChild(s); });
    });
  }
  function pick(el,key,l){ return l==='ar' ? el.dataset['ar'+key] : (el.dataset[l+key] || el.dataset['en'+key]); }
  function splitChars(){
    quotes.forEach(function(q){
      var txt = q.textContent.trim(); q.textContent = '';
      Array.from(txt).forEach(function(c){ var s=document.createElement('span'); s.className='w'; s.textContent=c; q.appendChild(s); });
    });
  }
  function setLang(l){
    if(['ar','en','zh'].indexOf(l) < 0) l = 'ar';
    lang = l;
    $$('[data-en]').forEach(function(el){
      if(el.dataset.ar === undefined) el.dataset.ar = el.textContent;
      el.textContent = pick(el,'',l);
    });
    $$('[data-en-href]').forEach(function(el){
      if(el.dataset.arHref === undefined) el.dataset.arHref = el.getAttribute('href');
      el.setAttribute('href', pick(el,'Href',l));
    });
    $$('[data-en-alt]').forEach(function(el){
      if(el.dataset.arAlt === undefined) el.dataset.arAlt = el.alt;
      el.alt = pick(el,'Alt',l);
    });
    var ltr = l !== 'ar';
    html.lang = l === 'zh' ? 'zh-CN' : l; html.dir = ltr ? 'ltr' : 'rtl';
    html.dataset.l = l;
    document.title = {ar:'شركة الزي المتخصص للصناعة | ALZEY', en:'Specialized Uniform Company for Industry | ALZEY', zh:'专业制服工业公司 | ALZEY'}[l];
    $$('#langBtn button, #hLang button').forEach(function(b){ b.classList.toggle('on', b.dataset.l === l); b.setAttribute('aria-pressed', b.dataset.l === l); });
    $$('.hand').forEach(function(h){h.textContent = ltr ? '→' : '←'});
    $$('.cc .go, .dbtn .go').forEach(function(g){g.textContent = ltr ? '→' : '←'});
    if(l === 'zh') splitChars(); else splitWords();
    try { localStorage.setItem('alzey-lang', l); } catch(e){}
    if(window.__alzeyResize) window.__alzeyResize();
  }
  $$('#langBtn button, #hLang button').forEach(function(b){ b.addEventListener('click', function(){ setLang(b.dataset.l); }); });
  setLang(lang);

  /* reveal on scroll + counters */
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  },{threshold:.18, rootMargin:'0px 0px -6% 0px'});
  $$('.rv, #values').forEach(function(el){io.observe(el)});

  /* product deck dots (mobile swipe) */
  var deck = $('#deck'), dots = $$('#dots i');
  deck.addEventListener('scroll', function(){
    var cards = deck.children, mid = deck.getBoundingClientRect().left + deck.clientWidth/2, best=0, bd=1e9;
    for(var i=0;i<cards.length;i++){ var r=cards[i].getBoundingClientRect(), d=Math.abs(r.left+r.width/2-mid); if(d<bd){bd=d;best=i} }
    dots.forEach(function(d,i){d.classList.toggle('on', i===best)});
  },{passive:true});

  /* card tilt on desktop */
  if(matchMedia('(hover:hover)').matches && !reduce){
    $$('.pcard').forEach(function(c){
      c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        c.style.transform='perspective(900px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg) translateY(-6px)'});
      c.addEventListener('mouseleave',function(){c.style.transform=''});
    });
  }

  /* flip cards */
  $$('.flip').forEach(function(f){
    function t(){f.classList.toggle('on')}
    f.addEventListener('click',t);
    f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}});
  });

  /* scroll-driven pieces */
  var bar = $('.progress i'), hs = $('#hs'), track = $('#track'), shots = $$('.shot'), rail = $('#hsRail'), hsNum = $('#hsNum'),
      steps = $$('.step'), stepsBox = $('#steps'), fill = $('#stepsFill'), par = $$('[data-par]'), orb = $('#topOrb'),
      heroBg = $('.hero-bg'), dist = 0;

  function size(){
    dist = Math.max(0, track.scrollWidth - innerWidth);
    hs.style.setProperty('--hs-h', (innerHeight + dist) + 'px');
  }
  function pad(n){return (n<10?'0':'')+n}

  function onScroll(){
    var y = scrollY, vh = innerHeight, docH = document.documentElement.scrollHeight - vh;
    bar.style.transform = 'scaleX('+(docH>0 ? y/docH : 0)+')';
    document.body.classList.toggle('scrolled', y > 40);
    orb.classList.toggle('show', y > docH*0.7);
    if(!reduce && y < vh) heroBg.style.translate = '0 '+(y*0.3)+'px';

    /* horizontal gallery: RTL track slides to the right */
    var r = hs.getBoundingClientRect(), p = Math.min(Math.max(-r.top / (r.height - vh || 1), 0), 1);
    track.style.transform = 'translate3d('+(p*dist*(html.dir==='rtl'?1:-1))+'px,0,0)';
    rail.style.transform = 'scaleX('+p+')';
    var cx = innerWidth/2, cur = 0, bd = 1e9;
    shots.forEach(function(s,i){var b=s.getBoundingClientRect(), d=Math.abs(b.left+b.width/2-cx); if(d<bd){bd=d;cur=i}
      if(!reduce) s.style.setProperty('--s', (1 - Math.min(d/innerWidth,1)*0.12).toFixed(3)); });
    hsNum.textContent = pad(cur+1)+' / '+pad(shots.length);

    /* process line */
    var sb = stepsBox.getBoundingClientRect(), mark = vh*0.6, sp = Math.min(Math.max((mark - sb.top)/sb.height,0),1);
    fill.style.transform = 'scaleY('+sp+')';
    steps.forEach(function(s){ var b=s.getBoundingClientRect(); s.classList.toggle('lit', b.top + b.height/2 < mark) });

    /* quote words light up */
    quotes.forEach(function(q){
      var words = q.children, qb = q.getBoundingClientRect(), qp = Math.min(Math.max((vh*0.9 - qb.top)/(qb.height + vh*0.3),0),1), n = Math.round(qp*words.length);
      for(var i=0;i<words.length;i++) words[i].classList.toggle('on', i<n);
    });

    /* parallax */
    if(!reduce) par.forEach(function(el){var b=el.parentNode.getBoundingClientRect(); el.style.transform='translateY('+((b.top+b.height/2-vh/2)*(+el.dataset.par))+'px)'});
  }

  var ticking = false;
  function req(){ if(!ticking){ticking=true; requestAnimationFrame(function(){ticking=false; onScroll()})} }
  addEventListener('scroll', req, {passive:true});
  addEventListener('resize', function(){size(); req()});
  window.__alzeyResize = function(){ size(); onScroll(); };
  addEventListener('load', function(){size(); onScroll()});
  size(); onScroll();
  /* quick-access helper */
  var helper = $('#helper'), hBtn = $('#hBtn');
  function setOpen(o){helper.classList.toggle('open',o); hBtn.setAttribute('aria-expanded',o)}
  hBtn.addEventListener('click',function(e){e.stopPropagation(); setOpen(!helper.classList.contains('open'))});
  $('#hClose').addEventListener('click',function(){setOpen(false); hBtn.focus()});
  document.addEventListener('click',function(e){if(!helper.contains(e.target)) setOpen(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') setOpen(false)});
  $$('.h-grid a').forEach(function(a){a.addEventListener('click',function(e){
    var t = document.getElementById(a.getAttribute('href').slice(1)); if(!t) return; e.preventDefault(); setOpen(false);
    scrollTo({top: t.getBoundingClientRect().top + scrollY - (t.id==='hs'?0:10), behavior: reduce?'auto':'smooth'});
  })});
  addEventListener('scroll',function(){hBtn.classList.toggle('show', scrollY > innerHeight*0.5 || helper.classList.contains('open'))},{passive:true});

  orb.addEventListener('click', function(){scrollTo({top:0, behavior: reduce?'auto':'smooth'})});

  /* email buttons: if no email app opens, offer copy / webmail */
  var mailBox = $('#mailBox');
  if(mailBox){
    var mbOk = $('#mbOk'), lastFocus = null;
    function closeMail(){ mailBox.hidden = true; mbOk.classList.remove('on'); if(lastFocus) lastFocus.focus(); }
    function openMail(href){
      var subj = ''; try { subj = decodeURIComponent((href.split('subject=')[1]||'')); } catch(e){}
      var to = 'info@alzey.com.sa', q = encodeURIComponent(subj);
      $('#mbGmail').href = 'https://mail.google.com/mail/?view=cm&to=' + to + '&su=' + q;
      $('#mbOutlook').href = 'https://outlook.office.com/mail/deeplink/compose?to=' + to + '&subject=' + q;
      $('#mbApp').href = href;
      mailBox.hidden = false; $('#mbGmail').focus();
    }
    var desktop = matchMedia('(hover:hover) and (pointer:fine)').matches;
    $$('a[href^="mailto:"]').forEach(function(a){
      if(a.id === 'mbApp') return;
      a.addEventListener('click', function(e){
        lastFocus = a;
        if(desktop){ e.preventDefault(); openMail(a.getAttribute('href')); return; }
        var left = false, onBlur = function(){ left = true; };
        window.addEventListener('blur', onBlur);
        document.addEventListener('visibilitychange', onBlur);
        setTimeout(function(){
          window.removeEventListener('blur', onBlur);
          document.removeEventListener('visibilitychange', onBlur);
          if(!left) openMail(a.getAttribute('href'));
        }, 1200);
      });
    });
    $('#mbX').addEventListener('click', closeMail);
    mailBox.addEventListener('click', function(e){ if(e.target === mailBox) closeMail(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !mailBox.hidden) closeMail(); });
    $('#mbCopy').addEventListener('click', function(){
      var t = 'info@alzey.com.sa';
      function done(){ mbOk.classList.add('on'); }
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(done, fallback); } else fallback();
      function fallback(){ var i=document.createElement('textarea'); i.value=t; document.body.appendChild(i); i.select(); try{document.execCommand('copy'); done();}catch(e){} i.remove(); }
    });
  }
})();
