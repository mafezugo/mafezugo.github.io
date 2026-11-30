// Three-line menu button: opens and closes the section list on phones and tablets.
(function(){
  document.documentElement.classList.add('js');
  var bar = document.querySelector('.bar'), btn = bar && bar.querySelector('.menu-btn');
  if(!btn) return;
  function set(open){ bar.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  btn.addEventListener('click', function(){ set(!bar.classList.contains('open')); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && bar.classList.contains('open')){ set(false); btn.focus(); } });
  document.addEventListener('click', function(e){ if(!bar.contains(e.target)) set(false); });
  window.matchMedia('(min-width:901px)').addEventListener('change', function(m){ if(m.matches) set(false); });
})();

// Lightbox for project galleries: click a photo, then use arrows, swipe or Esc.
(function(){
  var g = document.querySelector('.gallery'); if(!g) return;
  var btns = Array.prototype.slice.call(g.querySelectorAll('button'));
  var d = document.createElement('dialog'); d.className = 'lb'; d.setAttribute('aria-label','Photo viewer');
  d.innerHTML = '<div class="stage"><img alt=""></div><button class="x" aria-label="Close">×</button>' +
    '<button class="prev" aria-label="Previous photo">‹</button><button class="next" aria-label="Next photo">›</button><div class="n"></div>';
  document.body.appendChild(d);
  var img = d.querySelector('img'), n = d.querySelector('.n'), i = 0, x0 = null;
  function show(k){ i = (k + btns.length) % btns.length; var s = btns[i].querySelector('img');
    img.src = s.getAttribute('data-full') || s.src; img.alt = s.alt; n.textContent = (i+1) + ' / ' + btns.length; }
  btns.forEach(function(b, k){ b.addEventListener('click', function(){ show(k); if(!d.open) d.showModal(); }); });
  d.querySelector('.x').onclick = function(){ d.close(); };
  d.querySelector('.prev').onclick = function(){ show(i-1); };
  d.querySelector('.next').onclick = function(){ show(i+1); };
  d.addEventListener('click', function(e){ if(e.target === d || e.target.classList.contains('stage')) d.close(); });
  d.addEventListener('keydown', function(e){ if(e.key==='ArrowRight') show(i+1); if(e.key==='ArrowLeft') show(i-1); });
  d.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
  d.addEventListener('touchend', function(e){ if(x0===null) return; var dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx) > 50) show(dx < 0 ? i+1 : i-1); x0 = null; });
})();
