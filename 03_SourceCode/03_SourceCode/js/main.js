/* ==========================================================================
   Nhóm 11 PORTFOLIO — DỮ LIỆU & LOGIC TƯƠNG TÁC (MAIN.JS)
   ==========================================================================
   [NOTE THAY ẢNH]:
   - Tất cả đường dẫn ảnh nằm trong biến `MEMBERS_DATA`, `HERO_SLIDES`,
     `PROJECTS_DATA` và `SERVICES_DATA` bên dưới.
   - Bạn có thể giữ nguyên tên file trong thư mục `assets/` và chép đè ảnh thật,
     hoặc sửa trực tiếp đường dẫn tại các dòng có ghi chú [NOTE THAY ẢNH].
   ========================================================================== */

const HERO_SLIDES = [
  {
    id: 1,
    // [NOTE THAY ẢNH]: Ảnh slide 1 trang chủ
    image: 'assets/hero-1.png',
    title: 'Portfolio UI/UX Độc Bản',
    subtitle: 'Thiết kế hệ thống giao diện tối giản & hiện đại'
  },
  {
    id: 2,
    // [NOTE THAY ẢNH]: Ảnh slide 2 trang chủ (đang dùng tạm ảnh sp1 của Sơn)
    image: 'assets/son-sp1.png',
    title: 'Design System & Bento Grid',
    subtitle: 'Chuẩn mực Figma Component & Prototype'
  },
  {
    id: 3,
    // [NOTE THAY ẢNH]: Ảnh slide 3 trang chủ (đang dùng tạm ảnh sp1 của Minh)
    image: 'assets/minh-sp1.png',
    title: 'Motion & 3D Visuals',
    subtitle: 'Hiệu ứng chuyển động & Render 3D chuyên sâu'
  }
];

