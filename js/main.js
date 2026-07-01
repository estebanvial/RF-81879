  // barre de progression
  var prog = document.getElementById('progress');
  function onScroll(){
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    prog.style.width = (max>0 ? (h.scrollTop/max*100) : 0) + '%';
  }
  document.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // stagger delays
  document.querySelectorAll('[data-stg]').forEach(function(g){
    Array.prototype.slice.call(g.children).forEach(function(c,i){
      c.classList.add('stg-item'); c.style.transitionDelay = (i*70)+'ms';
    });
  });

  // reveal au scroll
  (function(){
    var els = document.querySelectorAll('.rv');
    if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
    var io = new IntersectionObserver(function(en){
      en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.14,rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e)});
  })();

  // balayage "scan" une seule fois sur chaque schéma
  (function(){
    var schemas = document.querySelectorAll('.schematic');
    if(!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function(en){
      en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('scan'); io.unobserve(e.target);} });
    },{threshold:.4});
    schemas.forEach(function(s){io.observe(s)});
  })();
  window.addEventListener('load',function(){
    setTimeout(function(){
      document.querySelectorAll('.rv:not(.in)').forEach(function(e){
        if(e.getBoundingClientRect().top < window.innerHeight*1.15){ e.classList.add('in'); }
      });
    },120);
  });

  // fiches armement (dépliables, une seule ouverte à la fois)
  (function(){
    var btns = document.querySelectorAll('.tag[data-arm]');
    btns.forEach(function(btn){
      btn.addEventListener('click', function(){
        var open = btn.getAttribute('aria-expanded') === 'true';
        btns.forEach(function(b){ b.setAttribute('aria-expanded','false'); });
        document.querySelectorAll('.armcard').forEach(function(p){ p.hidden = true; p.classList.remove('show'); });
        if(!open){
          var panel = document.getElementById('arm-' + btn.getAttribute('data-arm'));
          btn.setAttribute('aria-expanded','true');
          panel.hidden = false;
          void panel.offsetWidth;      // reflow pour relancer l'animation
          panel.classList.add('show');
        }
      });
    });
  })();

  // carrousel photos + vidéo
  (function(){
    var root = document.getElementById('crash-slider');
    if(!root) return;
    var view  = root.querySelector('.slider__view');
    var track = root.querySelector('.slider__track');
    var slides= Array.prototype.slice.call(root.querySelectorAll('.slide'));
    var dotsW = document.getElementById('crash-dots');
    var cap   = document.getElementById('crash-cap');
    var count = document.getElementById('crash-count');
    var i = 0, n = slides.length;

    slides.forEach(function(s, idx){
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Voir l\'image ' + (idx + 1));
      b.addEventListener('click', function(){ go(idx); });
      dotsW.appendChild(b);
    });
    var dots = Array.prototype.slice.call(dotsW.children);

    function render(){
      track.style.transform = 'translateX(' + (-i * 100) + '%)';
      dots.forEach(function(d, idx){ d.classList.toggle('on', idx === i); });
      cap.textContent = slides[i].getAttribute('data-cap') || '';
      count.textContent = (i + 1) + ' / ' + n;
      slides.forEach(function(s, idx){
        var v = s.querySelector('video');
        if(v && idx !== i){ v.pause(); }
      });
    }
    function go(x){ i = (x + n) % n; render(); }

    root.querySelector('.next').addEventListener('click', function(){ go(i + 1); });
    root.querySelector('.prev').addEventListener('click', function(){ go(i - 1); });

    var x0 = null;
    view.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
    view.addEventListener('touchend', function(e){
      if(x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if(Math.abs(dx) > 40){ go(dx < 0 ? i + 1 : i - 1); }
      x0 = null;
    }, {passive:true});

    root.setAttribute('tabindex', '0');
    root.addEventListener('keydown', function(e){
      if(e.key === 'ArrowRight') go(i + 1);
      else if(e.key === 'ArrowLeft') go(i - 1);
    });

    render();
  })();
