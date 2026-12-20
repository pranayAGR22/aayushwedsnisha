(() => {
  const WHATSAPP_NUMBER = '9779803062257';
  const VENUE_NAME = 'Fortune Wellness Resort';
  const VENUE_MAPS_URL = 'https://maps.app.goo.gl/gYSegvTEzqcVxVV7A?g_st=ac';

  const EVENTS = [
    {
      name: 'Mayra & Bhaat',
      dateLabel: '8TH FEB 2027, MONDAY',
      desc: 'An afternoon of maternal blessings, heartfelt traditions, and joyous family warmth.',
      metaHtml:
        '<p><strong>Ceremony</strong> — 12:00 pm onwards</p><p><strong>Lunch</strong> — 1:30 pm onwards</p><p class="event-venue">at Heritage Courtyard, Fortune Wellness Resort</p>',
      dressName: 'Crimson & Gold',
      swatches: ['#A63A3A', '#D9A441', '#F3E1BD'],
      img: 'assets/event-mayra.jpg',
      gcalStart: '20270208T120000',
      gcalEnd: '20270208T153000',
    },
    {
      name: 'Sangeet',
      dateLabel: '8TH FEB 2027, MONDAY',
      desc: 'A night of song, dance, laughter, and unforgettable memories under the stars.',
      metaHtml:
        '<p><strong>Performances</strong> — 7:00 pm onwards</p><p><strong>Dinner</strong> — 8:30 pm onwards</p><p class="event-venue">at Grand Lawn, Fortune Wellness Resort</p>',
      dressName: 'Royal Jewel Tones',
      swatches: ['#2E3A67', '#6B3A5B', '#C9A96E'],
      img: 'assets/event-sangeet.jpg',
      gcalStart: '20270208T190000',
      gcalEnd: '20270208T233000',
    },
    {
      name: 'Haldi Carnival',
      dateLabel: '9TH FEB 2027, TUESDAY',
      desc: 'A bright and joyful haldi morning filled with turmeric, marigolds, and smiles.',
      metaHtml:
        '<p><strong>Haldi Carnival</strong> — 11:00 am onwards</p><p><strong>Brunch</strong> — 12:30 pm onwards</p><p class="event-venue">at Poolside Garden, Fortune Wellness Resort</p>',
      dressName: 'Yellow & Ivory',
      swatches: ['#F2C14E', '#E89923', '#FAF6EB'],
      img: 'assets/event-haldi.jpg',
      gcalStart: '20270209T110000',
      gcalEnd: '20270209T143000',
    },
    {
      name: 'Nikasi & Baraat',
      dateLabel: '9TH FEB 2027, TUESDAY',
      desc: 'The royal wedding procession, varmala, and sacred pheras celebrating forever.',
      metaHtml:
        '<p><strong>Nikasi</strong> — 5:30 pm &nbsp;·&nbsp; <strong>Baraat</strong> — 7:00 pm</p><p><strong>Dinner</strong> — 8:30 pm onwards</p><p class="event-venue">at Royal Pavilion, Fortune Wellness Resort</p>',
      dressName: 'Royal Pastels',
      swatches: ['#E8B4B8', '#C8D8C5', '#D8B878'],
      img: 'assets/event-baraat.jpg',
      gcalStart: '20270209T173000',
      gcalEnd: '20270209T235900',
    },
  ];

  /* ==================== 1. FALLING FLOWER PETALS (PHOOLON KI BAARISH) ==================== */
  const canvas = document.getElementById('petals-canvas');
  const ctx = canvas.getContext('2d');
  let petals = [];
  let animId = null;

  const PETAL_COLORS = [
    '#F4A5AE', // lotus pink
    '#E87A88', // rose
    '#F5C451', // marigold
    '#F0A13A', // deep marigold
    '#F9DDE0', // blush ivory
    '#D9B878', // antique gold
  ];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function spawnPetals(count = 55) {
    for (let i = 0; i < count; i++) {
      petals.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.65,
        size: 7 + Math.random() * 9,
        speedY: 1.2 + Math.random() * 2.1,
        speedX: -0.6 + Math.random() * 1.2,
        swayAmp: 0.4 + Math.random() * 1.1,
        swayFreq: 0.015 + Math.random() * 0.025,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: -0.04 + Math.random() * 0.08,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        opacity: 0.78 + Math.random() * 0.22,
      });
    }
    if (!animId) animatePetals();
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.5, p.size * 0.85, p.size * 0.6, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.6, -p.size * 0.85, -p.size * 0.5, 0, -p.size);
    ctx.fill();
    ctx.restore();
  }

  function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.phase += p.swayFreq;
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.phase) * p.swayAmp;
      p.rot += p.rotSpeed;

      if (p.y > canvas.height + 30) {
        petals.splice(i, 1);
      } else {
        drawPetal(p);
      }
    }

    if (petals.length > 0) {
      animId = requestAnimationFrame(animatePetals);
    } else {
      animId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  document.getElementById('floating-petals-btn').addEventListener('click', () => {
    spawnPetals(48);
  });

  /* ==================== 2. HERO SCROLL CUE & ROYAL SCROLL UNROLL ==================== */
  document.getElementById('scroll-cue-btn').addEventListener('click', () => {
    document.getElementById('invitation-scroll').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  const royalScroll = document.getElementById('royal-scroll');
  const scrollTapArea = document.getElementById('scroll-tap-area');
  const scrollRevealBody = document.getElementById('scroll-reveal-body');

  function openRoyalScroll() {
    const isOpen = royalScroll.getAttribute('data-open') === 'true';
    if (!isOpen) {
      royalScroll.setAttribute('data-open', 'true');
      scrollTapArea.setAttribute('aria-expanded', 'true');
      scrollRevealBody.setAttribute('aria-hidden', 'false');
      spawnPetals(65);
    } else {
      spawnPetals(30);
    }
  }

  scrollTapArea.addEventListener('click', openRoyalScroll);
  scrollTapArea.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openRoyalScroll();
    }
  });

  /* ==================== 3. SAVE TO CALENDAR (GOOGLE + .ICS) ==================== */
  function buildGoogleCalUrl({ title, start, end, details, location }) {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: `${start}/${end}`,
      details,
      location,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  const calToggleBtn = document.getElementById('calendar-toggle-btn');
  const calMenu = document.getElementById('calendar-menu');
  const googleCalLink = document.getElementById('google-cal-link');
  const icsDownloadBtn = document.getElementById('ics-download-btn');

  googleCalLink.href = buildGoogleCalUrl({
    title: "Aayush & Nisha's Wedding",
    start: '20270208T120000',
    end: '20270209T235900',
    details:
      'Join us to celebrate the wedding of Aayush Agrawal & Nisha Agrawal! Events: Mayra & Bhaat, Sangeet (8 Feb) and Haldi Carnival, Nikasi & Baraat (9 Feb). Directions: ' +
      VENUE_MAPS_URL,
    location: VENUE_NAME,
  });

  calToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = calMenu.hidden;
    calMenu.hidden = !isHidden;
    calToggleBtn.setAttribute('aria-expanded', String(isHidden));
  });

  document.addEventListener('click', (e) => {
    if (!calMenu.hidden && !calMenu.contains(e.target) && e.target !== calToggleBtn) {
      calMenu.hidden = true;
      calToggleBtn.setAttribute('aria-expanded', 'false');
    }
  });

  icsDownloadBtn.addEventListener('click', () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Aayush & Nisha Wedding//EN',
      'BEGIN:VEVENT',
      'UID:aayush-nisha-wedding-2027@invite',
      'DTSTAMP:20261216T120000Z',
      'DTSTART:20270208T120000',
      'DTEND:20270209T235900',
      "SUMMARY:Aayush & Nisha's Wedding",
      `LOCATION:${VENUE_NAME}`,
      `DESCRIPTION:Celebrate the wedding of Aayush Agrawal & Nisha Agrawal! Mayra & Bhaat, Sangeet (8 Feb) and Haldi Carnival, Nikasi & Baraat (9 Feb). Directions: ${VENUE_MAPS_URL}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      "DESCRIPTION:Reminder: Aayush & Nisha's Wedding tomorrow!",
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Aayush-Nisha-Wedding-2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    calMenu.hidden = true;
    calToggleBtn.setAttribute('aria-expanded', 'false');
    openModal('calendar-sheet-modal');
  });

  /* ==================== 4. CAROUSELS (CELEBRATIONS + PRE-WEDDING) ==================== */
  function setupCarousel({ trackId, prevId, nextId, dotsId, slideSelector }) {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const dotsWrap = document.getElementById(dotsId);
    const slides = Array.from(track.querySelectorAll(slideSelector));

    let activeIndex = 0;

    dotsWrap.innerHTML = '';
    const dots = slides.map((_, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dot' + (idx === 0 ? ' active' : '');
      btn.setAttribute('aria-label', `Go to slide ${idx + 1}`);
      btn.addEventListener('click', () => scrollToSlide(idx));
      dotsWrap.appendChild(btn);
      return btn;
    });

    function updateDots(idx) {
      activeIndex = idx;
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }

    function scrollToSlide(idx) {
      const clamped = Math.max(0, Math.min(slides.length - 1, idx));
      const slide = slides[clamped];
      if (!slide) return;
      const offset = slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
      track.scrollTo({ left: offset, behavior: 'smooth' });
      updateDots(clamped);
    }

    prevBtn.addEventListener('click', () => scrollToSlide(activeIndex - 1));
    nextBtn.addEventListener('click', () => scrollToSlide(activeIndex + 1));

    let scrollTimer;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let closestIdx = 0;
        let minDiff = Infinity;
        slides.forEach((s, i) => {
          const sCenter = s.offsetLeft + s.clientWidth / 2;
          const diff = Math.abs(sCenter - center);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = i;
          }
        });
        updateDots(closestIdx);
      }, 60);
    });
  }

  setupCarousel({
    trackId: 'events-track',
    prevId: 'events-prev',
    nextId: 'events-next',
    dotsId: 'events-dots',
    slideSelector: '.event-slide',
  });

  setupCarousel({
    trackId: 'gallery-track',
    prevId: 'gallery-prev',
    nextId: 'gallery-next',
    dotsId: 'gallery-dots',
    slideSelector: '.photo-slide',
  });

  /* ==================== 5. EVENT DETAIL MODAL ==================== */
  document.querySelectorAll('.event-slide').forEach((slide) => {
    const openEvent = () => {
      const idx = Number(slide.dataset.eventIndex);
      const ev = EVENTS[idx];
      if (!ev) return;

      document.getElementById('event-modal-img').src = ev.img;
      document.getElementById('event-modal-img').alt = ev.name;
      document.getElementById('event-modal-date').textContent = ev.dateLabel;
      document.getElementById('event-modal-title').textContent = ev.name;
      document.getElementById('event-modal-desc').textContent = ev.desc;
      document.getElementById('event-modal-meta').innerHTML = ev.metaHtml;

      const swatchesHtml = ev.swatches
        .map((c) => `<i style="background:${c}"></i>`)
        .join('');
      document.getElementById('event-modal-dress').innerHTML = `
        <span class="dress-label">COLOUR THEME</span>
        <div class="dress-row">
          <span class="swatches" aria-hidden="true">${swatchesHtml}</span>
          <span class="dress-name">${ev.dressName}</span>
        </div>
      `;

      document.getElementById('event-modal-gcal').href = buildGoogleCalUrl({
        title: `${ev.name} — Aayush & Nisha's Wedding`,
        start: ev.gcalStart,
        end: ev.gcalEnd,
        details: `${ev.desc} Dress code: ${ev.dressName}. Directions: ${VENUE_MAPS_URL}`,
        location: VENUE_NAME,
      });

      openModal('event-detail-modal');
    };

    slide.addEventListener('click', openEvent);
    slide.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEvent();
      }
    });
  });

  /* ==================== 6. LIGHTBOX VIEWER ==================== */
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let lightboxItems = [];
  let lightboxIndex = 0;

  function openLightbox(items, index) {
    lightboxItems = items;
    lightboxIndex = index;
    renderLightbox();
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function renderLightbox() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || '';
    lightboxCaption.textContent = item.caption || '';
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  }

  const preWeddingSlides = Array.from(document.querySelectorAll('.photo-slide'));
  const preWeddingItems = preWeddingSlides.map((fig) => ({
    src: fig.querySelector('img').getAttribute('src'),
    alt: fig.querySelector('img').alt,
    caption: fig.querySelector('figcaption')?.textContent || '',
  }));

  preWeddingSlides.forEach((fig, idx) => {
    const handler = () => openLightbox(preWeddingItems, idx);
    fig.addEventListener('click', handler);
    fig.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  });

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  });
  document.getElementById('lightbox-next').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    renderLightbox();
  });
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  /* ==================== 7. WISHES GUESTBOOK (SHARED VIA SUPABASE) + WHATSAPP ==================== */
  const SUPABASE_URL = 'https://xtuunifqwfordzimuepv.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_0TzwwWjeoMlUsH1U1UWd4Q_eQoGGIqW';
  const WISHES_ENDPOINT = `${SUPABASE_URL}/rest/v1/wishes`;

  const wishesWall = document.getElementById('wishes-wall');
  const wishesForm = document.getElementById('wishes-form');
  const wishNameInput = document.getElementById('wish-name');
  const wishMessageInput = document.getElementById('wish-message');
  const wishSubmitBtn = document.getElementById('wish-submit-btn');
  const wishWhatsappBtn = document.getElementById('wish-whatsapp-btn');
  const wishStatus = document.getElementById('wish-status');

  let wishesList = [];

  function renderWishes(list) {
    wishesWall.innerHTML = '';
    if (!list.length) {
      const empty = document.createElement('p');
      empty.className = 'italic-hint';
      empty.textContent = 'Be the first to bless Aayush & Nisha!';
      wishesWall.appendChild(empty);
      return;
    }
    list.forEach((w) => {
      const card = document.createElement('div');
      card.className = 'wish-item';
      const author = document.createElement('p');
      author.className = 'wish-author';
      author.textContent = w.guest_name || w.name;
      const text = document.createElement('p');
      text.className = 'wish-text';
      text.textContent = w.message;
      card.append(author, text);
      wishesWall.appendChild(card);
    });
  }

  async function fetchWishes() {
    wishesWall.innerHTML = '<p class="italic-hint">Loading wishes...</p>';
    try {
      const res = await fetch(
        `${WISHES_ENDPOINT}?select=id,guest_name,message,created_at&order=created_at.desc&limit=100`,
        {
          headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY,
          },
        }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      wishesList = await res.json();
      renderWishes(wishesList);
    } catch (err) {
      console.error('Failed to load wishes:', err);
      wishesWall.innerHTML =
        '<p class="italic-hint">Could not load wishes right now. Please refresh in a moment.</p>';
    }
  }

  fetchWishes();

  wishesForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const guest_name = wishNameInput.value.trim();
    const message = wishMessageInput.value.trim();

    if (!guest_name || !message) {
      wishStatus.className = 'form-status error';
      wishStatus.textContent = 'Please enter both your name and a wish.';
      return;
    }

    wishSubmitBtn.disabled = true;
    wishSubmitBtn.textContent = 'Sending...';
    wishStatus.className = 'form-status';
    wishStatus.textContent = '';

    try {
      const res = await fetch(WISHES_ENDPOINT, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify({ guest_name, message }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const inserted = await res.json();
      const newWish = Array.isArray(inserted) && inserted[0] ? inserted[0] : { guest_name, message };

      wishesList = [newWish, ...wishesList];
      renderWishes(wishesList);
      wishNameInput.value = '';
      wishMessageInput.value = '';
      wishStatus.textContent = '✓ Your wishes were sent to Aayush & Nisha';
      spawnPetals(28);
    } catch (err) {
      console.error('Failed to post wish:', err);
      wishStatus.className = 'form-status error';
      wishStatus.textContent = 'Could not send wish right now. Please check your connection and try again.';
    } finally {
      wishSubmitBtn.disabled = false;
      wishSubmitBtn.textContent = 'Send wishes';
    }
  });

  wishWhatsappBtn.addEventListener('click', () => {
    const name = wishNameInput.value.trim();
    const message = wishMessageInput.value.trim();
    const text = message
      ? `Namaste! Wishes for Aayush & Nisha from ${name || 'a loved one'}: ${message}`
      : 'Namaste! Wishing Aayush & Nisha a very happy wedding! Can’t wait to celebrate on 8th & 9th Feb 2027.';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  /* ==================== 8. COLLABORATIVE PHOTO ALBUM (SHARED VIA SUPABASE) ==================== */
  const ALBUM_ENDPOINT = `${SUPABASE_URL}/rest/v1/album_photos`;
  const STORAGE_BUCKET = 'wedding-photos';
  const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

  const albumInput = document.getElementById('album-file-input');
  const uploadDropzone = document.getElementById('upload-dropzone');
  const albumCarouselWrap = document.getElementById('album-carousel-wrap');
  const albumTrack = document.getElementById('album-track');
  const albumPrevBtn = document.getElementById('album-prev');
  const albumNextBtn = document.getElementById('album-next');
  const albumDotsWrap = document.getElementById('album-dots');
  const albumStatus = document.getElementById('album-status');

  let albumPhotos = [];
  let albumActiveIdx = 0;

  function scrollToAlbumSlide(idx) {
    const slides = Array.from(albumTrack.querySelectorAll('.album-slide'));
    if (!slides.length) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    const slide = slides[clamped];
    const offset = slide.offsetLeft - (albumTrack.clientWidth - slide.clientWidth) / 2;
    albumTrack.scrollTo({ left: offset, behavior: 'smooth' });
    updateAlbumDots(clamped);
  }

  function updateAlbumDots(idx) {
    albumActiveIdx = idx;
    Array.from(albumDotsWrap.querySelectorAll('.dot')).forEach((d, i) => {
      d.classList.toggle('active', i === idx);
    });
  }

  albumPrevBtn.addEventListener('click', () => scrollToAlbumSlide(albumActiveIdx - 1));
  albumNextBtn.addEventListener('click', () => scrollToAlbumSlide(albumActiveIdx + 1));

  let albumScrollTimer;
  albumTrack.addEventListener('scroll', () => {
    clearTimeout(albumScrollTimer);
    albumScrollTimer = setTimeout(() => {
      const slides = Array.from(albumTrack.querySelectorAll('.album-slide'));
      if (!slides.length) return;
      const center = albumTrack.scrollLeft + albumTrack.clientWidth / 2;
      let closestIdx = 0;
      let minDiff = Infinity;
      slides.forEach((s, i) => {
        const sCenter = s.offsetLeft + s.clientWidth / 2;
        const diff = Math.abs(sCenter - center);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = i;
        }
      });
      updateAlbumDots(closestIdx);
    }, 60);
  });

  function renderAlbum() {
    albumTrack.innerHTML = '';
    albumDotsWrap.innerHTML = '';

    if (!albumPhotos.length) {
      albumCarouselWrap.hidden = true;
      return;
    }

    albumCarouselWrap.hidden = false;
    albumPrevBtn.style.display = albumPhotos.length > 1 ? '' : 'none';
    albumNextBtn.style.display = albumPhotos.length > 1 ? '' : 'none';

    albumPhotos.forEach((photo, idx) => {
      const slide = document.createElement('figure');
      slide.className = 'album-slide';
      slide.setAttribute('tabindex', '0');
      slide.setAttribute('role', 'button');
      slide.setAttribute('aria-label', `Open wedding album photo ${idx + 1} in full screen`);

      const img = document.createElement('img');
      img.src = photo.public_url;
      img.alt = photo.file_name || 'Wedding album photo';
      img.loading = 'lazy';
      img.addEventListener('error', () => {
        albumPhotos = albumPhotos.filter((p) => p.public_url !== photo.public_url);
        renderAlbum();
      });

      const badge = document.createElement('span');
      badge.className = 'album-check';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = '✓';
      slide.append(img, badge);

      const openSlide = () => {
        openLightbox(
          albumPhotos.map((p) => ({
            src: p.public_url,
            alt: p.file_name || 'Wedding photo',
            caption: 'Shared to Aayush & Nisha’s Wedding Album',
          })),
          idx
        );
      };

      slide.addEventListener('click', openSlide);
      slide.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openSlide();
        }
      });

      albumTrack.appendChild(slide);

      if (albumPhotos.length > 1 && idx < 12) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot' + (idx === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Go to album photo ${idx + 1}`);
        dot.addEventListener('click', () => scrollToAlbumSlide(idx));
        albumDotsWrap.appendChild(dot);
      }
    });

    albumActiveIdx = 0;
    albumTrack.scrollTo({ left: 0 });
  }

  async function fetchAlbumPhotos() {
    try {
      const res = await fetch(
        `${ALBUM_ENDPOINT}?select=id,file_name,public_url,created_at&order=created_at.desc&limit=100`,
        {
          headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY,
          },
        }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      albumPhotos = await res.json();
      renderAlbum();
    } catch (err) {
      console.error('Failed to load wedding album:', err);
    }
  }

  fetchAlbumPhotos();

  function makeUniqueFileName(originalName, mimeType) {
    const extMatch = (originalName || '').match(/\.([a-zA-Z0-9]{2,5})$/);
    let ext = extMatch ? extMatch[1].toLowerCase() : '';
    if (!['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext)) {
      ext = mimeType === 'image/png' ? 'png' : mimeType === 'image/webp' ? 'webp' : 'jpg';
    }
    const uid =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    return `${uid}.${ext}`;
  }

  async function handleFiles(files) {
    const valid = Array.from(files).filter((f) => f.type && f.type.startsWith('image/'));
    if (!valid.length) return;

    const oversized = valid.filter((f) => f.size > MAX_FILE_BYTES);
    const uploadable = valid.filter((f) => f.size <= MAX_FILE_BYTES);

    if (!uploadable.length) {
      albumStatus.className = 'form-status error';
      albumStatus.textContent = 'Please select images smaller than 10 MB each.';
      return;
    }

    albumStatus.className = 'form-status';
    albumStatus.textContent = `Uploading ${uploadable.length} ${uploadable.length === 1 ? 'photo' : 'photos'}...`;

    let added = 0;
    const newlyAdded = [];

    for (const file of uploadable) {
      try {
        const uniqueName = makeUniqueFileName(file.name, file.type);
        const storagePath = `uploads/${uniqueName}`;
        const uploadUrl = `${SUPABASE_URL}/storage/v1/object/${STORAGE_BUCKET}/${storagePath}`;

        const uploadRes = await fetch(uploadUrl, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY,
            'Content-Type': file.type || 'image/jpeg',
          },
          body: file,
        });
        if (!uploadRes.ok) throw new Error(`Storage HTTP ${uploadRes.status}`);

        const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${STORAGE_BUCKET}/${storagePath}`;
        const safeName = (file.name || uniqueName).slice(0, 200);

        const metaRes = await fetch(ALBUM_ENDPOINT, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY,
            'Content-Type': 'application/json',
            Prefer: 'return=representation',
          },
          body: JSON.stringify({
            file_name: safeName,
            storage_path: storagePath,
            public_url: publicUrl,
          }),
        });
        if (!metaRes.ok) throw new Error(`DB HTTP ${metaRes.status}`);

        const inserted = await metaRes.json();
        const row =
          Array.isArray(inserted) && inserted[0]
            ? inserted[0]
            : { file_name: safeName, public_url: publicUrl };

        newlyAdded.unshift(row);
        added += 1;
      } catch (err) {
        console.error('Photo upload failed:', err);
      }
    }

    if (added > 0) {
      albumPhotos = [...newlyAdded, ...albumPhotos];
      renderAlbum();
      albumStatus.className = 'form-status';
      albumStatus.textContent = `✓ ${added} ${added === 1 ? 'photo' : 'photos'} added to the wedding album` +
        (oversized.length ? ` (${oversized.length} skipped over 10 MB)` : '');
      spawnPetals(24);
    } else {
      albumStatus.className = 'form-status error';
      albumStatus.textContent = 'Could not upload photo right now. Please try again.';
    }
  }

  albumInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
    albumInput.value = '';
  });

  ['dragenter', 'dragover'].forEach((evt) => {
    uploadDropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      uploadDropzone.classList.add('dragover');
    });
  });
  ['dragleave', 'drop'].forEach((evt) => {
    uploadDropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      uploadDropzone.classList.remove('dragover');
    });
  });
  uploadDropzone.addEventListener('drop', (e) => {
    if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files);
  });

  /* ==================== 9. MODAL HELPERS ==================== */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeModal('calendar-sheet-modal');
      closeModal('event-detail-modal');
    }
  });
})();