const MEMBERS_DATA = [
  {
    id: 'son',
    name: 'Nguyễn Nam Sơn',
    studentId: 'N24DCPT116',
    role: 'UI/UX Designer & Motion Lead',
    // [NOTE THAY ẢNH]: Ảnh avatar của Nguyễn Nam Sơn
    avatar: 'assets/son-avatar.png',
    skills: ['Figma', 'After Effect'],
    bio: 'Chuyên thiết kế giao diện Web/App chuẩn hệ thống trên Figma và xây dựng micro-interaction mượt mà bằng After Effects. Tập trung vào trải nghiệm người dùng tối giản và tốc độ thao tác.',
    works: [
      {
        id: 'du-an-1',
        title: 'Tên Dự Án 1 — FinTech Dark UI',
        category: 'UI/UX Design',
        // [NOTE THAY ẢNH]: Ảnh sản phẩm 1 của Sơn
        image: 'assets/son-sp1.png'
      },
      {
        id: 'du-an-5',
        title: 'Tên Dự Án 5 — Portfolio Template v2',
        category: 'UI/UX Design',
        // [NOTE THAY ẢNH]: Ảnh sản phẩm 2 của Sơn (có thể đổi thành assets/son-sp2.png)
        image: 'assets/hero-1.png'
      }
    ]
  },
  {
    id: 'minh',
    name: 'Hoàng Nhật Minh',
    studentId: 'N24DCPT094',
    role: 'Visual Editor & Video Producer',
    // [NOTE THAY ẢNH]: Ảnh avatar của Hoàng Nhật Minh
    avatar: 'assets/minh-avatar.png',
    skills: ['Photoshop', 'Premiere'],
    bio: 'Phụ trách hậu kỳ video, chỉnh màu (Color Grading), cắt dựng TVC/Reel và xử lý ảnh Key Visual chất lượng cao cho các chiến dịch thương hiệu số.',
    works: [
      {
        id: 'du-an-2',
        title: 'Tên Dự Án 2 — Cinematic Brand Reel',
        category: 'Motion & Video',
        // [NOTE THAY ẢNH]: Ảnh sản phẩm 1 của Minh
        image: 'assets/minh-sp1.png'
      },
      {
        id: 'du-an-6',
        title: 'Tên Dự Án 6 — Social Campaign Visuals',
        category: '2D/3D Graphic',
        // [NOTE THAY ẢNH]: Ảnh sản phẩm 2 của Minh (có thể đổi thành assets/minh-sp2.png)
        image: 'assets/an-sp1.png'
      }
    ]
  },
  {
    id: 'an',
    name: 'Trần Nguyễn Thiên Ân',
    studentId: 'N24DCPT068',
    role: 'Brand Identity & Motion Artist',
    // [NOTE THAY ẢNH]: Ảnh avatar của Trần Nguyễn Thiên Ân
    avatar: 'assets/an-avatar.png',
    skills: ['Illustrator', 'After Effect'],
    bio: 'Đam mê xây dựng bộ nhận diện thương hiệu (Logo, Typography, Brand Guidelines) kết hợp minh họa vector và chuyển động 2D kể chuyện trực quan.',
    works: [
      {
        id: 'du-an-3',
        title: 'Tên Dự Án 3 — Monochrome Editorial',
        category: 'Brand Identity',
        // [NOTE THAY ẢNH]: Ảnh sản phẩm 1 của Ân
        image: 'assets/an-sp1.png'
      },
      {
        id: 'du-an-7',
        title: 'Tên Dự Án 7 — Kinetic Type Intro',
        category: 'Motion & Video',
        // [NOTE THAY ẢNH]: Ảnh sản phẩm 2 của Ân (có thể đổi thành assets/an-sp2.png)
        image: 'assets/minh-sp1.png'
      }
    ]
  },
  {
    id: 'bao',
    name: 'Hoàng Công Bảo',
    studentId: 'N24DCPT072',
    role: '3D Artist & Product Designer',
    // [NOTE THAY ẢNH]: Ảnh avatar của Hoàng Công Bảo
    avatar: 'assets/bao-avatar.png',
    skills: ['Blender', 'Figma'],
    bio: 'Kết hợp tư duy sản phẩm trên Figma với khả năng dựng hình, ánh sáng và render vật thể 3D bằng Blender để tạo nên những trang portfolio có chiều sâu thị giác.',
    works: [
      {
        id: 'du-an-4',
        title: 'Tên Dự Án 4 — 3D Abstract Identity',
        category: '2D/3D Graphic',
        // [NOTE THAY ẢNH]: Ảnh sản phẩm 1 của Bảo
        image: 'assets/bao-sp1.png'
      },
      {
        id: 'du-an-8',
        title: 'Tên Dự Án 8 — Interactive Studio Web',
        category: 'UI/UX Design',
        // [NOTE THAY ẢNH]: Ảnh sản phẩm 2 của Bảo (có thể đổi thành assets/bao-sp2.png)
        image: 'assets/son-sp1.png'
      }
    ]
  }
];

