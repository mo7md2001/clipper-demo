/* Clipper — page logic */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const KEY_SEL = 'clipper.selection';
  const KEY_BK = 'clipper.bookings';

  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  const src = (n) => (window.IMGS && window.IMGS[n]) || n;

  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>';

  function stars(n, cls) {
    let h = '<div class="stars">';
    for (let i = 1; i <= 5; i++) h += '<svg class="' + (i <= n ? '' : 'off') + '" viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>';
    return h + '</div>';
  }

  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function reveal() {
    const items = $$('.rv');
    if (!('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('in')); return; }
    const io = new IntersectionObserver((es) => {
      es.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('in'), Math.min(i * 60, 240));
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    items.forEach(i => io.observe(i));
  }

  function countUp() {
    $$('[data-count]').forEach(el => {
      const target = parseFloat(el.dataset.count);
      const dec = (el.dataset.dec | 0);
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / 900, 1);
        const v = target * (1 - Math.pow(1 - p, 3));
        el.textContent = v.toFixed(dec);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------------- index ---------------- */
  function initIndex() {
    const grid = $('#shops');
    const searchIn = $('#q');
    const areaSel = $('#area');
    const sortSel = $('#sort');
    const openToggle = $('#openOnly');
    const countChip = $('#count');
    let state = { q: '', area: 'الكل', sort: 'rating', openOnly: false };

    AREAS.forEach(a => {
      const o = document.createElement('option');
      o.value = a; o.textContent = a;
      areaSel.appendChild(o);
    });

    function match(s) {
      if (state.area !== 'الكل' && s.area !== state.area) return false;
      if (state.openOnly && !s.open) return false;
      if (state.q) {
        const hay = (s.name + ' ' + s.area + ' ' + s.address + ' ' + s.tags.join(' ')).toLowerCase();
        if (!hay.includes(state.q.toLowerCase())) return false;
      }
      return true;
    }

    function render() {
      let list = SHOPS.filter(match);
      if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
      if (state.sort === 'price') list.sort((a, b) => a.priceFrom - b.priceFrom);
      if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'ar'));

      countChip.textContent = list.length + ' فرع';

      if (!list.length) {
        grid.innerHTML = '<div class="empty"><b>مفيش فرع بالمواصفات دي</b><p>جرّب تشيل الفلتر أو تدوّر باسم تاني.</p></div>';
        return;
      }

      grid.innerHTML = list.map(s => {
        const slot = nextSlot(s);
        return `
        <article class="card rv">
          <a class="shot" href="shop.html?id=${s.id}" aria-label="${s.name}">
            <img src="${src(s.img)}" alt="داخل ${s.name} — ${s.area}" loading="lazy" width="800" height="600">
            <span class="badge ${s.open ? '' : 'closed'}"><i></i>${s.open ? 'مفتوح دلوقتي' : 'مقفول دلوقتي'}</span>
            <span class="rating">${STAR}${s.rating.toFixed(1)}</span>
          </a>
          <div class="body">
            <h3><a href="shop.html?id=${s.id}">${s.name}</a></h3>
            <div class="meta"><b>${s.area}</b><span>·</span><span>${s.reviewsCount} تقييم</span></div>
            <div class="meta" style="margin-top:6px">${s.tags.slice(0, 3).map(t => '<span class="count-chip" style="font-size:11.5px;padding:4px 9px">' + t + '</span>').join('')}</div>
          </div>
          <div class="foot">
            <div class="price">يبدأ من <b>${s.priceFrom}</b></div>
            ${slot ? `<div class="slot">أقرب ميعاد ${slot}</div>` : '<div class="slot off">يحجز من بكرة</div>'}
          </div>
          <a class="cta" href="shop.html?id=${s.id}">احجز ميعاد ←</a>
        </article>`;
      }).join('');

      reveal();
    }

    searchIn.addEventListener('input', e => { state.q = e.target.value.trim(); render(); });
    areaSel.addEventListener('change', e => { state.area = e.target.value; render(); });
    sortSel.addEventListener('change', e => { state.sort = e.target.value; render(); });
    openToggle.addEventListener('click', () => {
      state.openOnly = !state.openOnly;
      openToggle.classList.toggle('on', state.openOnly);
      openToggle.setAttribute('aria-pressed', state.openOnly);
      render();
    });

    $$('.pill[data-area]').forEach(p => {
      p.addEventListener('click', () => {
        $$('.pill[data-area]').forEach(x => x.classList.remove('on'));
        p.classList.add('on');
        state.area = p.dataset.area;
        areaSel.value = state.area;
        render();
      });
    });

    render();
  }

  /* ---------------- shop ---------------- */
  function initShop() {
    const id = parseInt(new URLSearchParams(location.search).get('id') || '1', 10);
    const shop = SHOPS.find(s => s.id === id) || SHOPS[0];
    document.title = shop.name + ' — Clipper';

    $('#s-name').textContent = shop.name;
    $('#s-area').textContent = shop.area;
    $('#s-addr').textContent = shop.address;
    $('#s-hours').textContent = shop.hours;
    $('#s-rating').textContent = shop.rating.toFixed(1) + ' (' + shop.reviewsCount + ' تقييم)';
    $('#s-about').textContent = shop.about;
    $('#s-img').src = src(shop.img);
    $('#s-img').alt = 'داخل ' + shop.name;
    $('#s-open').innerHTML = '<i></i>' + (shop.open ? 'مفتوح دلوقتي' : 'مقفول دلوقتي');
    $('#s-open').className = 'badge ' + (shop.open ? '' : 'closed');
    $('#s-open').style.position = 'static';
    $('#s-wa').href = 'https://wa.me/' + shop.phone + '?text=' + encodeURIComponent('عايز أحجز في ' + shop.name);
    $('#s-tel').href = 'tel:+' + shop.phone;

    const sel = { shop: shop.id, services: [], barber: null, day: 0, time: null };

    /* services */
    const svcWrap = $('#services');
    svcWrap.innerHTML = shop.services.map(s => `
      <div class="svc" data-id="${s.id}" role="checkbox" aria-checked="false" tabindex="0">
        <div class="box"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
        <div class="t"><b>${s.name}</b><span>${s.dur} دقيقة${s.note ? ' · ' + s.note : ''}</span></div>
        <div class="p">${s.price}<small> ج.م</small></div>
      </div>`).join('');

    function toggleSvc(el) {
      const sid = el.dataset.id;
      const i = sel.services.indexOf(sid);
      if (i > -1) sel.services.splice(i, 1); else sel.services.push(sid);
      el.classList.toggle('on', i === -1);
      el.setAttribute('aria-checked', i === -1);
      updateTotals();
    }
    $$('.svc', svcWrap).forEach(el => {
      el.addEventListener('click', () => toggleSvc(el));
      el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleSvc(el); } });
    });

    /* barbers */
    const bw = $('#barbers');
    bw.innerHTML = shop.barbers.map((b, i) => `
      <div class="barber${i === 0 ? ' on' : ''}" data-id="${b.id}" role="radio" aria-checked="${i === 0}" tabindex="0">
        <div class="avatar">${b.name.trim().split(' ')[0].slice(0, 2)}</div>
        <div class="t"><b>${b.name}</b><span>${b.role}</span></div>
        <div class="r">${STAR}${b.rating.toFixed(1)}</div>
      </div>`).join('');
    sel.barber = shop.barbers[0].id;
    $$('.barber', bw).forEach(el => {
      el.addEventListener('click', () => {
        $$('.barber', bw).forEach(x => { x.classList.remove('on'); x.setAttribute('aria-checked', 'false'); });
        el.classList.add('on'); el.setAttribute('aria-checked', 'true');
        sel.barber = el.dataset.id;
      });
    });

    /* reviews */
    $('#reviews').innerHTML = shop.reviews.map(r => `
      <div class="review">
        <div class="top">
          <div class="avatar" style="width:38px;height:38px;font-size:14px">${r.who.slice(0, 2)}</div>
          <div class="who"><b>${r.who}</b><span>${r.when}</span></div>
          ${stars(r.stars)}
        </div>
        <p>${r.text}</p>
      </div>`).join('');

    /* tabs */
    $$('.tabs button').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.tabs button').forEach(b => b.classList.remove('on'));
        btn.classList.add('on');
        $$('.tabpane').forEach(p => p.hidden = p.dataset.pane !== btn.dataset.tab);
      });
    });

    /* totals + proceed */
    function updateTotals() {
      const chosen = shop.services.filter(s => sel.services.includes(s.id));
      const total = chosen.reduce((a, s) => a + s.price, 0);
      const dur = chosen.reduce((a, s) => a + s.dur, 0);
      const lines = chosen.length
        ? chosen.map(s => `<div class="li"><span>${s.name}</span><b>${s.price} ج.م</b></div>`).join('')
        : '<div class="li"><span>لسه مختارتش خدمة</span></div>';
      $('#sum-lines').innerHTML = lines;
      $('#sum-total').textContent = total + ' ج.م';
      $('#sum-dur').textContent = dur ? dur + ' دقيقة' : '—';
      $('#sum-barber').textContent = (shop.barbers.find(b => b.id === sel.barber) || {}).name || '—';
      $('#to-book').disabled = !chosen.length;
      $('#sticky-total').textContent = total + ' ج.م';
      const sb = $('.stickybar .btn-go');
      if (sb) sb.disabled = !chosen.length;
      $('#sticky-svc').textContent = chosen.length ? chosen.length + ' خدمة مختارة' : 'اختار خدمة الأول';
    }
    $('#to-book').addEventListener('click', () => {
      if (!sel.services.length) return toast('اختار خدمة الأول');
      store.set(KEY_SEL, sel);
      location.href = 'booking.html';
    });
    $('.stickybar .btn-go').addEventListener('click', () => $('#to-book').click());

    updateTotals();
    reveal();
  }

  /* ---------------- booking ---------------- */
  function initBooking() {
    const sel = store.get(KEY_SEL, null);
    const shop = sel && SHOPS.find(s => s.id === sel.shop);
    if (!sel || !shop) { $('#no-sel').hidden = false; $('#booking-body').hidden = true; return; }

    const chosen = shop.services.filter(s => sel.services.includes(s.id));
    const total = chosen.reduce((a, s) => a + s.price, 0);
    const dur = chosen.reduce((a, s) => a + s.dur, 0);
    const barber = shop.barbers.find(b => b.id === sel.barber);

    $('#b-shop').textContent = shop.name + ' — ' + shop.area;
    $('#b-lines').innerHTML = chosen.map(s => `<div class="li"><span>${s.name} · ${s.dur} د</span><b>${s.price} ج.م</b></div>`).join('');
    $('#b-total').textContent = total + ' ج.م';
    $('#b-dur').textContent = dur + ' دقيقة';
    $('#b-barber').textContent = barber ? barber.name : 'أي حلاق';

    /* days */
    const DAYS_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    const days = [];
    const base = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      days.push(d);
    }
    $('#days').innerHTML = days.map((d, i) => `
      <button class="day${i === 0 ? ' on' : ''}" data-i="${i}">
        <b>${d.getDate()}</b>
        <span>${i === 0 ? 'النهاردة' : DAYS_AR[d.getDay()]}</span>
      </button>`).join('');

    let dayI = 0, timeMin = null;

    function renderTimes() {
      const list = slotsFor(shop.id, dayI);
      const now = new Date();
      const isToday = dayI === 0;
      const nowMin = now.getHours() * 60 + now.getMinutes();
      $('#times').innerHTML = list.map(s => {
        const past = isToday && s.min <= nowMin + 45;
        const off = s.taken || past || !shop.open;
        return `<button class="time" data-min="${s.min}" ${off ? 'disabled' : ''}>${s.label}</button>`;
      }).join('');
      timeMin = null;
      update();
    }

    $('#days').addEventListener('click', e => {
      const b = e.target.closest('.day'); if (!b) return;
      $$('.day').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      dayI = parseInt(b.dataset.i, 10);
      renderTimes();
    });

    $('#times').addEventListener('click', e => {
      const b = e.target.closest('.time'); if (!b || b.disabled) return;
      $$('.time').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      timeMin = parseInt(b.dataset.min, 10);
      update();
    });

    const nameIn = $('#name'), phoneIn = $('#phone');

    function validPhone(v) { return /^01[0-9]{9}$/.test(v.replace(/\s/g, '')); }

    function update() {
      const ok = timeMin !== null && nameIn.value.trim().length >= 3 && validPhone(phoneIn.value);
      $('#confirm').disabled = !ok;
      $('#sum-time').textContent = timeMin !== null
        ? fmtTime(timeMin) + ' — ' + (dayI === 0 ? 'النهاردة' : DAYS_AR[days[dayI].getDay()] + ' ' + days[dayI].getDate() + ' ' + MONTHS_AR[days[dayI].getMonth()])
        : 'لسه مختارتش';
      $('#sum-time').style.color = timeMin !== null ? '' : 'var(--red)';
    }

    nameIn.addEventListener('input', update);
    phoneIn.addEventListener('input', () => {
      const bad = phoneIn.value && !validPhone(phoneIn.value);
      phoneIn.classList.toggle('err', !!bad);
      $('#phone-err').classList.toggle('show', !!bad);
      update();
    });

    $('#confirm').addEventListener('click', () => {
      const ref = 'CLP-' + Math.floor(1000 + Math.random() * 9000);
      const d = days[dayI];
      const booking = {
        ref, shopId: shop.id, shop: shop.name, area: shop.area,
        services: chosen.map(s => s.name), total,
        barber: barber ? barber.name : 'أي حلاق',
        when: fmtTime(timeMin),
        date: d.getDate() + ' ' + MONTHS_AR[d.getMonth()],
        ts: new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(timeMin / 60), timeMin % 60).getTime(),
        name: nameIn.value.trim(), phone: phoneIn.value.trim()
      };
      const all = store.get(KEY_BK, []);
      all.push(booking);
      store.set(KEY_BK, all);
      localStorage.removeItem(KEY_SEL);

      $('#booking-body').hidden = true;
      $('#success').hidden = false;
      $('#ref').textContent = ref;
      $('#s-when').textContent = booking.when + ' — ' + booking.date;
      $('#s-shop').textContent = booking.shop;
      $('#s-barber').textContent = booking.barber;
      $('#s-total').textContent = booking.total + ' ج.م';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    renderTimes();
    reveal();
  }

  /* ---------------- bookings ---------------- */
  function initBookings() {
    const list = store.get(KEY_BK, []).sort((a, b) => a.ts - b.ts);
    const wrap = $('#list');
    if (!list.length) { $('#empty').hidden = false; return; }
    wrap.innerHTML = list.map(b => {
      const d = new Date(b.ts);
      const dayName = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][d.getDay()];
      return `
      <div class="bk">
        <div class="when"><b>${b.when.split(' ')[0]}</b><span>${b.when.split(' ')[1] || ''} ${dayName}</span></div>
        <div class="info">
          <b>${b.shop}</b>
          <div>${b.services.join(' + ')} · ${b.barber}</div>
          <div style="margin-top:4px">${b.date} · ${b.total} ج.م</div>
        </div>
        <div class="code">${b.ref}</div>
        <button class="x" data-ref="${b.ref}">إلغاء</button>
      </div>`;
    }).join('');

    wrap.addEventListener('click', e => {
      const b = e.target.closest('.x'); if (!b) return;
      const ref = b.dataset.ref;
      const rest = store.get(KEY_BK, []).filter(x => x.ref !== ref);
      store.set(KEY_BK, rest);
      toast('تم إلغاء الحجز ' + ref);
      setTimeout(() => location.reload(), 700);
    });
  }

  /* ---------------- boot ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (page === 'index') { initIndex(); countUp(); }
    if (page === 'shop') initShop();
    if (page === 'booking') initBooking();
    if (page === 'bookings') initBookings();
    document.querySelectorAll('img').forEach(im => {
      const k = im.getAttribute('src');
      if (window.IMGS && window.IMGS[k]) im.src = window.IMGS[k];
    });
    reveal();
    const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  });
})();
