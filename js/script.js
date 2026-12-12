/* ==========================================================================
   AYAM LUWENAK PEKANBARU — INTERACTIVE APPLICATION LOGIC
   ========================================================================== */

(function () {
  'use strict';

  const WA_NUMBER = '6285831840825';

  /* ------------------------------------------------------------------------
     1. AUTHENTIC MENU DATA (AYAM LUWENAK PEKANBARU)
     ------------------------------------------------------------------------ */
  const MENU_ITEMS = [
    {
      id: 'pkt-goreng',
      name: 'Paket Ayam Presto Goreng + Es Teh',
      category: 'paket',
      price: 43000,
      badge: 'Terlaris #1',
      badgeType: 'red',
      image: 'assets/images/hero-ayam-goreng.jpg',
      desc: 'Ayam presto tulang lunak goreng gurih + nasi putih hangat, tempe goreng, sambal khas Luwenak, lalapan segar & es teh.',
      variants: ['Potongan Dada', 'Potongan Paha']
    },
    {
      id: 'pkt-bakar',
      name: 'Paket Ayam Presto Bakar + Es Teh',
      category: 'paket',
      price: 45000,
      badge: 'Favorit PKU',
      badgeType: 'gold',
      image: 'assets/images/menu-ayam-bakar.jpg',
      desc: 'Ayam tulang lunak bakar bumbu kecap rempah karamel + nasi hangat, tempe, sambal ulek nampol, lalapan & es teh manis.',
      variants: ['Potongan Dada', 'Potongan Paha']
    },
    {
      id: 'nasi-bandeng',
      name: 'Nasi Bandeng / Sarden Presto Duri Lunak',
      category: 'paket',
      price: 39000,
      badge: 'Duri Lunak',
      badgeType: 'gold',
      image: 'assets/images/menu-lele-sarden.jpg',
      desc: 'Olahan ikan presto berbumbu rempah khas dengan duri yang lunak sempurna—aman dan nikmat disantap bersama nasi & sambal.',
      variants: ['Bandeng Duri Lunak', 'Sarden Presto']
    },
    {
      id: 'pkt-lele',
      name: 'Paket Lele Kriuk Rempah + Tempe + Es Teh',
      category: 'paket',
      price: 28000,
      badge: 'Paket Hemat',
      badgeType: 'red',
      image: 'assets/images/menu-lele-sarden.jpg',
      desc: 'Lele goreng garing kremes kriuk di luar lembut di dalam, lengkap dengan nasi putih, tempe, sambal khas, lalapan & es teh.',
      variants: null
    },
    {
      id: 'lauk-ayam-goreng',
      name: 'Lauk Ayam Goreng Luwenak Besar + Tempe',
      category: 'lauk',
      price: 34000,
      badge: 'Tanpa Nasi',
      badgeType: 'gold',
      image: 'assets/images/hero-ayam-goreng.jpg',
      desc: 'Porsi lauk ayam presto tulang lunak goreng ukuran besar + tempe, sambal & lalapan (tanpa nasi). Cocok untuk lauk keluarga.',
      variants: ['Potongan Dada', 'Potongan Paha']
    },
    {
      id: 'lauk-ayam-bakar',
      name: 'Lauk Ayam Bakar Luwenak Besar + Tempe',
      category: 'lauk',
      price: 36000,
      badge: 'Tanpa Nasi',
      badgeType: 'gold',
      image: 'assets/images/menu-ayam-bakar.jpg',
      desc: 'Porsi lauk ayam presto tulang lunak bakar kecap rempah ukuran besar + tempe, sambal & lalapan segar (tanpa nasi).',
      variants: ['Potongan Dada', 'Potongan Paha']
    },
    {
      id: 'lauk-lele',
      name: 'Lauk Lele Goreng Kriuk + Tempe',
      category: 'lauk',
      price: 17000,
      badge: null,
      badgeType: null,
      image: 'assets/images/menu-lele-sarden.jpg',
      desc: 'Ikan lele goreng garing gurih disajikan bersama tempe goreng hangat, sambal ulek pedas, dan lalapan.',
      variants: null
    },
    {
      id: 'mendoan',
      name: 'Tempe Mendoan Luwenak',
      category: 'pendamping',
      price: 15000,
      badge: 'Wajib Coba',
      badgeType: 'gold',
      image: 'assets/images/menu-pendamping.jpg',
      desc: 'Seporsi tempe mendoan hangat berbalut tepung bumbu daun bawang gurih, lengkap dengan irisan cabai rawit / sambal.',
      variants: null
    },
    {
      id: 'tahu-penyet',
      name: 'Tahu Penyet & Kol Goreng Kombo',
      category: 'pendamping',
      price: 15000,
      badge: 'Pendamping Hits',
      badgeType: 'red',
      image: 'assets/images/menu-pendamping.jpg',
      desc: 'Perpaduan tahu goreng lembut yang dipenyet bersama sambal bawang pedas gurih dan kol goreng manis-gurih.',
      variants: ['Tahu Penyet', 'Kol Goreng Porsi Spesial']
    },
    {
      id: 'hati-ampela',
      name: 'Hati Ampela Presto Bumbu Rempah',
      category: 'pendamping',
      price: 14000,
      badge: null,
      badgeType: null,
      image: 'assets/images/hero-ayam-goreng.jpg',
      desc: 'Hati & ampela ayam yang diungkep rempah kuning hingga empuk dan bebas amis, digoreng hangat saat dipesan.',
      variants: null
    },
    {
      id: 'minuman-segar',
      name: 'Minuman Segar Khas Luwenak',
      category: 'pendamping',
      price: 9000,
      badge: 'Segar',
      badgeType: 'gold',
      image: 'assets/images/menu-pendamping.jpg',
      desc: 'Pilihan pelepas dahaga pendamping sambal pedas: Es Jeruk Peras Murni atau Es Teh Manis Segar.',
      variants: ['Es Jeruk Peras', 'Es Teh Manis']
    }
  ];

  /* ------------------------------------------------------------------------
     2. PEKANBARU BRANCH DATA
     ------------------------------------------------------------------------ */
  const BRANCHES = {
    sukajadi: {
      title: 'Cabang Sukajadi (Ahmad Dahlan)',
      address: 'Jl. KH. Ahmad Dahlan No. 133H, Kampung Tengah, Kec. Sukajadi, Kota Pekanbaru',
      embedUrl: 'https://maps.google.com/maps?q=Jl.+KH.+Ahmad+Dahlan+No.133H,+Kampung+Tengah,+Sukajadi,+Pekanbaru&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mapsLink: 'https://www.google.com/maps/search/?api=1&query=Ayam+Luwenak+Jl.+KH.+Ahmad+Dahlan+No.133H+Pekanbaru',
      waText: 'Halo Ayam Luwenak Cabang Sukajadi (Ahmad Dahlan), saya ingin bertanya/memesan menu.'
    },
    gobah: {
      title: 'Cabang Gobah (Ronggowarsito)',
      address: 'Jl. Ronggowarsito, Suka Maju, Kec. Sail, Kota Pekanbaru',
      embedUrl: 'https://maps.google.com/maps?q=Jl.+Ronggowarsito,+Suka+Maju,+Sail,+Pekanbaru&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mapsLink: 'https://www.google.com/maps/search/?api=1&query=Ayam+Luwenak+Gobah+Jl.+Ronggowarsito+Pekanbaru',
      waText: 'Halo Ayam Luwenak Cabang Gobah (Ronggowarsito), saya ingin bertanya/memesan menu.'
    },
    paritindah: {
      title: 'Cabang Parit Indah (Bukit Raya)',
      address: 'Jl. Datuk Setia Maharaja No. 47E, Tangkerang Labuai, Kec. Bukit Raya, Kota Pekanbaru',
      embedUrl: 'https://maps.google.com/maps?q=Jl.+Datuk+Setia+Maharaja+No.47E,+Tangkerang+Labuai,+Bukit+Raya,+Pekanbaru&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mapsLink: 'https://www.google.com/maps/search/?api=1&query=Ayam+Luwenak+Jl.+Datuk+Setia+Maharaja+No.+47E+Pekanbaru',
      waText: 'Halo Ayam Luwenak Cabang Parit Indah, saya ingin bertanya/memesan menu.'
    }
  };

  /* ------------------------------------------------------------------------
     3. STATE & HELPERS
     ------------------------------------------------------------------------ */
  let activeCategory = 'all';
  let searchQuery = '';
  let selectedVariants = {};
  let cart = loadCart();

  function formatRupiah(num) {
    return 'Rp ' + Number(num).toLocaleString('id-ID');
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem('ayam_luwenak_cart');
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('ayam_luwenak_cart', JSON.stringify(cart));
    } catch (_) {
      // Ignore storage quota issues
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const toastEl = document.getElementById('toastNotification');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     4. LIVE WIB OPEN / CLOSED STATUS (09:30 - 20:45 WIB)
     ------------------------------------------------------------------------ */
  function updateOpenStatus() {
    const badge = document.getElementById('openStatusBadge');
    const text = document.getElementById('openStatusText');
    if (!badge || !text) return;

    try {
      const now = new Date();
      // Convert current time to Asia/Jakarta (WIB, UTC+7)
      const wibString = now.toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const [h, m] = wibString.split(':').map(Number);
      const minutesNow = h * 60 + m;
      const openMin = 9 * 60 + 30;  // 09:30
      const closeMin = 20 * 60 + 45; // 20:45

      if (minutesNow >= openMin && minutesNow <= closeMin) {
        badge.classList.remove('is-closed');
        text.textContent = 'Sedang Buka Sekarang • 09.30 – 20.45 WIB';
      } else {
        badge.classList.add('is-closed');
        text.textContent = 'Buka Setiap Hari Pukul 09.30 – 20.45 WIB (Pre-order WA Aktif)';
      }
    } catch (_) {
      text.textContent = 'Buka Setiap Hari • 09.30 – 20.45 WIB';
    }
  }

  /* ------------------------------------------------------------------------
     5. RENDER MENU GRID & FILTERING
     ------------------------------------------------------------------------ */
  function renderMenu() {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="menu-empty">
          <p>Menu dengan kata kunci <strong>"${searchQuery}"</strong> belum ditemukan. Coba kata kunci lain ya!</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const currentVar = item.variants
          ? selectedVariants[item.id] || item.variants[0]
          : null;

        const badgeHtml = item.badge
          ? `<span class="menu-card__badge ${
              item.badgeType === 'gold' ? 'menu-card__badge--gold' : ''
            }">${item.badge}</span>`
          : '';

        const variantsHtml = item.variants
          ? `<div class="menu-card__variants" role="group" aria-label="Pilih varian ${item.name}">
              ${item.variants
                .map(
                  (v) => `
                <button type="button" class="variant-chip ${
                  v === currentVar ? 'active' : ''
                }" data-item-id="${item.id}" data-variant="${v}">
                  ${v}
                </button>`
                )
                .join('')}
            </div>`
          : '';

        return `
          <article class="menu-card">
            <div class="menu-card__media">
              <img src="${item.image}" alt="${item.name}" class="menu-card__img" loading="lazy" />
              ${badgeHtml}
            </div>
            <div class="menu-card__body">
              <h3 class="menu-card__title">${item.name}</h3>
              <p class="menu-card__desc">${item.desc}</p>
              ${variantsHtml}
              <div class="menu-card__footer">
                <span class="menu-card__price">${formatRupiah(item.price)}</span>
                <button type="button" class="add-cart-btn" data-add-id="${item.id}">
                  <span>+ Pesan</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initMenuControls() {
    const tabs = document.querySelectorAll('.menu-tab');
    const searchInput = document.getElementById('menuSearchInput');
    const grid = document.getElementById('menuGrid');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activeCategory = tab.dataset.category || 'all';
        renderMenu();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderMenu();
      });
    }

    if (grid) {
      grid.addEventListener('click', (e) => {
        const variantBtn = e.target.closest('.variant-chip');
        if (variantBtn) {
          const itemId = variantBtn.dataset.itemId;
          const variant = variantBtn.dataset.variant;
          selectedVariants[itemId] = variant;
          renderMenu();
          return;
        }

        const addBtn = e.target.closest('[data-add-id]');
        if (addBtn) {
          const itemId = addBtn.dataset.addId;
          addToCart(itemId);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. CART & DIRECT WHATSAPP CHECKOUT
     ------------------------------------------------------------------------ */
  function addToCart(itemId) {
    const item = MENU_ITEMS.find((m) => m.id === itemId);
    if (!item) return;

    const variant = item.variants
      ? selectedVariants[item.id] || item.variants[0]
      : null;
    const cartKey = variant ? `${item.id}::${variant}` : item.id;

    const existing = cart.find((c) => c.key === cartKey);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key: cartKey,
        id: item.id,
        name: item.name,
        variant: variant,
        price: item.price,
        qty: 1
      });
    }

    saveCart();
    renderCartUI();
    showToast(`✓ ${item.name}${variant ? ' (' + variant + ')' : ''} ditambahkan`);
  }

  function updateCartQty(cartKey, delta) {
    const idx = cart.findIndex((c) => c.key === cartKey);
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCartUI();
  }

  function renderCartUI() {
    const countBadge = document.getElementById('cartCountBadge');
    const container = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotalAmount');
    const footerEl = document.getElementById('cartFooter');
    const mobileBar = document.getElementById('mobileCartBar');
    const mobileCount = document.getElementById('mobileCartCount');
    const mobileTotal = document.getElementById('mobileCartTotal');

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (countBadge) countBadge.textContent = String(totalQty);
    if (totalEl) totalEl.textContent = formatRupiah(totalPrice);
    if (mobileCount) mobileCount.textContent = String(totalQty);
    if (mobileTotal) mobileTotal.textContent = formatRupiah(totalPrice);

    if (mobileBar) {
      mobileBar.hidden = totalQty === 0;
    }

    if (!container) return;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-state">
          <span>🍗</span>
          <strong>Keranjang pesanan masih kosong</strong>
          <p>Yuk pilih Paket Ayam Presto Goreng, Bakar, atau Mendoan favoritmu dulu!</p>
        </div>
      `;
      if (footerEl) footerEl.style.display = 'none';
      return;
    }

    if (footerEl) footerEl.style.display = 'block';

    container.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <div class="cart-item__info">
            <strong>${item.name}</strong>
            ${
              item.variant
                ? `<span class="cart-item__variant">${item.variant}</span>`
                : ''
            }
            <span class="cart-item__price">${formatRupiah(item.price * item.qty)}</span>
          </div>
          <div class="cart-item__qty">
            <button type="button" class="qty-btn" data-cart-key="${item.key}" data-delta="-1" aria-label="Kurangi jumlah">−</button>
            <strong>${item.qty}</strong>
            <button type="button" class="qty-btn" data-cart-key="${item.key}" data-delta="1" aria-label="Tambah jumlah">+</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  function initCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    const openBtn = document.getElementById('cartToggleBtn');
    const mobileOpenBtn = document.getElementById('mobileCartOpenBtn');
    const closeBtn = document.getElementById('cartCloseBtn');
    const container = document.getElementById('cartItemsContainer');
    const checkoutBtn = document.getElementById('checkoutWaBtn');

    function openCart() {
      if (!drawer || !overlay) return;
      overlay.hidden = false;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }

    function closeCart() {
      if (!drawer || !overlay) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      setTimeout(() => {
        overlay.hidden = true;
      }, 280);
    }

    if (openBtn) openBtn.addEventListener('click', openCart);
    if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', openCart);
    if (closeBtn) closeBtn.addEventListener('click', closeCart);
    if (overlay) overlay.addEventListener('click', closeCart);

    if (container) {
      container.addEventListener('click', (e) => {
        const btn = e.target.closest('.qty-btn');
        if (!btn) return;
        updateCartQty(btn.dataset.cartKey, Number(btn.dataset.delta));
      });
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;

        const name = (document.getElementById('checkoutName')?.value || '').trim() || 'Pelanggan';
        const branch = document.getElementById('checkoutBranch')?.value || 'Cabang Pekanbaru';
        const method = document.getElementById('checkoutMethod')?.value || 'Ambil Sendiri';
        const notes = (document.getElementById('checkoutNotes')?.value || '').trim();

        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        const lines = [
          `Halo Admin *Ayam Luwenak Pekanbaru* 👋`,
          `Saya ingin memesan melalui Website:`,
          ``,
          `*Nama:* ${name}`,
          `*Outlet:* ${branch}`,
          `*Layanan:* ${method}`,
          ``,
          `*Detail Pesanan:*`
        ];

        cart.forEach((item, idx) => {
          const variantText = item.variant ? ` (${item.variant})` : '';
          lines.push(
            `${idx + 1}. ${item.name}${variantText} x${item.qty} — ${formatRupiah(
              item.price * item.qty
            )}`
          );
        });

        lines.push(``);
        lines.push(`*Total Estimasi:* ${formatRupiah(totalPrice)}`);
        if (notes) {
          lines.push(`*Catatan:* ${notes}`);
        }
        lines.push(``);
        lines.push(`Mohon konfirmasi ketersediaan pesanan saya ya. Terima kasih!`);

        const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. NASI KOTAK / CATERING CALCULATOR
     ------------------------------------------------------------------------ */
  function initCateringCalculator() {
    const pkgSelect = document.getElementById('cateringPackage');
    const qtySlider = document.getElementById('cateringQty');
    const qtyDisplay = document.getElementById('cateringQtyDisplay');
    const totalText = document.getElementById('cateringTotalText');
    const discountBadge = document.getElementById('cateringDiscountBadge');
    const dateInput = document.getElementById('cateringDate');
    const areaInput = document.getElementById('cateringArea');
    const orderBtn = document.getElementById('cateringOrderBtn');

    if (!pkgSelect || !qtySlider) return;

    // Default minimum date to tomorrow
    if (dateInput) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }

    function recalculate() {
      const [, priceStr] = pkgSelect.value.split('|');
      const unitPrice = Number(priceStr) || 36000;
      const qty = Number(qtySlider.value) || 30;

      let discountRate = 0;
      if (qty >= 100) {
        discountRate = 0.08;
      } else if (qty >= 50) {
        discountRate = 0.05;
      }

      const rawTotal = unitPrice * qty;
      const finalTotal = Math.round(rawTotal * (1 - discountRate));

      if (qtyDisplay) qtyDisplay.textContent = String(qty);
      if (totalText) totalText.textContent = formatRupiah(finalTotal);

      if (discountBadge) {
        if (discountRate > 0) {
          discountBadge.hidden = false;
          discountBadge.textContent = `Hemat ${Math.round(discountRate * 100)}%`;
        } else {
          discountBadge.hidden = true;
        }
      }

      return {
        pkgName: pkgSelect.value.split('|')[0],
        qty,
        finalTotal,
        discountRate
      };
    }

    pkgSelect.addEventListener('change', recalculate);
    qtySlider.addEventListener('input', recalculate);
    recalculate();

    if (orderBtn) {
      orderBtn.addEventListener('click', () => {
        const info = recalculate();
        const eventDate = dateInput?.value || '-';
        const area = (areaInput?.value || '').trim() || 'Pekanbaru';

        const msg = [
          `Halo Admin *Ayam Luwenak Pekanbaru* 👋`,
          `Saya tertarik konsultasi & booking *Paket Nasi Kotak / Acara*:`,
          ``,
          `• *Pilihan Paket:* ${info.pkgName}`,
          `• *Jumlah:* ${info.qty} Kotak`,
          `• *Tanggal Acara:* ${eventDate}`,
          `• *Area Pengantaran:* ${area}`,
          `• *Estimasi Budget:* ${formatRupiah(info.finalTotal)}${
            info.discountRate > 0
              ? ` (Termasuk estimasi diskon ${Math.round(info.discountRate * 100)}%)`
              : ''
          }`,
          ``,
          `Boleh minta info detail ketersediaan jadwal dan pilihan menunya? Terima kasih!`
        ].join('\n');

        window.open(
          `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,
          '_blank',
          'noopener,noreferrer'
        );
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. INTERACTIVE PEKANBARU BRANCH SWITCHER
     ------------------------------------------------------------------------ */
  function initBranchSwitcher() {
    const cards = document.querySelectorAll('.branch-card');
    const iframe = document.getElementById('branchMapIframe');
    const titleEl = document.getElementById('activeBranchTitle');
    const addrEl = document.getElementById('activeBranchAddress');
    const mapsLink = document.getElementById('activeBranchMapsLink');
    const waLink = document.getElementById('activeBranchWaLink');

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.dataset.branch;
        const data = BRANCHES[key];
        if (!data) return;

        cards.forEach((c) => c.classList.remove('active'));
        card.classList.add('active');

        if (iframe) iframe.src = data.embedUrl;
        if (titleEl) titleEl.textContent = data.title;
        if (addrEl) addrEl.textContent = data.address;
        if (mapsLink) mapsLink.href = data.mapsLink;
        if (waLink) {
          waLink.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(data.waText)}`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. NAVBAR, MOBILE MENU & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  function initNavigationAndScroll() {
    const navbar = document.getElementById('navbar');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const yearEl = document.getElementById('currentYear');

    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    window.addEventListener(
      'scroll',
      () => {
        if (navbar) {
          navbar.classList.toggle('is-scrolled', window.scrollY > 20);
        }
      },
      { passive: true }
    );

    if (mobileBtn && navMenu) {
      mobileBtn.addEventListener('click', () => {
        const open = navMenu.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', String(open));
      });

      navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('is-open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // IntersectionObserver for smooth scroll reveal
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    }
  }

  /* ------------------------------------------------------------------------
     INITIALIZE ALL MODULES
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    updateOpenStatus();
    renderMenu();
    initMenuControls();
    renderCartUI();
    initCartDrawer();
    initCateringCalculator();
    initBranchSwitcher();
    initNavigationAndScroll();
  });
})();