const PROJECTS_DATA = [
  {
    id: 'du-an-1',
    title: 'Tên Dự Án 1',
    type: 'UI/UX Design',
    memberId: 'son',
    memberName: 'Nguyễn Nam Sơn',
    // [NOTE THAY ẢNH]: Ảnh dự án 1 (đang dùng ảnh sp1 của Sơn)
    image: 'assets/son-sp1.png',
    description: 'Thiết kế hệ thống giao diện ứng dụng quản lý tài chính cá nhân theo phong cách Dark Mode Bento Grid, tối ưu thao tác một tay và trực quan hóa dữ liệu chi tiêu theo thời gian thực.',
    highlight: 'Điểm nhấn: 98/100 điểm Usability Test',
    courseType: 'Đồ án môn học',
    timeline: '2026 • 3 tuần',
    tools: ['Figma', 'Wireframe', 'UI Kit']
  },
  {
    id: 'du-an-2',
    title: 'Tên Dự Án 2',
    type: 'Motion & Video',
    memberId: 'minh',
    memberName: 'Hoàng Nhật Minh',
    // [NOTE THAY ẢNH]: Ảnh dự án 2 (đang dùng ảnh sp1 của Minh)
    image: 'assets/minh-sp1.png',
    description: 'Video giới thiệu sản phẩm công nghệ kết hợp kỹ thuật cắt dựng nhịp độ nhanh, chỉnh màu điện ảnh và thiết kế âm thanh (SFX) đồng bộ từng khung hình.',
    highlight: 'Điểm nhấn: 60fps 4K Master',
    courseType: 'Sản phẩm thương mại',
    timeline: '2026 • 2 tuần',
    tools: ['Premiere', 'Photoshop', 'Color Grading']
  },
  {
    id: 'du-an-3',
    title: 'Tên Dự Án 3',
    type: 'Brand Identity',
    memberId: 'an',
    memberName: 'Trần Nguyễn Thiên Ân',
    // [NOTE THAY ẢNH]: Ảnh dự án 3 (đang dùng ảnh sp1 của Ân)
    image: 'assets/an-sp1.png',
    description: 'Xây dựng bộ nhận diện thương hiệu tạp chí nghệ thuật đương đại với lưới bố cục bất đối xứng, hệ thống typography tương phản cao và ấn phẩm in ấn chuẩn CMYK.',
    highlight: 'Điểm nhấn: Trọn bộ 24 trang Brandbook',
    courseType: 'Đồ án môn học',
    timeline: '2026 • 4 tuần',
    tools: ['Illustrator', 'InDesign', 'Typography']
  },
  {
    id: 'du-an-4',
    title: 'Tên Dự Án 4',
    type: '2D/3D Graphic',
    memberId: 'bao',
    memberName: 'Hoàng Công Bảo',
    // [NOTE THAY ẢNH]: Ảnh dự án 4 (đang dùng ảnh sp1 của Bảo)
    image: 'assets/bao-sp1.png',
    description: 'Bộ tác phẩm điêu khắc hình học trừu tượng 3D render bằng Cycles trên Blender, ứng dụng cho key visual triển lãm thiết kế tối giản.',
    highlight: 'Điểm nhấn: Render 4K PBR Material',
    courseType: 'Đồ án môn học',
    timeline: '2026 • 3 tuần',
    tools: ['Blender', 'Figma', '3D Lighting']
  },
  {
    id: 'du-an-5',
    title: 'Tên Dự Án 5',
    type: 'UI/UX Design',
    memberId: 'son',
    memberName: 'Nguyễn Nam Sơn',
    // [NOTE THAY ẢNH]: Ảnh dự án 5
    image: 'assets/hero-1.png',
    description: 'Mẫu Portfolio Template đa trang dành cho nhà thiết kế tự do, tích hợp hiệu ứng chuyển cảnh mượt mà và cấu trúc component dễ tùy biến.',
    highlight: 'Điểm nhấn: Responsive 3 Breakpoints',
    courseType: 'Template dựng sẵn',
    timeline: '2026 • 2 tuần',
    tools: ['Figma', 'Auto Layout', 'Prototype']
  },
  {
    id: 'du-an-6',
    title: 'Tên Dự Án 6',
    type: '2D/3D Graphic',
    memberId: 'minh',
    memberName: 'Hoàng Nhật Minh',
    // [NOTE THAY ẢNH]: Ảnh dự án 6
    image: 'assets/an-sp1.png',
    description: 'Chuỗi poster và banner truyền thông đa nền tảng với bố cục thị giác mạnh, xử lý ánh sáng và retouch sản phẩm sắc nét.',
    highlight: 'Điểm nhấn: Bộ 12 KV đa kích thước',
    courseType: 'Dự án nhóm',
    timeline: '2026 • 10 ngày',
    tools: ['Photoshop', 'Retouch', 'Key Visual']
  },
  {
    id: 'du-an-7',
    title: 'Tên Dự Án 7',
    type: 'Motion & Video',
    memberId: 'an',
    memberName: 'Trần Nguyễn Thiên Ân',
    // [NOTE THAY ẢNH]: Ảnh dự án 7
    image: 'assets/minh-sp1.png',
    description: 'Intro & Logo Animation phong cách Kinetic Typography kết hợp chuyển động hình khối mượt mà bằng biểu thức (Expressions) trong After Effects.',
    highlight: 'Điểm nhấn: Modular Template AE',
    courseType: 'Đồ án môn học',
    timeline: '2026 • 2 tuần',
    tools: ['After Effect', 'Illustrator', 'Motion']
  },
  {
    id: 'du-an-8',
    title: 'Tên Dự Án 8',
    type: 'UI/UX Design',
    memberId: 'bao',
    memberName: 'Hoàng Công Bảo',
    // [NOTE THAY ẢNH]: Ảnh dự án 8
    image: 'assets/bao-sp1.png',
    description: 'Giao diện website giới thiệu studio sáng tạo kết hợp tương tác 3D nhẹ, tập trung vào trải nghiệm kể chuyện thương hiệu.',
    highlight: 'Điểm nhấn: Thiết kế đạt 9.5/10 môn Web',
    courseType: 'Đồ án môn học',
    timeline: '2026 • 3 tuần',
    tools: ['Figma', 'Blender', 'Wireframe']
  }
];

