// Shared ambient effects used on every page: cursor-following glow,
// custom cursor dot/ring (desktop only), and glass-card scroll reveal.
(function(){
  // ambient cursor-following glow (the warm blob that follows the mouse)
  var glow = document.getElementById('cursorGlow');
  if(glow){
    var gx = innerWidth/2, gy = innerHeight/2, mx = gx, my = gy;
    window.addEventListener('mousemove', function(e){ mx = e.clientX; my = e.clientY; glow.style.opacity = .5; });
    window.addEventListener('mouseleave', function(){ glow.style.opacity = 0; });
    (function raf(){
      gx += (mx - gx) * 0.12; gy += (my - gy) * 0.12;
      glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px) translate(-50%,-50%)';
      requestAnimationFrame(raf);
    })();
  }

  // custom cursor dot + ring (site.css hides the native cursor on fine pointers,
  // so this is what replaces it)
  if(window.matchMedia && matchMedia('(pointer:fine)').matches){
    var dot = document.getElementById('cursorDot'), ring = document.getElementById('cursorRing');
    if(dot && ring){
      dot.style.display = 'block'; ring.style.display = 'block';
      var rx = 0, ry = 0, tx = 0, ty = 0;
      window.addEventListener('mousemove', function(e){
        dot.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
        tx = e.clientX; ty = e.clientY;
      });
      (function raf(){
        rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18;
        ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
        requestAnimationFrame(raf);
      })();
      document.addEventListener('mouseover', function(e){
        if(e.target.closest('a,button,.cta-btn,.card.glass,.rcard,.step,.wnav-btn,.faq-banner,.faq-item')) ring.classList.add('hover');
      });
      document.addEventListener('mouseout', function(e){
        if(e.target.closest('a,button,.cta-btn,.card.glass,.rcard,.step,.wnav-btn,.faq-banner,.faq-item')) ring.classList.remove('hover');
      });
    }
  }

  // fade/slide in glass cards as they scroll into view
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ entry.target.classList.add('in-view'); io.unobserve(entry.target); }
      });
    }, {threshold:0.15});
    document.querySelectorAll('.card.glass').forEach(function(el){ io.observe(el); });
  }

  // mobile nav: hamburger toggle -> slide-down dropdown
  document.querySelectorAll('.nav-toggle').forEach(function(btn){
    var nav = btn.closest('.nav');
    var links = nav ? nav.querySelector('.links') : null;
    if(!links) return;
    function setOpen(open){
      btn.classList.toggle('open', open);
      links.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function(e){ e.stopPropagation(); setOpen(!btn.classList.contains('open')); });
    links.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setOpen(false); }); });
    document.addEventListener('click', function(e){ if(!nav.contains(e.target)) setOpen(false); });
  });
})();
