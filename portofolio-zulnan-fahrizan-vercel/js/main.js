/**
     * =========================================================
     * SITE_CONFIG — KONFIGURASI TERPUSAT ZULNAN FAHRIZAN (BUKAN BOT.)
     * Catatan: Link checkout produk digital sengaja dikosongkan ('') dulu.
     * Tinggal isi properti `url` di masing-masing produk saat link checkout siap.
     * =========================================================
     */
    const SITE_CONFIG = {
      owner: {
        name: 'Zulnan Fahrizan',
        brand: 'BUKAN BOT.',
        whatsappUrl: 'https://wa.me/62895626270070',
      },

      // Menu Hamburger Kanan Atas — Karya Pribadi, Produk Digital & Tautan Zulnan
      externalWebsites: [
        {
          label: 'BUKAN BOT — Free Resource',
          description: 'Karya Pribadi — 648 prompt siap salin, 79 source code & AI agent, 135 Motion Studio.',
          projectId: 'proj-free-resource',
          url: 'https://bukanbotstudio.vercel.app/',
        },
        {
          label: 'ClipON Store',
          description: 'Etalase produk digital kolaborasi bersama owner clipON.',
          url: 'https://clipon-verse-zz.vercel.app/',
        },
        {
          label: 'WEB APP by clipON',
          description: 'Produk Utama — Satu portal untuk mengakses berbagai produk digital.',
          projectId: 'prod-mvp-web-editor',
          url: 'https://lynk.id/zulnandigipreneur/r9kn0z0p5201',
        },
        {
          label: '39 Tools Engine Generator',
          description: '39+ AI Engine siap pakai + bonus 3 game interaktif.',
          projectId: 'prod-39-tools',
          url: 'https://lynk.id/zulnandigipreneur/o7x230wz1zow',
        },
        {
          label: 'Media Belajar Anak',
          description: 'Spesial Deal #1 — Media edukasi interaktif & aktivitas siap cetak.',
          projectId: 'prod-deal-2',
          url: 'https://lynk.id/zulnandigipreneur/lm600x6vlr4p',
        },
        {
          label: 'Eduverse — Petualangan Genius',
          description: 'Spesial Deal #2 — Platform belajar interaktif anak usia dini sampai SD.',
          projectId: 'prod-deal-1',
          url: 'https://lynk.id/zulnandigipreneur/pdq11yow5kd6',
        },
        {
          label: 'Satset Motion',
          description: 'Tools AI Video — Bikin video animasi vertikal otomatis tanpa edit manual.',
          projectId: 'prod-satset-motion',
          url: 'https://satsetmotion.id/?ref=V8FBFF',
        },
        {
          label: 'WhatsApp Zulnan',
          description: 'Diskusi langsung, bantuan akses produk, atau kolaborasi.',
          url: 'https://wa.me/62895626270070',
        },
        {
          label: 'Instagram @zulnanf.id',
          description: 'Update harian Build in Public, eksperimen AI, dan karya terbaru.',
          url: 'https://www.instagram.com/zulnanf.id',
        },
        {
          label: 'TikTok @zulnanf.id',
          description: 'Video pendek edukasi AI dan showcase produk digital.',
          url: 'https://www.tiktok.com/@zulnanf.id',
        },
      ],

      // Detail Karya Pribadi & Produk Digital (Link Asli dari zulnanfahrizan.vercel.app & clipon-verse-zz.vercel.app)
      projects: {
        'proj-free-resource': {
          title: 'BUKAN BOT — Free Resource',
          category: 'Karya Pribadi · Resource Hub',
          status: 'Live di bukanbotstudio.vercel.app',
          description:
            'Hub resource gratis untuk eksekusi nyata: 648 prompt siap salin, 79 source code & AI agent lokal, 123 skill open-source, pembuat PRD, serta Motion Studio 135 berbasis browser.',
          highlights: [
            '648 prompt siap salin & 123 skill open-source untuk eksekusi langsung.',
            '79 source code & AI agent lokal + pembuat PRD siap pakai.',
            'Dilengkapi Motion Studio 135 berbasis browser & komunitas WhatsApp BUKAN BOT Lab.',
          ],
          url: 'https://bukanbotstudio.vercel.app/',
        },
        'prod-mvp-web-editor': {
          title: 'WEB APP by clipON — Satu Portal, Banyak Produk Digital',
          category: 'Produk Utama',
          status: 'Checkout Instan via Lynk.id',
          description:
            'Satu portal untuk mengakses beragam produk digital, tools, dan kategori pilihan. Katalog lengkap, beragam kategori, akses multi device, praktis dan efisien.',
          highlights: [
            'Satu portal terpusat untuk mengakses berbagai produk digital pilihan.',
            'Katalog lengkap dengan beragam kategori yang terkurasi rapi.',
            'Multi Device Access — ringan dibuka di HP, tablet, maupun laptop.',
          ],
          url: 'https://lynk.id/zulnandigipreneur/r9kn0z0p5201',
        },
        'prod-39-tools': {
          title: '39 Tools Engine Generator & Bonus 3 Game Interaktif',
          category: 'Produk Digital',
          status: 'Checkout Instan via Lynk.id',
          description:
            '39+ AI Engine 100% siap pakai untuk menciptakan produk digitalmu sendiri — mulai dari tools, game, konten, hingga buku digital, lengkap dengan +3 bonus game interaktif.',
          highlights: [
            '39+ AI Engine 100% siap pakai untuk membangun produk digital sendiri.',
            'Mencakup generator tools, game, konten kreatif, dan buku digital.',
            'Termasuk +3 bonus game interaktif siap langsung dimainkan.',
          ],
          url: 'https://lynk.id/zulnandigipreneur/o7x230wz1zow',
        },
        'prod-deal-2': {
          title: 'Paket Lengkap Media Belajar Anak',
          category: 'Spesial Deal #1',
          status: 'Checkout Instan via Lynk.id',
          description:
            'Kumpulan media edukasi interaktif untuk belajar, bermain, dan mengembangkan potensi anak. Tersedia materi beragam dan aktivitas siap cetak.',
          highlights: [
            'Media edukasi interaktif untuk belajar sambil bermain.',
            'Beragam materi pengembangan potensi anak usia dini.',
            'Dilengkapi aktivitas siap cetak yang praktis dipakai di rumah maupun kelas.',
          ],
          url: 'https://lynk.id/zulnandigipreneur/lm600x6vlr4p',
        },
        'prod-deal-1': {
          title: 'Eduverse — Petualangan Genius',
          category: 'Spesial Deal #2',
          status: 'Checkout Instan via Lynk.id',
          description:
            'Platform belajar interaktif yang seru, edukatif, dan menyenangkan untuk anak usia dini hingga sekolah dasar.',
          highlights: [
            'Dirancang khusus untuk anak usia dini hingga sekolah dasar (SD).',
            'Pendekatan belajar interaktif yang seru dan tidak membosankan.',
            'Akses praktis lintas perangkat setelah transaksi selesai.',
          ],
          url: 'https://lynk.id/zulnandigipreneur/pdq11yow5kd6',
        },
        'prod-satset-motion': {
          title: 'Satset Motion — Bikin Video Animasi AI Tanpa Edit Manual',
          category: 'Tools AI Video',
          status: 'Live di satsetmotion.id',
          description:
            'Platform AI pembuat video animasi pendek tanpa edit manual. Cukup tulis 1 topik, pilih ide, naskah per scene langsung jadi, lengkap dengan suara narator, animasi otomatis di semua scene, dan siap export ke MP4.',
          highlights: [
            'Cukup tulis 1 topik — AI otomatis siapkan ide dan naskah per scene.',
            'Lengkap dengan suara narator, animasi otomatis, musik, dan subtitle.',
            'Format video vertikal siap upload tanpa atur timeline, langsung export MP4.',
          ],
          url: 'https://satsetmotion.id/?ref=V8FBFF',
        },
      },

      // Kebijakan Layanan Produk Digital
      policies: {
        layanan: {
          title: 'Ketentuan Layanan',
          category: 'Kebijakan Produk Digital',
          status: 'Berlaku untuk seluruh produk digital',
          description:
            'Seluruh produk digital di halaman ini dikirimkan secara otomatis melalui email setelah transaksi selesai pada halaman checkout resmi.',
          highlights: [
            'Akses dikirimkan otomatis melalui email konfirmasi setelah transaksi selesai.',
            'Pastikan alamat email aktif saat melakukan pemesanan.',
          ],
          url: null,
        },
        privasi: {
          title: 'Kebijakan Privasi',
          category: 'Kebijakan Produk Digital',
          status: 'Keamanan data pembeli',
          description:
            'Alamat email dan data transaksi pembeli hanya digunakan untuk pengiriman akses produk digital serta dukungan pelanggan.',
          highlights: [
            'Data pembeli tidak dibagikan kepada pihak ketiga di luar kebutuhan transaksi.',
            'Digunakan khusus untuk pengiriman tautan akses & bantuan pelanggan.',
          ],
          url: null,
        },
        pengiriman: {
          title: 'Kebijakan Pengiriman',
          category: 'Kebijakan Produk Digital',
          status: 'Pengiriman digital instan',
          description:
            'Tidak ada pengiriman fisik. Tautan akses produk digital tersedia langsung di halaman konfirmasi dan email transaksi setelah pembayaran terverifikasi.',
          highlights: [
            '100% digital — tanpa ongkos kirim dan tanpa menunggu kurir.',
            'Tautan akses muncul seketika setelah pembayaran terverifikasi.',
          ],
          url: null,
        },
      },

      // Kontak Pribadi Zulnan Fahrizan (File 2)
      contacts: [
        {
          label: 'WhatsApp',
          value: '+62 895-6262-70070',
          href: 'https://wa.me/62895626270070',
        },
        {
          label: 'Instagram',
          value: '@zulnanf.id',
          href: 'https://www.instagram.com/zulnanf.id',
        },
        {
          label: 'TikTok',
          value: '@zulnanf.id',
          href: 'https://www.tiktok.com/@zulnanf.id',
        },
        {
          label: 'Email',
          value: 'zulnanf@gmail.com',
          href: 'mailto:zulnanf@gmail.com',
        },
      ],

      // Footer Direct Contact Links (File 2)
      socials: [
        {
          label: 'WhatsApp',
          handle: '+62 895-6262-70070',
          url: 'https://wa.me/62895626270070',
        },
        {
          label: 'Email',
          handle: 'zulnanf@gmail.com',
          url: 'mailto:zulnanf@gmail.com',
        },
      ],
    };

    // =========================================================
    // UTILITY: TOAST NOTIFICATION (NO alert() USED)
    // =========================================================
    let toastTimer = null;
    function showToast(message) {
      const toastBox = document.getElementById('toast-box');
      const toastMsg = document.getElementById('toast-message');
      if (!toastBox || !toastMsg) return;

      toastMsg.textContent = message;
      toastBox.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
      toastBox.classList.add('opacity-100', 'translate-y-0');

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastBox.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
        toastBox.classList.remove('opacity-100', 'translate-y-0');
      }, 3400);
    }

    // =========================================================
    // UTILITY: SAFE CLIPBOARD COPY
    // =========================================================
    function copyToClipboard(text, successMsg) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          () => showToast(successMsg),
          () => fallbackCopy(text, successMsg)
        );
        return;
      }
      fallbackCopy(text, successMsg);
    }

    function fallbackCopy(text, successMsg) {
      try {
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast(successMsg);
      } catch (err) {
        showToast('Gagal menyalin teks. Silakan salin secara manual.');
      }
    }

    // =========================================================
    // MODAL REFERENCE (SHARED FOR CHECKOUT FALLBACK & DRAWER)
    // =========================================================
    let openProjectModalById = null;

    // =========================================================
    // RENDER: HAMBURGER EXTERNAL & PRODUCT LIST
    // =========================================================
    function renderExternalWebsites() {
      const listEl = document.getElementById('external-links-list');
      if (!listEl) return;

      listEl.innerHTML = '';
      SITE_CONFIG.externalWebsites.forEach((item, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const li = document.createElement('li');

        if (item.url) {
          li.innerHTML = `
            <a
              href="${item.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex items-start justify-between gap-4 py-4 hover:pl-1.5 transition-all"
            >
              <div class="flex items-start gap-4">
                <span class="font-mono text-xs text-paper/40 mt-1">${num}</span>
                <div>
                  <p class="text-base sm:text-lg font-medium text-paper group-hover:text-sage transition-colors">
                    ${item.label}
                  </p>
                  <p class="text-xs text-paper/55 mt-1 leading-relaxed">
                    ${item.description}
                  </p>
                </div>
              </div>
              <span class="font-mono text-[11px] uppercase tracking-[0.12em] text-sage shrink-0 mt-1">
                Buka &nearr;
              </span>
            </a>
          `;
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'w-full text-left group flex items-start justify-between gap-4 py-4 hover:pl-1.5 transition-all';
          btn.innerHTML = `
            <div class="flex items-start gap-4">
              <span class="font-mono text-xs text-paper/40 mt-1">${num}</span>
              <div>
                <p class="text-base sm:text-lg font-medium text-paper group-hover:text-sage transition-colors">
                  ${item.label}
                </p>
                <p class="text-xs text-paper/55 mt-1 leading-relaxed">
                  ${item.description}
                </p>
              </div>
            </div>
            <span class="font-mono text-[11px] uppercase tracking-[0.12em] text-sage shrink-0 mt-1">
              Detail &rarr;
            </span>
          `;
          btn.addEventListener('click', () => {
            const drawer = document.getElementById('external-drawer');
            const backdrop = document.getElementById('drawer-backdrop');
            const openBtn = document.getElementById('hamburger-btn');
            if (drawer) drawer.classList.remove('is-open');
            if (backdrop) backdrop.classList.remove('is-open');
            if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            if (item.projectId && typeof openProjectModalById === 'function') {
              openProjectModalById(item.projectId);
            }
          });
          li.appendChild(btn);
        }

        listEl.appendChild(li);
      });
    }

    // =========================================================
    // RENDER: CONTACT CHANNELS & FOOTER SOCIALS
    // =========================================================
    function renderContacts() {
      const listEl = document.getElementById('contact-channels-list');
      if (!listEl) return;

      listEl.innerHTML = '';
      SITE_CONFIG.contacts.forEach((contact) => {
        const isExternal = contact.href.startsWith('http');
        const li = document.createElement('li');
        li.innerHTML = `
          <a
            href="${contact.href}"
            ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}
            class="group flex items-center justify-between gap-4 px-5 py-4 hover:bg-paper-2/50 transition-colors"
          >
            <div>
              <p class="eyebrow text-[10px]">${contact.label}</p>
              <p class="text-sm sm:text-base font-medium text-ink group-hover:text-moss transition-colors mt-0.5">
                ${contact.value}
              </p>
            </div>
            <span class="arrow-circle size-9 rounded-full border border-line flex items-center justify-center text-ink group-hover:bg-ink group-hover:text-sage group-hover:border-ink" aria-hidden="true">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        `;
        listEl.appendChild(li);
      });
    }

    function renderFooterSocials() {
      const listEl = document.getElementById('footer-socials-list');
      if (!listEl) return;

      listEl.innerHTML = '';
      SITE_CONFIG.socials.forEach((social) => {
        const isExternal = social.url.startsWith('http');
        const li = document.createElement('li');
        li.innerHTML = `
          <a
            href="${social.url}"
            ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}
            class="editorial-link hover:text-sage"
          >
            <span>${social.label}</span>
            <span aria-hidden="true" class="text-xs opacity-60">&nearr;</span>
          </a>
        `;
        listEl.appendChild(li);
      });
    }

    // =========================================================
    // HAMBURGER DRAWER CONTROLLER
    // =========================================================
    function initDrawer() {
      const openBtn = document.getElementById('hamburger-btn');
      const collabOpenBtn = document.getElementById('open-drawer-from-collab');
      const closeBtn = document.getElementById('close-drawer-btn');
      const drawer = document.getElementById('external-drawer');
      const backdrop = document.getElementById('drawer-backdrop');

      function openDrawer() {
        drawer.classList.add('is-open');
        backdrop.classList.add('is-open');
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      }

      function closeDrawer() {
        drawer.classList.remove('is-open');
        backdrop.classList.remove('is-open');
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }

      if (openBtn) openBtn.addEventListener('click', openDrawer);
      if (collabOpenBtn) collabOpenBtn.addEventListener('click', openDrawer);
      if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
      if (backdrop) backdrop.addEventListener('click', closeDrawer);

      document.querySelectorAll('.drawer-inpage-link').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          closeDrawer();
        }
      });
    }

    // =========================================================
    // HERO PORTRAIT PREVIEW LIGHTBOX CONTROLLER
    // =========================================================
    function initPortraitPreview() {
      const triggerBtn = document.getElementById('hero-portrait-preview-btn');
      const modal = document.getElementById('portrait-modal');
      const closeBtn = document.getElementById('close-portrait-modal');
      if (!triggerBtn || !modal) return;

      function openPreview() {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
      }

      function closePreview() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
      }

      triggerBtn.addEventListener('click', openPreview);
      if (closeBtn) closeBtn.addEventListener('click', closePreview);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closePreview();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
          closePreview();
        }
      });
    }

    // =========================================================
    // PROJECT & POLICY DETAIL MODAL + EMPTY CHECKOUT HANDLER
    // =========================================================
    function initProjectModal() {
      const modal = document.getElementById('project-modal');
      const closeBtn = document.getElementById('close-project-modal');
      const titleEl = document.getElementById('modal-project-title');
      const catEl = document.getElementById('modal-project-category');
      const descEl = document.getElementById('modal-project-desc');
      const highlightsEl = document.getElementById('modal-project-highlights');
      const statusEl = document.getElementById('modal-project-status');
      const actionEl = document.getElementById('modal-project-action');

      function openModalWithData(data, isProduct) {
        if (!data) return;

        titleEl.textContent = data.title;
        catEl.textContent = data.category;
        descEl.textContent = data.description;
        statusEl.textContent = data.status;

        highlightsEl.innerHTML = '';
        (data.highlights || []).forEach((point) => {
          const li = document.createElement('li');
          li.className = 'py-3 text-ink-soft font-normal';
          li.textContent = point;
          highlightsEl.appendChild(li);
        });

        if (data.url) {
          actionEl.innerHTML = `
            <a
              href="${data.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-ink text-sage text-xs font-semibold hover:bg-sage hover:text-ink border border-ink transition-colors"
            >
              <span>Ambil Kesempatan</span>
              <span aria-hidden="true">&nearr;</span>
            </a>
          `;
        } else if (isProduct) {
          const waText = encodeURIComponent(`Halo Zulnan, saya tertarik dengan produk "${data.title}". Boleh info link checkout-nya?`);
          actionEl.innerHTML = `
            <a
              href="${SITE_CONFIG.owner.whatsappUrl}?text=${waText}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-ink text-sage text-xs font-semibold hover:bg-sage hover:text-ink border border-ink transition-colors"
            >
              <span>Tanya via WhatsApp</span>
              <span aria-hidden="true">&nearr;</span>
            </a>
          `;
        } else {
          actionEl.innerHTML = `
            <button
              type="button"
              id="modal-inline-ok"
              class="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-ink text-sage text-xs font-semibold hover:bg-sage hover:text-ink border border-ink transition-colors"
            >
              Mengerti
            </button>
          `;
          const inlineOk = document.getElementById('modal-inline-ok');
          if (inlineOk) inlineOk.addEventListener('click', closeModal);
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
      }

      function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
      }

      openProjectModalById = (projectId) => {
        openModalWithData(SITE_CONFIG.projects[projectId], true);
      };

      document.querySelectorAll('.project-modal-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const projectId = btn.getAttribute('data-project-id');
          openModalWithData(SITE_CONFIG.projects[projectId], true);
        });
      });

      // Handle product checkout buttons (opens URL if configured, otherwise notifies + opens detail)
      document.querySelectorAll('.checkout-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const projectId = btn.getAttribute('data-checkout-product');
          const product = SITE_CONFIG.projects[projectId];
          if (!product) return;
          if (product.url) {
            window.open(product.url, '_blank', 'noopener,noreferrer');
          } else {
            showToast('Link checkout belum diisi. Lihat ringkasan atau hubungi WhatsApp Zulnan.');
            openModalWithData(product, true);
          }
        });
      });

      document.querySelectorAll('.policy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const policyId = btn.getAttribute('data-policy');
          openModalWithData(SITE_CONFIG.policies[policyId], false);
        });
      });

      if (closeBtn) closeBtn.addEventListener('click', closeModal);

      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) closeModal();
        });
      }

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
          closeModal();
        }
      });
    }

    // =========================================================
    // HERO PROCEDURAL GRAINY FOREST SHADER CANVAS (EXACT FILE 1)
    // =========================================================
    function initHeroShader() {
      const canvas = document.getElementById('hero-shader-canvas');
      if (!canvas) return;

      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let width = 0;
      let height = 0;
      let time = 0;

      const SCALE = 0.28;

      function resize() {
        const rect = canvas.getBoundingClientRect();
        width = Math.max(160, Math.floor(rect.width * SCALE));
        height = Math.max(120, Math.floor(rect.height * SCALE));
        canvas.width = width;
        canvas.height = height;
      }

      function renderFrame(t) {
        const imgData = ctx.createImageData(width, height);
        const data = imgData.data;

        const cx = width * 0.5;
        const cy = height * 0.34;
        const invW = 1 / width;
        const invH = 1 / height;

        for (let y = 0; y < height; y++) {
          const dy = (y - cy) * invH;
          for (let x = 0; x < width; x++) {
            const dx = (x - cx) * invW;
            const dist = Math.sqrt(dx * dx * 1.35 + dy * dy);

            const angle = Math.atan2(dy, dx);
            const wave = Math.sin(dist * 13.0 - t * 1.0 + Math.cos(angle * 3.0 + t * 0.35) * 0.6);
            const ring = Math.max(0, wave * 0.5 + 0.5);

            const hash = ((x * 374761393 + y * 668265263 + Math.floor(t * 16) * 1442695041) ^ 0x5bf03635) & 255;
            const grain = (hash / 255 - 0.5) * 20;

            const intensity = Math.pow(ring, 2.2) * Math.max(0, 1 - dist * 1.15);
            const r = Math.min(255, Math.max(5, 7 + intensity * 18 + grain));
            const g = Math.min(255, Math.max(22, 29 + intensity * 46 + grain));
            const b = Math.min(255, Math.max(24, 32 + intensity * 50 + grain));

            const idx = (y * width + x) * 4;
            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
            data[idx + 3] = 255;
          }
        }

        ctx.putImageData(imgData, 0, 0);
      }

      resize();
      renderFrame(0);

      if (prefersReducedMotion) return;

      let lastFrame = 0;
      const frameInterval = 1000 / 24;

      function loop(now) {
        window.requestAnimationFrame(loop);
        if (now - lastFrame < frameInterval) return;
        if (window.scrollY > window.innerHeight * 1.15) return;
        lastFrame = now;
        time += 0.028;
        renderFrame(time);
      }

      window.addEventListener('resize', () => {
        resize();
        renderFrame(time);
      }, { passive: true });

      window.requestAnimationFrame(loop);
    }

    // =========================================================
    // WORD-CLIP REVEAL PREPARER
    // =========================================================
    function initWordReveals() {
      const targets = document.querySelectorAll('[data-word-reveal]');
      targets.forEach((el) => {
        const nodes = Array.from(el.childNodes);
        let wordIndex = 0;

        function wrapWordsInTextNode(textNode, extraClass) {
          const parts = textNode.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const clip = document.createElement('span');
              clip.className = 'word-clip';
              const inner = document.createElement('span');
              inner.className = 'word-inner' + (extraClass ? ' ' + extraClass : '');
              inner.style.transitionDelay = `${Math.min(wordIndex * 42, 480)}ms`;
              inner.textContent = part;
              clip.appendChild(inner);
              frag.appendChild(clip);
              wordIndex++;
            }
          });
          return frag;
        }

        nodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) {
            node.replaceWith(wrapWordsInTextNode(node));
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            const childTextNodes = Array.from(node.childNodes).filter((n) => n.nodeType === Node.TEXT_NODE);
            childTextNodes.forEach((tn) => tn.replaceWith(wrapWordsInTextNode(tn)));
          }
        });
      });
    }

    // =========================================================
    // SCROLL EFFECTS: PROGRESS BAR, ADAPTIVE HEADER, PARALLAX,
    // REVEALS, FLOATING DOCK, MARQUEE & BOTTOM STEPPED GLOW
    // =========================================================
    function initScrollAndMotion() {
      const header = document.getElementById('site-header');
      const heroSection = document.getElementById('hero-section');
      const heroBg = document.getElementById('hero-bg-layer');
      const heroHalo = document.getElementById('hero-halo-circle');
      const footer = document.getElementById('site-footer');
      const progressBar = document.getElementById('scroll-progress-bar');
      const footerGlow = document.getElementById('footer-glow');
      const marqueeTrack = document.getElementById('footer-marquee-track');
      const dockLinks = Array.from(document.querySelectorAll('.dock-link'));
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = () => window.innerWidth >= 1024;

      const trackedSections = ['top', 'about', 'what-i-build', 'projects', 'collaborate']
        .map((id) => ({ id, el: document.getElementById(id) }))
        .filter((item) => item.el);

      let marqueeOffset = 0;
      let lastScrollY = window.scrollY || 0;
      let ticking = false;

      function updateOnScroll() {
        const scrollY = window.scrollY || window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

        if (progressBar) {
          progressBar.style.transform = `scaleX(${progress})`;
        }

        if (header && heroSection && footer) {
          const heroBottom = heroSection.offsetTop + heroSection.offsetHeight - 85;
          const footerTop = footer.offsetTop - 80;

          if (scrollY < heroBottom) {
            header.classList.remove('header-on-paper', 'header-on-dark');
            if (progressBar) {
              progressBar.classList.add('bg-sage');
              progressBar.classList.remove('bg-ink');
            }
          } else if (scrollY >= footerTop) {
            header.classList.remove('header-on-paper');
            header.classList.add('header-on-dark');
            if (progressBar) {
              progressBar.classList.add('bg-sage');
              progressBar.classList.remove('bg-ink');
            }
          } else {
            header.classList.add('header-on-paper');
            header.classList.remove('header-on-dark');
            if (progressBar) {
              progressBar.classList.remove('bg-sage');
              progressBar.classList.add('bg-ink');
            }
          }
        }

        if (!prefersReducedMotion && isDesktop() && heroSection) {
          if (scrollY < window.innerHeight * 1.15) {
            if (heroBg) heroBg.style.transform = `translate3d(0, ${scrollY * 0.06}px, 0)`;
            if (heroHalo) heroHalo.style.transform = `translate3d(-50%, ${-scrollY * 0.04}px, 0)`;
          }
        } else {
          if (heroBg && heroBg.style.transform) heroBg.style.transform = '';
          if (heroHalo && heroHalo.style.transform) heroHalo.style.transform = '';
        }

        if (footerGlow && footer) {
          const footerRect = footer.getBoundingClientRect();
          const visibleRatio = Math.min(
            1,
            Math.max(0, (window.innerHeight - footerRect.top) / Math.max(footer.offsetHeight * 0.72, 260))
          );
          const scaleY = 0.16 + visibleRatio * 0.84;
          footerGlow.style.transform = `scaleY(${scaleY.toFixed(3)})`;
        }

        const probeY = scrollY + window.innerHeight * 0.36;
        let currentId = 'top';
        for (const sec of trackedSections) {
          if (probeY >= sec.el.offsetTop) {
            currentId = sec.id;
          }
        }
        dockLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('data-dock-target') === currentId);
        });

        const delta = scrollY - lastScrollY;
        lastScrollY = scrollY;
        if (!prefersReducedMotion && marqueeTrack) {
          marqueeOffset -= delta * 0.25;
        }
      }

      window.addEventListener(
        'scroll',
        () => {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(() => {
            updateOnScroll();
            ticking = false;
          });
        },
        { passive: true }
      );
      updateOnScroll();

      if (marqueeTrack && !prefersReducedMotion) {
        function animateMarquee() {
          const halfWidth = marqueeTrack.scrollWidth / 2;
          if (halfWidth > 0) {
            marqueeOffset -= 0.75;
            if (marqueeOffset <= -halfWidth) marqueeOffset += halfWidth;
            if (marqueeOffset > 0) marqueeOffset -= halfWidth;
            marqueeTrack.style.transform = `translate3d(${marqueeOffset.toFixed(2)}px, 0, 0)`;
          }
          window.requestAnimationFrame(animateMarquee);
        }
        window.requestAnimationFrame(animateMarquee);
      }

      const revealEls = document.querySelectorAll('.reveal, .blur-reveal, .word-reveal');
      if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
        );
        revealEls.forEach((el) => observer.observe(el));
      } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
      }
    }

    // =========================================================
    // CUSTOM MORPHING CURSOR (DESKTOP FINE POINTER)
    // =========================================================
    function initCustomCursor() {
      const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!canHover || prefersReducedMotion) return;

      const cursorEl = document.getElementById('custom-cursor');
      const labelEl = document.getElementById('custom-cursor-text');
      if (!cursorEl || !labelEl) return;

      document.body.classList.add('custom-cursor-active');

      let mouseX = -100;
      let mouseY = -100;
      let curX = -100;
      let curY = -100;
      let visible = false;

      window.addEventListener(
        'mousemove',
        (e) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
          if (!visible) {
            visible = true;
            curX = mouseX;
            curY = mouseY;
            cursorEl.style.opacity = '1';
          }

          const target = e.target;
          const labeled = target && target.closest ? target.closest('[data-cursor-label]') : null;
          const clickable = target && target.closest ? target.closest('a, button, label') : null;

          if (labeled) {
            const txt = labeled.getAttribute('data-cursor-label');
            labelEl.textContent = txt || '';
            labelEl.classList.remove('opacity-0');
            cursorEl.classList.add('has-label');
            cursorEl.classList.remove('is-pointer');
          } else if (clickable) {
            labelEl.textContent = '';
            labelEl.classList.add('opacity-0');
            cursorEl.classList.remove('has-label');
            cursorEl.classList.add('is-pointer');
          } else {
            labelEl.textContent = '';
            labelEl.classList.add('opacity-0');
            cursorEl.classList.remove('has-label', 'is-pointer');
          }
        },
        { passive: true }
      );

      document.addEventListener('mouseleave', () => {
        visible = false;
        cursorEl.style.opacity = '0';
      });

      function renderCursor() {
        curX += (mouseX - curX) * 0.22;
        curY += (mouseY - curY) * 0.22;
        cursorEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
        window.requestAnimationFrame(renderCursor);
      }
      window.requestAnimationFrame(renderCursor);
    }

    // =========================================================
    // WHATSAPP INQUIRY TEMPLATE COPY ACTION (ZULNAN / BUKAN BOT.)
    // =========================================================
    function initCollabTemplate() {
      const btn = document.getElementById('copy-collab-template-btn');
      if (!btn) return;

      btn.addEventListener('click', () => {
        const template = [
          'Halo Zulnan (BUKAN BOT.),',
          '',
          'Saya tertarik dengan produk digital / ingin diskusi kolaborasi mengenai:',
          '- Produk / topik yang diminati:',
          '- Pertanyaan / kebutuhan:',
          '',
          'Terima kasih!',
        ].join('\n');

        copyToClipboard(template, 'Format pesan WhatsApp untuk Zulnan berhasil disalin.');
      });
    }

    // =========================================================
    // SATSET MOTION 3-VARIANT VIDEO CONTROLLER (AUTO-EXCLUSIVE AUDIO)
    // =========================================================
    function initSatsetVideoPlayer() {
      const videos = Array.from(document.querySelectorAll('.satset-variant-video'));
      const buttons = Array.from(document.querySelectorAll('.satset-variant-btn'));
      if (!videos.length) return;

      function syncButtons() {
        buttons.forEach((btn) => {
          const vid = document.getElementById(btn.getAttribute('data-play-variant'));
          if (!vid) return;
          const idx = vid.getAttribute('data-satset-variant');
          const playing = !vid.paused && !vid.ended;
          btn.innerHTML = playing ? `<span>&#9208; Jeda Varian ${idx}</span>` : `<span>&#9654; Varian ${idx}</span>`;
          btn.classList.toggle('bg-ink', playing);
          btn.classList.toggle('text-sage', playing);
          btn.classList.toggle('border-ink', playing);
          btn.classList.toggle('bg-paper', !playing);
          btn.classList.toggle('text-ink', !playing);
        });
      }

      videos.forEach((vid) => {
        vid.addEventListener('play', () => {
          videos.forEach((other) => {
            if (other !== vid && !other.paused) other.pause();
          });
          syncButtons();
        });
        vid.addEventListener('pause', syncButtons);
        vid.addEventListener('ended', syncButtons);
      });

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(btn.getAttribute('data-play-variant'));
          if (!target) return;
          if (target.paused) {
            videos.forEach((other) => {
              if (other !== target && !other.paused) other.pause();
            });
            target.muted = false;
            target.play().catch(() => {
              target.muted = true;
              target.play().catch(() => {});
            });
          } else {
            target.pause();
          }
        });
      });

      syncButtons();
    }

    // =========================================================
    // INTERACTIVE 3 JALUR MATRIX (TAB + COLUMN SYNC)
    // =========================================================
    function initJalurInteractive() {
      const matrix = document.getElementById('jalur-matrix');
      if (!matrix) return;

      const tabs = Array.from(document.querySelectorAll('[data-jalur-select]'));
      const cols = Array.from(document.querySelectorAll('[data-jalur-col]'));
      const insight = document.getElementById('jalur-insight');
      const tagEl = document.getElementById('jalur-insight-tag');
      const metaEl = document.getElementById('jalur-insight-meta');
      const titleEl = document.getElementById('jalur-insight-title');
      const descEl = document.getElementById('jalur-insight-desc');
      const ctaEl = document.getElementById('jalur-insight-cta');
      const ctaTextEl = document.getElementById('jalur-insight-cta-text');

      const INSIGHTS = {
        all: {
          tag: 'Keunggulan Ganda clipON',
          meta: 'Jalur 01 + Jalur 03 + Custom Website Sendiri',
          title: 'Di clipON, kamu tidak perlu pilih salah satu.',
          desc: 'Sekali mulai, kamu langsung dapat <strong class="font-semibold text-ink">produk siap jual (Reseller)</strong>, <strong class="font-semibold text-ink">39+ AI Tools (Creator)</strong>, sekaligus <strong class="font-semibold text-ink">website fleksibel yang bisa di-custom</strong> untuk membesarkan brand sendiri.',
          ctaText: 'Lihat Paket Sesuai Kebutuhan',
          ctaHref: '#projects',
        },
        '1': {
          tag: 'Jalur 01 · Buat Sendiri',
          meta: 'Bebas bikin produk dengan brand milikmu',
          title: 'Bikin sendiri tidak harus lama kalau pakai 39+ AI Tools.',
          desc: 'Biasanya jalur creator butuh waktu lama untuk riset dan merakit produk dari nol. Dengan <strong class="font-semibold text-ink">39 Tools Engine Generator</strong>, kamu bisa memangkas proses belajar dan langsung menciptakan tools, game, hingga buku digital sendiri.',
          ctaText: 'Lihat 39 Tools Engine',
          ctaHref: 'https://lynk.id/zulnandigipreneur/o7x230wz1zow',
        },
        '2': {
          tag: 'Jalur 02 · Jadi Affiliate',
          meta: 'Fokus promosi tanpa pegang produk',
          title: 'Cepat mulai, tapi kamu hanya terima komisi.',
          desc: 'Affiliate cocok kalau kamu hanya ingin menjual produk orang lain. Kalau ingin <strong class="font-semibold text-ink">keuntungan 100% dan bebas atur harga sendiri</strong>, gabungan Jalur Reseller + Creator di clipON jauh lebih menguntungkan untuk jangka panjang.',
          ctaText: 'Bandingkan dengan clipON',
          ctaHref: '#projects',
        },
        '3': {
          tag: 'Jalur 03 · Jadi Reseller',
          meta: 'Paling praktis untuk pemula',
          title: 'Langsung jualan tanpa capek bikin produk dari nol.',
          desc: 'Semua produk di <strong class="font-semibold text-ink">WEB APP by clipON</strong> sudah disiapkan dengan tampilan profesional. Kamu bisa langsung fokus promosi, tentukan harga sendiri, dan nikmati potensi keuntungan 100%.',
          ctaText: 'Mulai dari WEB APP by clipON',
          ctaHref: 'https://lynk.id/zulnandigipreneur/r9kn0z0p5201',
        },
        combo: {
          tag: 'Kombinasi Terbaik · 1 + 3',
          meta: 'Dua jalur aktif sekaligus di clipON',
          title: 'Jualan hari ini, bangun produk sendiri sambil jalan.',
          desc: 'Di <strong class="font-semibold text-ink">clipON</strong>, Jalur 03 (Reseller) membuatmu bisa langsung menghasilkan tanpa menunggu ahli, sementara Jalur 01 (Creator + 39 Tools) membekalimu skill menciptakan aset digital milikmu sendiri.',
          ctaText: 'Pilih Paket Sekarang',
          ctaHref: '#projects',
        },
      };

      function applyState(key) {
        const data = INSIGHTS[key] || INSIGHTS.all;
        matrix.setAttribute('data-selected', key);

        tabs.forEach((tab) => {
          const active = tab.getAttribute('data-jalur-select') === key;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        cols.forEach((col) => {
          const colKey = col.getAttribute('data-jalur-col');
          const highlight =
            key === colKey || (key === 'combo' && (colKey === '1' || colKey === '3'));
          col.classList.toggle('is-highlighted', highlight);
        });

        if (insight && tagEl && metaEl && titleEl && descEl && ctaEl && ctaTextEl) {
          insight.style.opacity = '0.45';
          setTimeout(() => {
            tagEl.textContent = data.tag;
            metaEl.textContent = data.meta;
            titleEl.textContent = data.title;
            descEl.innerHTML = data.desc;
            ctaTextEl.textContent = data.ctaText;
            ctaEl.setAttribute('href', data.ctaHref);
            if (data.ctaHref.startsWith('http')) {
              ctaEl.setAttribute('target', '_blank');
              ctaEl.setAttribute('rel', 'noopener noreferrer');
            } else {
              ctaEl.removeAttribute('target');
              ctaEl.removeAttribute('rel');
            }
            insight.style.opacity = '1';
          }, 120);
        }
      }

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          applyState(tab.getAttribute('data-jalur-select') || 'all');
        });
      });

      cols.forEach((col) => {
        const activate = () => {
          const key = col.getAttribute('data-jalur-col');
          const current = matrix.getAttribute('data-selected');
          applyState(current === key ? 'all' : key);
        };
        col.addEventListener('click', activate);
        col.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        });
      });
    }

    // =========================================================
    // BOOTSTRAP ON DOM READY
    // =========================================================
    document.addEventListener('DOMContentLoaded', () => {
      try {
        const yearEl = document.getElementById('current-year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();

        initProjectModal();
        renderExternalWebsites();
        renderContacts();
        renderFooterSocials();
        initDrawer();
        initPortraitPreview();
        initHeroShader();
        initWordReveals();
        initScrollAndMotion();
        initCustomCursor();
        initCollabTemplate();
        initSatsetVideoPlayer();
        initJalurInteractive();
      } catch (err) {
        console.error('Initialization error:', err);
      }
    });