const SERVICES_DATA = [
  {
    title: 'UI/UX Design',
    price: 'Từ 6 tr',
    unit: '/ dự án',
    // [NOTE THAY ẢNH]: Ảnh minh họa dịch vụ UI/UX
    image: 'assets/son-sp1.png',
    features: [
      'Nghiên cứu UX & Wireframe chi tiết',
      'Thiết kế UI Web/App chuẩn Figma',
      'Interactive Prototype & UI Kit'
    ]
  },
  {
    title: 'Brand Identity',
    price: 'Từ 3 tr',
    unit: '/ gói',
    // [NOTE THAY ẢNH]: Ảnh minh họa dịch vụ Brand Identity
    image: 'assets/an-sp1.png',
    features: [
      'Thiết kế Logo & Ý tưởng cốt lõi',
      'Hệ thống màu, Font & Guidelines',
      'Bộ ấn phẩm văn phòng & Social'
    ]
  },
  {
    title: '2D/3D Graphic',
    price: 'Từ 4 tr',
    unit: '/ dự án',
    // [NOTE THAY ẢNH]: Ảnh minh họa dịch vụ 2D/3D Graphic
    image: 'assets/bao-sp1.png',
    features: [
      'Key Visual, Poster & Banner',
      'Minh họa 2D & Render 3D vật thể',
      'Bàn giao file gốc chuẩn in ấn'
    ]
  },
  {
    title: 'Motion & Video',
    price: 'Từ 5 tr',
    unit: '/ video',
    // [NOTE THAY ẢNH]: Ảnh minh họa dịch vụ Motion & Video
    image: 'assets/minh-sp1.png',
    features: [
      'Logo Animation & Intro/Outro',
      'Motion Graphics quảng cáo 2D/3D',
      'Dựng phim, Color Grading & SFX'
    ]
  }
];

/* ==========================================================================
   HELPER FUNCTIONS (TOAST, BACK NAVIGATION, MOBILE MENU)
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function goBackOr(fallbackUrl) {
  if (window.history.length > 1 && document.referrer) {
    window.history.back();
  } else {
    window.location.href = fallbackUrl;
  }
}

function setupCommonHeader() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
  }

  document.querySelectorAll('.nav-item').forEach((item) => {
    const dropdown = item.querySelector('.nav-dropdown');
    if (!dropdown) return;
    item.addEventListener('mouseenter', () => {
      document.querySelectorAll('.nav-item.dropdown-open').forEach((el) => {
        if (el !== item) el.classList.remove('dropdown-open');
      });
      item.classList.add('dropdown-open');
    });
    item.addEventListener('mouseleave', () => {
      item.classList.remove('dropdown-open');
    });
    dropdown.querySelectorAll('.dropdown-link').forEach((link) => {
      link.addEventListener('click', () => item.classList.remove('dropdown-open'));
    });
  });

  document.querySelectorAll('.social-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.getAttribute('data-social') || 'Liên kết';
      if (label === 'Share') {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).catch(() => {});
        }
        showToast('Đã sao chép đường dẫn trang!');
      } else {
        showToast(`Đã mở kênh ${label} của nhóm!`);
      }
    });
  });
}

/* ==========================================================================
   PAGE: INDEX.HTML (HERO CAROUSEL + SERVICES)
   ========================================================================== */
