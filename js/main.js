/* ═══════════════════════════════════════════════════════════════
   MAIN.JS — Undangan Pernikahan Template
   ═══════════════════════════════════════════════════════════════
   File ini berisi seluruh logika aplikasi.
   Semua data dinamis diambil dari objek `weddingData` di config.js.
   ═══════════════════════════════════════════════════════════════ */

// Tunggu DOM selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  // ──────────────────────────────────────────────────────────
  // 1. RENDER DATA DARI CONFIG
  // ──────────────────────────────────────────────────────────
  renderAll();

  // ──────────────────────────────────────────────────────────
  // 2. COVER LOGIC & MUSIC
  // ──────────────────────────────────────────────────────────
  initCover();

  // ──────────────────────────────────────────────────────────
  // 3. COUNTDOWN TIMER
  // ──────────────────────────────────────────────────────────
  initCountdown();

  // ──────────────────────────────────────────────────────────
  // 4. GALLERY CAROUSEL
  // ──────────────────────────────────────────────────────────
  initGallery();

  // ──────────────────────────────────────────────────────────
  // 5. GUEST BOOK / WISHES
  // ──────────────────────────────────────────────────────────
  initGuestBook();
});

/* ═══════════════════════════════════════════════════════════════
   RENDER — Mengisi semua teks & gambar dari konfigurasi
   ═══════════════════════════════════════════════════════════════ */
function renderAll() {
  const d = weddingData;

  // ── Meta ──
  document.title = d.meta.title;

  // ── Cover ──
  const coverEl = document.getElementById("cover");
  if (coverEl) coverEl.style.backgroundImage = `url('${d.cover.backgroundImage}')`;

  setText("coverGroomNick", d.cover.groomNickname);
  setText("coverBrideNick", d.cover.brideNickname);
  setText("coverLabel", d.cover.label);
  setText("btnOpenText", d.cover.buttonText);

  // Nama tamu dari URL parameter ?to=
  const params = new URLSearchParams(window.location.search);
  const namaTamu = params.get("to");
  setText("guestName", namaTamu ? decodeURIComponent(namaTamu) : "Tamu Spesial");

  // ── Opening ──
  setImage("heroImage", d.opening.heroImage, "Hero Banner");
  setText("greeting", d.opening.greeting);
  setText("quoteText", d.opening.quoteText);
  setText("quoteSource", d.opening.quoteSource);
  setText("introText", d.opening.introText);

  // ── Couple ──
  // Groom
  setImage("groomPhoto", d.couple.groom.photo, d.couple.groom.fullName);
  setText("groomName", d.couple.groom.fullName);
  setText("groomOrder", d.couple.groom.childOrder);
  setText("groomFather", d.couple.groom.fatherName);
  setText("groomMother", d.couple.groom.motherName);
  setLink("groomIg", d.couple.groom.instagram);

  // Bride
  setImage("bridePhoto", d.couple.bride.photo, d.couple.bride.fullName);
  setText("brideName", d.couple.bride.fullName);
  setText("brideOrder", d.couple.bride.childOrder);
  setText("brideFather", d.couple.bride.fatherName);
  setText("brideMother", d.couple.bride.motherName);
  setLink("brideIg", d.couple.bride.instagram);

  setText("coupleSeparator", d.couple.separator);

  // ── Events ──
  // Akad
  setText("akadTitle", d.events.akad.title);
  setText("akadDate", d.events.akad.date);
  setText("akadTime", d.events.akad.time);
  setText("akadVenue", d.events.akad.venue);
  setText("akadAddress", d.events.akad.address);
  setLink("akadMapBtn", d.events.akad.mapUrl);

  // Resepsi
  setText("resepsiTitle", d.events.resepsi.title);
  setText("resepsiDate", d.events.resepsi.date);
  setText("resepsiTime", d.events.resepsi.time);
  setText("resepsiVenue", d.events.resepsi.venue);
  setText("resepsiAddress", d.events.resepsi.address);
  setLink("resepsiMapBtn", d.events.resepsi.mapUrl);

  // ── Love Story ──
  renderLoveStory(d.loveStory);

  // ── Gallery ──
  setText("galleryTitle", d.gallery.title);
  setText("gallerySubtitle", d.gallery.subtitle);
  renderGallery(d.gallery.images);

  // ── Guest Book ──
  setText("guestBookTitle", d.guestBook.title);
  setText("guestBookSubtitle", d.guestBook.subtitle);

  // ── Footer ──
  setText("thankYouText", d.footer.thankYouText);
  setText("closingText", d.footer.closingText);
  setText("footerSalam", d.footer.salam);
  setText("footerCoupleName", `${d.cover.groomNickname} & ${d.cover.brideNickname}`);

  // ── BGM ──
  const bgMusic = document.getElementById("bgMusic");
  if (bgMusic) bgMusic.src = d.music.src;
}

