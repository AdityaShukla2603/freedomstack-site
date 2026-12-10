// Shared constellation/particle background (the dot-and-line animation),
// originally only on index.html. Added to every other page so it's consistent
// site-wide. Reads/writes the #fx-canvas element; site.css already positions it.
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var canvas = document.getElementById('fx-canvas');
  if(!canvas) return;
  var ctx = canvas.getContext('2d');
  var W, H, DPR = Math.min(devicePixelRatio || 1, 2);
  var particles = [], mouse = {x:-9999, y:-9999, active:false};
  var palette = ['rgba(242,181,68,', 'rgba(255,233,168,', 'rgba(168,115,28,'];

  var docH = innerHeight;
  function resize(){
    W = innerWidth; H = innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    docH = Math.max(document.documentElement.scrollHeight, H);
    var perBand = Math.max(30, Math.floor((W * Math.min(docH, 900)) / 14000));
    var count = Math.min(260, Math.round(perBand * Math.max(1, docH / 900)));
    particles = [];
    for(var i = 0; i < count; i++){
      particles.push({
        x: Math.random() * W, y: Math.random() * docH,
        vx: (Math.random() - .5) * 0.25, vy: (Math.random() - .5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
        c: palette[i % palette.length]
      });
    }
  }
  window.addEventListener('resize', resize);
  window.addEventListener('load', resize);
  window.addEventListener('mousemove', function(e){
    mouse.x = e.clientX; mouse.y = e.clientY + window.scrollY; mouse.active = true;
  });
  window.addEventListener('mouseleave', function(){ mouse.active = false; });

  function step(){
    ctx.clearRect(0, 0, W, H);
    var scrollY = window.scrollY;
    for(var i = 0; i < particles.length; i++){
      var p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0 || p.x > W) p.vx *= -1;
      if(p.y < 0 || p.y > docH) p.vy *= -1;

      if(mouse.active){
        var dx = p.x - mouse.x, dy = p.y - mouse.y, dist = Math.sqrt(dx*dx + dy*dy), rad = 140;
        if(dist < rad && dist > 0.01){
          var force = (rad - dist) / rad * 0.6;
          p.x += (dx/dist) * force; p.y += (dy/dist) * force;
        }
      }

      var sy = p.y - scrollY;
      if(sy < -50 || sy > H + 50) continue;

      ctx.beginPath();
      ctx.arc(p.x, sy, p.r, 0, Math.PI*2);
      ctx.fillStyle = p.c + '0.9)';
      ctx.fill();

      for(var j = i+1; j < particles.length; j++){
        var q = particles[j];
        var qy = q.y - scrollY;
        if(qy < -50 || qy > H + 50) continue;
        var ddx = p.x - q.x, ddy = sy - qy, d = Math.sqrt(ddx*ddx + ddy*ddy);
        if(d < 110){
          ctx.beginPath();
          ctx.moveTo(p.x, sy); ctx.lineTo(q.x, qy);
          ctx.strokeStyle = p.c + (0.14 * (1 - d/110)) + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      if(mouse.active){
        var mdx = p.x - mouse.x, mdy = sy - (mouse.y - scrollY), mdist = Math.sqrt(mdx*mdx + mdy*mdy);
        if(mdist < 170){
          ctx.beginPath();
          ctx.moveTo(p.x, sy); ctx.lineTo(mouse.x, mouse.y - scrollY);
          ctx.strokeStyle = p.c + (0.28 * (1 - mdist/170)) + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(step);
  }
  resize();
  step();
})();