function initIndexPage() {
  const track = document.getElementById('hero-carousel-track');
  const dotsWrap = document.getElementById('hero-carousel-dots');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  const servicesGrid = document.getElementById('services-grid');

  if (track && dotsWrap) {
    let current = 0;
    track.innerHTML = HERO_SLIDES.map((slide) => `
      <div class="carousel-slide">
        <img src="${slide.image}" alt="${slide.title}">
        <div class="carousel-slide-caption">
          <div>
            <div style="font-weight:700;font-size:1rem;">${slide.title}</div>
            <div style="font-size:0.82rem;color:#a1a1aa;">${slide.subtitle}</div>
          </div>
        </div>
      </div>
    `).join('');

    dotsWrap.innerHTML = HERO_SLIDES.map((_, idx) => `
      <button class="carousel-dot ${idx === 0 ? 'active' : ''}" aria-label="Slide ${idx + 1}" data-idx="${idx}"></button>
    `).join('');

    const updateSlide = (idx) => {
      current = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    };

    prevBtn?.addEventListener('click', () => updateSlide(current - 1));
    nextBtn?.addEventListener('click', () => updateSlide(current + 1));
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) updateSlide(diff > 0 ? current + 1 : current - 1);
    }, { passive: true });
    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot) => {
      dot.addEventListener('click', () => updateSlide(Number(dot.dataset.idx)));
    });
  }

  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES_DATA.map((srv) => `
      <article class="service-card">
        <h3 class="service-card-title">${srv.title}</h3>
        <div class="service-thumb">
          <img src="${srv.image}" alt="${srv.title}">
        </div>
        <div class="service-price">${srv.price} <span>${srv.unit}</span></div>
        <ul class="service-features">
          ${srv.features.map((f) => `<li>${f}</li>`).join('')}
        </ul>
        <a href="contact.html?service=${encodeURIComponent(srv.title)}" class="btn-outline-pill service-card-btn">
          Liên hệ →
        </a>
      </article>
    `).join('');
  }

  const homeView = document.getElementById('home-view');
  const servicesView = document.getElementById('dich-vu');
  const navHome = document.getElementById('nav-home-link');
  const navServices = document.getElementById('nav-services-link');
  const mainNav = document.getElementById('main-nav');

  function toggleHomeServices(showServices) {
    if (!homeView || !servicesView) return;
    homeView.style.display = showServices ? 'none' : 'grid';
    servicesView.style.display = showServices ? 'block' : 'none';
    navHome?.classList.toggle('active', !showServices);
    navServices?.classList.toggle('active', showServices);
    mainNav?.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navServices?.addEventListener('click', (e) => {
    e.preventDefault();
    window.history.pushState({ view: 'services' }, '', '#dich-vu');
    toggleHomeServices(true);
  });

  navHome?.addEventListener('click', (e) => {
    if (window.location.hash === '#dich-vu') {
      e.preventDefault();
      window.history.pushState({ view: 'home' }, '', 'index.html');
      toggleHomeServices(false);
    }
  });

  document.getElementById('services-back-btn')?.addEventListener('click', () => {
    window.history.pushState({ view: 'home' }, '', 'index.html');
    toggleHomeServices(false);
  });

  window.addEventListener('hashchange', () => {
    toggleHomeServices(window.location.hash === '#dich-vu');
  });

  if (window.location.hash === '#dich-vu') {
    toggleHomeServices(true);
  }
}