/* ── Helper: set teks ── */
function setText(id, text) {
  const el = document.getElementById(id);
  if (el && text !== undefined) el.textContent = text;
}

/* ── Helper: set gambar ── */
function setImage(id, src, alt) {
  const el = document.getElementById(id);
  if (el) {
    el.src = src;
    if (alt) el.alt = alt;
  }
}

/* ── Helper: set link ── */
function setLink(id, url) {
  const el = document.getElementById(id);
  if (el && url) el.href = url;
}

/* ═══════════════════════════════════════════════════════════════
   LOVE STORY — Render timeline dinamis
   ═══════════════════════════════════════════════════════════════ */
function renderLoveStory(stories) {
  const container = document.getElementById("storyTimeline");
  if (!container || !stories) return;

  container.innerHTML = stories
    .map(
      (story, i) => `
    <div class="story-item anim ${i % 2 === 0 ? "story-left" : "story-right"}">
      <div class="story-dot"></div>
      <div class="story-card">
        <div class="story-card__image">
          <img src="${story.image}" alt="${story.title}" loading="lazy" />
        </div>
        <div class="story-card__body">
          <span class="story-card__year">${story.year}</span>
          <h3 class="story-card__title">${story.title}</h3>
          <p class="story-card__desc">${story.description}</p>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

/* ═══════════════════════════════════════════════════════════════
   GALLERY — Render carousel images
   ═══════════════════════════════════════════════════════════════ */
function renderGallery(images) {
  const wrapper = document.getElementById("carouselWrapper");
  if (!wrapper || !images) return;

  wrapper.innerHTML = images
    .map(
      (img) => `
    <div class="carousel-slide">
      <img src="${img.src}" alt="${img.alt}" loading="lazy" />
    </div>
  `
    )
    .join("");
}

/* ═══════════════════════════════════════════════════════════════
   COVER — Buka undangan, mulai musik, aktifkan scroll
   ═══════════════════════════════════════════════════════════════ */
function initCover() {
  const cover = document.getElementById("cover");
  const content = document.getElementById("mainContent");
  const btnOpen = document.getElementById("btnOpen");
  const btnMusic = document.getElementById("btnMusic");
  const bgMusic = document.getElementById("bgMusic");
  const musicIcon = document.getElementById("musicIcon");
  let isMusicPlaying = false;

  // Kunci scroll saat cover terbuka
  document.body.style.overflow = "hidden";

  btnOpen.addEventListener("click", () => {
    // Animasi cover slide up
    cover.classList.add("open");

    // Mainkan musik
    bgMusic
      .play()
      .then(() => {
        isMusicPlaying = true;
        btnMusic.classList.add("spinning");
        musicIcon.className = "fa-solid fa-music";
      })
      .catch(() => console.log("Autoplay dicegah oleh browser"));

    // Tampilkan konten
    setTimeout(() => content.classList.remove("hidden"), 300);
    setTimeout(() => {
      cover.classList.add("gone");
      document.body.style.overflow = "auto";
      initScrollAnimations();
    }, 900);
  });

  // Toggle play/pause musik
  btnMusic.addEventListener("click", () => {
    if (isMusicPlaying) {
      bgMusic.pause();
      btnMusic.classList.remove("spinning");
      musicIcon.className = "fa-solid fa-volume-xmark";
    } else {
      bgMusic.play();
      btnMusic.classList.add("spinning");
      musicIcon.className = "fa-solid fa-music";
    }
    isMusicPlaying = !isMusicPlaying;
  });
}

/* ═══════════════════════════════════════════════════════════════
   SCROLL ANIMATIONS — IntersectionObserver
   ═══════════════════════════════════════════════════════════════ */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
  );

  document.querySelectorAll(".anim").forEach((el) => observer.observe(el));
}

/* ═══════════════════════════════════════════════════════════════
   COUNTDOWN TIMER
   ═══════════════════════════════════════════════════════════════ */
function initCountdown() {
  const target = new Date(weddingData.events.countdownDate).getTime();

  function tick() {
    const delta = target - Date.now();
    if (delta < 0) {
      setText("cdD", "00");
      setText("cdH", "00");
      setText("cdM", "00");
      setText("cdS", "00");
      return;
    }
    const pad = (n) => String(n).padStart(2, "0");
    setText("cdD", pad(Math.floor(delta / 864e5)));
    setText("cdH", pad(Math.floor((delta % 864e5) / 36e5)));
    setText("cdM", pad(Math.floor((delta % 36e5) / 6e4)));
    setText("cdS", pad(Math.floor((delta % 6e4) / 1e3)));
  }

  tick();
  setInterval(tick, 1000);
}

/* ═══════════════════════════════════════════════════════════════
   GALLERY CAROUSEL — Drag-to-scroll & center focus effect
   ═══════════════════════════════════════════════════════════════ */
function initGallery() {
  const carousel = document.getElementById("carouselWrapper");
  if (!carousel) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  carousel.addEventListener("mousedown", (e) => {
    isDown = true;
    carousel.classList.add("dragging");
    carousel.style.scrollSnapType = "none";
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });

  carousel.addEventListener("mouseleave", () => {
    isDown = false;
    carousel.classList.remove("dragging");
    carousel.style.scrollSnapType = "x mandatory";
  });

  carousel.addEventListener("mouseup", () => {
    isDown = false;
    carousel.classList.remove("dragging");
    carousel.style.scrollSnapType = "x mandatory";
  });

  carousel.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 2;
    carousel.scrollLeft = scrollLeft - walk;
  });

  // Center-focus scale effect via IntersectionObserver
  const slides = carousel.querySelectorAll(".carousel-slide");
  const carouselObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("focus", entry.isIntersecting);
      });
    },
    {
      root: carousel,
      rootMargin: "0px -35% 0px -35%",
      threshold: 0,
    }
  );

  slides.forEach((slide) => carouselObs.observe(slide));
}

/* ═══════════════════════════════════════════════════════════════
   GUEST BOOK / WISHES — Fetch POST & GET
   ═══════════════════════════════════════════════════════════════ */
function initGuestBook() {
  const API_URL = weddingData.guestBook.apiUrl;
  const wishList = document.getElementById("wishList");
  const wishLoading = document.getElementById("wishLoading");
  const wishForm = document.getElementById("wishForm");
  const wishSubmitBtn = document.getElementById("wishSubmitBtn");

  // ── Escape HTML untuk mencegah XSS ──
  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ── Format tanggal ke Bahasa Indonesia ──
  function formatTanggal(isoString) {
    if (!isoString) return "";
    const date = new Date(isoString);
    if (isNaN(date)) return isoString;
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // ── Load semua ucapan ──
  function loadWishes() {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        wishLoading.style.display = "none";

        if (!data || data.length === 0) {
          wishList.innerHTML = `<p class="wish-empty">${weddingData.guestBook.emptyText}</p>`;
          return;
        }

        wishList.innerHTML = "";
        const myName = localStorage.getItem("weddingWishName") || "";

        data.forEach((item) => {
          const div = document.createElement("div");
          div.className = "wish-item";

          // Posisi pesan sendiri di kanan
          if (myName && item.nama === myName) {
            div.classList.add("wish-item--self");
          }

          div.innerHTML = `
            <div class="wish-item__name">${escapeHTML(item.nama)}</div>
            <p class="wish-item__msg">${escapeHTML(item.ucapan)}</p>
            <span class="wish-item__time">${formatTanggal(item.waktu)}</span>
          `;
          wishList.appendChild(div);
        });

        // Scroll ke bawah agar pesan terbaru terlihat
        wishList.scrollTop = wishList.scrollHeight;
      })
      .catch(() => {
        wishLoading.innerHTML = `<span class="wish-empty">${weddingData.guestBook.errorText}</span>`;
      });
  }

  // ── Submit ucapan ──
  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("wishName").value.trim();
    const ucapan = document.getElementById("wishMessage").value.trim();
    if (!nama || !ucapan) return;

    localStorage.setItem("weddingWishName", nama);

    wishSubmitBtn.disabled = true;
    wishSubmitBtn.innerHTML =
      '<i class="fa-solid fa-spinner fa-spin"></i> Mengirim...';

    fetch(API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama, ucapan }),
    })
      .then(() => {
        wishForm.reset();
        document.getElementById("wishName").value =
          localStorage.getItem("weddingWishName") || "";

        wishSubmitBtn.disabled = false;
        wishSubmitBtn.innerHTML = `<i class="fa-regular fa-comment-dots"></i> ${weddingData.guestBook.submitText}`;

        setTimeout(loadWishes, 1500);
        alert(
          "Ucapan Anda telah terkirim. Terima kasih atas doa & harapannya! 💕"
        );
      })
      .catch(() => {
        wishSubmitBtn.disabled = false;
        wishSubmitBtn.innerHTML = `<i class="fa-regular fa-comment-dots"></i> ${weddingData.guestBook.submitText}`;
        alert("Gagal mengirim ucapan. Silakan coba lagi.");
      });
  });

  // ── Inisialisasi: cek apakah API sudah dikonfigurasi ──
  if (
    API_URL &&
    API_URL !== "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE"
  ) {
    loadWishes();
    const savedName = localStorage.getItem("weddingWishName");
    if (savedName) document.getElementById("wishName").value = savedName;
  } else {
    wishLoading.innerHTML = `<span class="wish-empty">${weddingData.guestBook.notConfiguredText}</span>`;
  }
}