/* ==========================================================================
   PAGE: ABOUT.HTML (4 GRID CARDS -> CLICK TO OPEN MEMBER DETAIL + BACK)
   ========================================================================== */
function initAboutPage() {
  const gridView = document.getElementById('members-grid-view');
  const detailView = document.getElementById('member-detail-view');
  const gridEl = document.getElementById('members-grid');
  if (!gridView || !detailView || !gridEl) return;

  const followedMap = {};

  function renderGrid() {
    gridEl.innerHTML = MEMBERS_DATA.map((m) => `
      <article class="member-card" data-member="${m.id}">
        <div class="member-card-img">
          <img src="${m.avatar}" alt="${m.name}">
        </div>
        <h2 class="member-name">${m.name}</h2>
        <div class="member-id">${m.studentId}</div>
        <div class="member-tags">
          ${m.skills.map((s) => `<span class="tag-badge">${s}</span>`).join('')}
        </div>
        <button class="member-card-btn" type="button">
          Xem thông tin →
        </button>
      </article>
    `).join('');

    gridEl.querySelectorAll('.member-card').forEach((card) => {
      card.addEventListener('click', () => {
        openMemberDetail(card.dataset.member, true);
      });
    });
  }

  function openMemberDetail(memberId, pushUrl = false) {
    const member = MEMBERS_DATA.find((m) => m.id === memberId) || MEMBERS_DATA[0];
    if (pushUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set('member', member.id);
      window.history.pushState({ memberId: member.id }, '', url);
    }

    gridView.style.display = 'none';
    detailView.style.display = 'block';

    const isFollowing = !!followedMap[member.id];
    detailView.innerHTML = `
      <div class="member-detail-topbar">
        <button type="button" class="btn-back" id="member-back-btn">
          ← Quay lại danh sách thành viên
        </button>
        <div class="breadcrumb-text">THÀNH VIÊN / ${member.name}</div>
      </div>

      <div class="member-detail-layout">
        <aside class="member-profile-sidebar">
          <div class="member-avatar-lg">
            <img src="${member.avatar}" alt="${member.name}">
          </div>
          <h1 class="member-detail-name">${member.name}</h1>
          <div class="member-detail-role">${member.studentId} • ${member.role}</div>

          <div class="member-action-stack">
            <button type="button" class="btn-follow ${isFollowing ? 'following' : ''}" id="btn-follow-member">
              ${isFollowing ? '✓ Đang theo dõi' : '⊕ Theo dõi'}
            </button>
            <a href="contact.html?member=${encodeURIComponent(member.name)}" class="btn-message">
              ✉ Nhắn tin
            </a>
          </div>

          <div class="member-tags" style="justify-content:center;margin-bottom:16px;">
            ${member.skills.map((s) => `<span class="tag-badge">${s}</span>`).join('')}
          </div>

          <p class="member-bio">${member.bio}</p>
        </aside>

        <section>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
            <h2 style="font-size:1.25rem;font-weight:700;">Sản phẩm tiêu biểu của ${member.name.split(' ').pop()}</h2>
            <a href="detail.html?member=${encodeURIComponent(member.name)}" class="btn-outline-pill" style="padding:7px 14px;font-size:0.82rem;">
              Xem tất cả dự án →
            </a>
          </div>
          <div class="member-works-grid">
            ${member.works.map((w) => `
              <a href="detail.html?project=${w.id}" class="work-card">
                <div class="work-card-thumb">
                  <img src="${w.image}" alt="${w.title}">
                </div>
                <div class="work-card-body">
                  <div class="work-card-title">${w.title}</div>
                  <div class="work-card-meta">${w.category} • Bấm để xem chi tiết</div>
                </div>
              </a>
            `).join('')}
          </div>
        </section>
      </div>
    `;

    document.getElementById('member-back-btn')?.addEventListener('click', () => {
      closeMemberDetail(true);
    });

    document.getElementById('btn-follow-member')?.addEventListener('click', (e) => {
      followedMap[member.id] = !followedMap[member.id];
      const active = followedMap[member.id];
      e.currentTarget.classList.toggle('following', active);
      e.currentTarget.textContent = active ? '✓ Đang theo dõi' : '⊕ Theo dõi';
      showToast(active ? `Đã theo dõi ${member.name}` : `Đã bỏ theo dõi ${member.name}`);
    });
  }

  function closeMemberDetail(pushUrl = false) {
    if (pushUrl) {
      const url = new URL(window.location.href);
      url.searchParams.delete('member');
      window.history.pushState({}, '', url);
    }
    detailView.style.display = 'none';
    gridView.style.display = 'block';
  }

  window.addEventListener('popstate', () => {
    const params = new URLSearchParams(window.location.search);
    const m = params.get('member');
    if (m) openMemberDetail(m, false);
    else closeMemberDetail(false);
  });

  renderGrid();
  const initialMember = new URLSearchParams(window.location.search).get('member');
  if (initialMember) {
    openMemberDetail(initialMember, false);
  }
}

/* ==========================================================================
   PAGE: DETAIL.HTML (DỰ ÁN CỦA NHÓM + FILTER + CHI TIẾT DỰ ÁN MODAL)
   ========================================================================== */
function initDetailPage() {
  const filterWrap = document.getElementById('project-filters');
  const gridWrap = document.getElementById('projects-grid');
  const modalBackdrop = document.getElementById('project-modal-backdrop');
  if (!filterWrap || !gridWrap || !modalBackdrop) return;

  const filterNames = ['Tất cả', ...MEMBERS_DATA.map((m) => m.name)];
  let activeFilter = new URLSearchParams(window.location.search).get('member') || 'Tất cả';
  if (!filterNames.includes(activeFilter)) activeFilter = 'Tất cả';
  let currentProjectIndex = 0;

  function renderFilters() {
    filterWrap.innerHTML = filterNames.map((name) => `
      <button type="button" class="filter-pill ${name === activeFilter ? 'active' : ''}" data-filter="${name}">
        ${name}
      </button>
    `).join('');

    filterWrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    if (activeFilter === 'Tất cả') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.memberName === activeFilter);
  }

  function renderProjects() {
    const list = getFilteredProjects();
    gridWrap.innerHTML = list.map((p) => `
      <article class="project-card" data-id="${p.id}">
        <div class="project-thumb">
          <img src="${p.image}" alt="${p.title}">
        </div>
        <h3 class="project-title">${p.title}</h3>
        <div class="project-subtitle">${p.memberName} • ${p.type}</div>
      </article>
    `).join('');

    gridWrap.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => {
        openProjectModal(card.dataset.id);
      });
    });
  }

  function openProjectModal(projectId) {
    const idx = PROJECTS_DATA.findIndex((p) => p.id === projectId);
    currentProjectIndex = idx >= 0 ? idx : 0;
    const p = PROJECTS_DATA[currentProjectIndex];

    const modalBody = document.getElementById('project-modal-content');
    modalBody.innerHTML = `
      <div class="modal-header-bar">
        <div class="breadcrumb-text">DỰ ÁN CỦA NHÓM / CHI TIẾT DỰ ÁN</div>
        <div style="display:flex;align-items:center;gap:10px;">
          <button type="button" class="btn-back" id="modal-back-btn">← Quay lại</button>
          <button type="button" class="modal-close-btn" id="modal-close-x" aria-label="Đóng">✕</button>
        </div>
      </div>

      <div class="modal-grid">
        <div>
          <div class="modal-img-wrap">
            <img src="${p.image}" alt="${p.title}">
          </div>
          <h2 style="font-size:1.3rem;font-weight:800;margin-bottom:4px;">${p.title}</h2>
          <div style="font-size:0.88rem;color:#a1a1aa;">${p.memberName} • ${p.type}</div>
        </div>

        <div>
          <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:10px;">Giới thiệu dự án</h3>
          <p style="font-size:0.92rem;color:#d4d4d8;line-height:1.7;">${p.description}</p>

          <div class="highlight-badge">★ ${p.highlight}</div>

          <div class="meta-grid-2x2">
            <div>
              <div class="meta-label">Thành viên thực hiện</div>
              <div class="meta-value">${p.memberName}</div>
            </div>
            <div>
              <div class="meta-label">Loại dự án</div>
              <div class="meta-value">${p.type}</div>
            </div>
            <div>
              <div class="meta-label">Loại Dự án / Môn học</div>
              <div class="meta-value">${p.courseType}</div>
            </div>
            <div>
              <div class="meta-label">Năm / Thời gian làm</div>
              <div class="meta-value">${p.timeline}</div>
            </div>
          </div>

          <div class="meta-label" style="margin-bottom:8px;">Công cụ & kỹ năng</div>
          <div class="member-tags" style="margin-bottom:8px;">
            ${p.tools.map((t) => `<span class="tag-badge">${t}</span>`).join('')}
          </div>

          <div class="modal-nav-footer">
            <button type="button" class="btn-outline-pill" id="modal-prev-project">← Dự án trước</button>
            <button type="button" class="btn-outline-pill" id="modal-next-project">Dự án sau →</button>
          </div>
        </div>
      </div>
    `;

    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';

    document.getElementById('modal-close-x')?.addEventListener('click', closeModal);
    document.getElementById('modal-back-btn')?.addEventListener('click', closeModal);
    document.getElementById('modal-prev-project')?.addEventListener('click', () => {
      const prevIdx = (currentProjectIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
      openProjectModal(PROJECTS_DATA[prevIdx].id);
    });
    document.getElementById('modal-next-project')?.addEventListener('click', () => {
      const nextIdx = (currentProjectIndex + 1) % PROJECTS_DATA.length;
      openProjectModal(PROJECTS_DATA[nextIdx].id);
    });
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  renderFilters();
  renderProjects();

  const initialProject = new URLSearchParams(window.location.search).get('project');
  if (initialProject) {
    openProjectModal(initialProject);
  }
}

/* ==========================================================================
   PAGE: CONTACT.HTML (FORM + COPY + LEAFLET MAP)
   ========================================================================== */
function initContactPage() {
  const form = document.getElementById('contact-form');
  const serviceSelect = document.getElementById('contact-service');
  const messageInput = document.getElementById('contact-message');

  const params = new URLSearchParams(window.location.search);
  const preService = params.get('service');
  const preMember = params.get('member');

  if (serviceSelect && preService) {
    serviceSelect.value = preService;
  }
  if (messageInput && preMember) {
    messageInput.value = `Xin chào ${preMember}, tôi muốn trao đổi về một dự án thiết kế...`;
  }

  document.querySelectorAll('.contact-info-pill[data-copy]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const val = pill.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      showToast(`Đã sao chép: ${val}`);
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name')?.value.trim();
    const email = document.getElementById('contact-email')?.value.trim();
    if (!name || !email) {
      showToast('Vui lòng nhập đầy đủ Tên và Email!');
      return;
    }
    showToast('Đã gửi lời nhắn thành công! Nhóm sẽ phản hồi sớm nhất.');
    form.reset();
  });

  const mapEl = document.getElementById('contact-map');
  if (mapEl && window.L) {
    const coords = [10.7769, 106.7009];
    const map = L.map('contact-map', { zoomControl: true }).setView(coords, 14);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri',
      maxZoom: 18
    }).addTo(map);
    L.marker(coords).addTo(map).bindPopup('<b>Nhóm 11 Studio</b><br>TP. Hồ Chí Minh').openPopup();
  }
}

/* ==========================================================================
   BOOTSTRAP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  setupCommonHeader();
  const page = document.body.dataset.page;
  if (page === 'index') initIndexPage();
  if (page === 'about') initAboutPage();
  if (page === 'detail') initDetailPage();
  if (page === 'contact') initContactPage();
});
