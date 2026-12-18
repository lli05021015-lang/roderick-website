// 移动端菜单切换
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// 中英文切换
const i18n = {
  zh: {
    nav_host: 'UV-1500 主机',
    nav_uv: 'UV 固化系统',
    nav_vehicle: '整车涂装',
    nav_cases: '施工实景',
    nav_news: '行业新闻',
    nav_contact: '联系我们',
    hero_badge: '<span class="badge-dot"></span> UV-CIPP 非开挖修复装备专家',
    hero_title: '重塑地下管网未来<br /><span class="text-yellow">RODERICK</span> 光固化智能装备',
    hero_sub: '常州罗德里克智能装备有限公司，集研发、制造、整车集成于一体，打造高可靠性 UV-1500 紫外线光固化主机与特种工程修复车，为城市地下管网提供高效、环保的非开挖修复解决方案。',
    hero_cta1: '探索 UV-1500 主机',
    hero_cta2: '查看 UV 固化系统',
    stat1_num: 'UV-1500',
    stat1_lbl: '自主工业设计光固化主机',
    stat2_num: 'UV 系统',
    stat2_lbl: '高能效紫外线灯架与控制',
    stat3_num: '整车集成',
    stat3_lbl: '工程黄高辨识度工业涂装',
    stat4_num: '全天候',
    stat4_lbl: '市政管网实战案例验证',
    host_title: 'UV-1500 紫外线光固化主机',
    host_desc: '专为严苛地下管网工况打造，融合高强度工业美学与模块化智能控制，实现稳定高效的 UV-CIPP 固化作业。',
    zoom_hint: '点击查看大图',
    host_hl_title: 'UV-1500 主机工业设计亮点',
    host_hl1: '<strong>工程级防护涂装：</strong>高强度工业涂装与警示标识设计，具备优异的耐候性与现场辨识度。',
    host_hl2: '<strong>模块化紧凑布局：</strong>合理规划电缆卷盘、控制终端与散热风道，适配多种特种工程车厢体。',
    host_hl3: '<strong>智能精准控制：</strong>集成实时监控与参数调节系统，保障紫外线固化过程均匀、可控。',
    uv_title: 'UV 固化系统与核心组件',
    uv_desc: '高穿透力紫外线灯架、精准测温与实时影像监控系统协同工作，确保管网内衬材料快速、均匀固化。',
    uv_vid_cap: 'UV 固化系统作业演示',
    veh_title: '特种工程车实景展示',
    veh_desc: '高辨识度工程黄实车涂装，每一台交付车辆都是移动的 RODERICK 品牌名片。',
    cases_vid_title: '现场施工视频',
    cases_img_title: '现场施工图集',
    news_title: '非开挖行业动态与前沿资讯',
    news_desc: '聚焦城市地下管网更新政策、UV-CIPP 光固化技术创新与智慧运维趋势。',
    n1_tag: '政策趋势',
    n1_title: '城市地下管网更新改造加速，UV-CIPP 非开挖修复迎万亿级市场',
    n1_desc: '随着国家“城市生命线”安全工程与雨污分流改造持续推进，不封路、少开挖、绿色环保的紫外线光固化（UV-CIPP）原位固化技术在市政排水管网升级中渗透率大幅提升。',
    n2_tag: '装备升级',
    n2_title: '大功率紫外线光固化主机与特种工程车加速国产化与智能化',
    n2_desc: '国内装备制造企业在高效 UV 灯架、智能控温及整车集成领域取得显著突破，在保障固化质量与环保指标的同时，有效降低了市政管网修复的综合施工成本。',
    n3_tag: '智慧运维',
    n3_title: 'UV-CIPP 与 CCTV 检测协同，推动管网全生命周期健康管理',
    n3_desc: '越来越多非开挖工程将 UV-CIPP 修复与 CCTV 管道检测、声呐探测及智能传感相结合，实现施工前后精准病害识别与全流程质量追溯。',
    news_more: '查看详情 →',
    cases_title: '施工现场实景与影像记录',
    cases_desc: '深入市政管网一线，以稳定高效的 UV-CIPP 光固化设备护航城市地下生命线。',
    vid1_cap: '施工现场实景记录 01',
    vid2_cap: '施工现场实景记录 02',
    dy_badge: '抖音官方认证',
    dy_id_lbl: '抖音号：',
    contact_title: '开启高效非开挖修复合作',
    contact_desc: '无论您需要 UV-1500 光固化主机采购、整车定制涂装，还是 UV-CIPP 施工技术支持，欢迎随时与我们联系。',
    c_phone: '联系电话',
    c_email: '电子邮箱',
    c_comp: '公司名称',
    c_comp_val: '常州罗德里克智能装备有限公司',
    c_addr: '注册地址',
    c_addr_val: '江苏省武进经发区稻香路68号二号办公楼(1-05室)',
    form_title: '快速咨询通道',
    form_name: '您的称呼 / 公司',
    form_phone: '联系电话',
    form_msg: '咨询需求',
    form_btn: '发送邮件咨询'
  },
  en: {
    nav_host: 'UV-1500 Host',
    nav_uv: 'UV System',
    nav_vehicle: 'Vehicle Livery',
    nav_cases: 'Field Cases',
    nav_news: 'News',
    nav_contact: 'Contact',
    hero_badge: '<span class="badge-dot"></span> UV-CIPP Trenchless Rehabilitation Specialist',
    hero_title: 'Reshaping Underground Pipelines<br /><span class="text-yellow">RODERICK</span> UV-CIPP Equipment',
    hero_sub: 'Changzhou Roderick Intelligent Equipment Co., Ltd. integrates R&D, manufacturing, and vehicle integration, delivering reliable UV-1500 curing systems and specialized engineering vehicles for trenchless pipeline rehabilitation.',
    hero_cta1: 'Explore UV-1500 Host',
    hero_cta2: 'View UV System',
    stat1_num: 'UV-1500',
    stat1_lbl: 'In-House Industrial UV Curing Host',
    stat2_num: 'UV System',
    stat2_lbl: 'High-Output UV Light Train & Control',
    stat3_num: 'Turnkey',
    stat3_lbl: 'High-Visibility Engineering Yellow Livery',
    stat4_num: 'All-Weather',
    stat4_lbl: 'Proven Municipal Pipeline Operations',
    host_title: 'UV-1500 UV Curing Host Machine',
    host_desc: 'Engineered for demanding underground pipeline environments, combining rugged industrial aesthetics with modular smart control for stable UV-CIPP curing.',
    zoom_hint: 'Click to zoom',
    host_hl_title: 'UV-1500 Industrial Design Highlights',
    host_hl1: '<strong>Industrial-Grade Coating:</strong> Durable finish and safety markings for superior weather resistance and site visibility.',
    host_hl2: '<strong>Modular Compact Layout:</strong> Optimized cable reel, control console, and cooling channels for specialized vehicle bodies.',
    host_hl3: '<strong>Smart Precision Control:</strong> Real-time monitoring and parameter adjustment ensure uniform, reliable UV curing.',
    uv_title: 'UV Curing System & Core Components',
    uv_desc: 'High-penetration UV light trains, precision temperature sensors, and real-time CCTV monitoring work together for fast, uniform curing.',
    uv_vid_cap: 'UV Curing System Operation Demo',
    veh_title: 'Engineering Vehicle Real Shots',
    veh_desc: 'High-visibility engineering yellow livery — every delivered vehicle is a mobile RODERICK flagship.',
    cases_vid_title: 'On-Site Construction Videos',
    cases_img_title: 'On-Site Photo Gallery',
    news_title: 'Trenchless Industry News & Insights',
    news_desc: 'Tracking urban pipeline renewal policies, UV-CIPP curing innovations, and smart maintenance trends.',
    n1_tag: 'Policy & Market',
    n1_title: 'Urban Pipeline Renewal Accelerates, Driving Rapid UV-CIPP Adoption',
    n1_desc: 'With ongoing national urban lifeline safety initiatives, trenchless UV-CIPP rehabilitation is rapidly expanding thanks to zero road closures and eco-friendly curing.',
    n2_tag: 'Equipment',
    n2_title: 'High-Power UV Curing Hosts & Specialized Vehicles Advance in Intelligence',
    n2_desc: 'Breakthroughs in high-output UV light trains, smart temperature control, and vehicle integration are boosting curing reliability while lowering project costs.',
    n3_tag: 'Smart O&M',
    n3_title: 'Combining UV-CIPP with CCTV Inspection for Full-Lifecycle Pipeline Health',
    n3_desc: 'Leading trenchless projects integrate UV-CIPP curing with CCTV and sonar inspection for accurate defect diagnosis and end-to-end quality traceability.',
    news_more: 'Read More →',
    cases_title: 'On-Site Construction & Video Records',
    cases_desc: 'Operating on the front lines of municipal pipelines with reliable UV-CIPP curing equipment.',
    vid1_cap: 'On-Site Construction Record 01',
    vid2_cap: 'On-Site Construction Record 02',
    dy_badge: 'Official TikTok',
    dy_id_lbl: 'TikTok ID: ',
    contact_title: 'Start Your Trenchless Partnership',
    contact_desc: 'Contact us for UV-1500 host procurement, custom vehicle livery, or UV-CIPP technical support.',
    c_phone: 'Phone',
    c_email: 'Email',
    c_comp: 'Company',
    c_comp_val: 'Changzhou Roderick Intelligent Equipment Co., Ltd.',
    c_addr: 'Address',
    c_addr_val: 'Room 1-05, Building 2, No. 68 Daoxiang Rd, Wujin Economic Zone, Changzhou, China',
    form_title: 'Quick Inquiry',
    form_name: 'Your Name / Company',
    form_phone: 'Phone Number',
    form_msg: 'Inquiry Details',
    form_btn: 'Send Email Inquiry'
  }
};

let currentLang = 'zh';
const langToggle = document.getElementById('langToggle');

if (langToggle) {
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    langToggle.textContent = currentLang === 'zh' ? 'EN' : '中文';
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (i18n[currentLang][key]) {
        el.innerHTML = i18n[currentLang][key];
      }
    });
  });
}

// 整车涂装 Tab 切换（如存在）
const vehicleTabs = document.getElementById('vehicleTabs');
if (vehicleTabs) {
  const renderGrid = document.getElementById('vehicleRenderGrid');
  const realGrid = document.getElementById('vehicleRealGrid');
  vehicleTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    vehicleTabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (btn.dataset.tab === 'render') {
      renderGrid.classList.remove('hidden');
      realGrid.classList.add('hidden');
    } else {
      renderGrid.classList.add('hidden');
      realGrid.classList.remove('hidden');
    }
  });
}

// 图片灯箱（支持左右切换）
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

const galleryItems = Array.from(document.querySelectorAll('[onclick^="openLightbox"]')).map(el => {
  const match = el.getAttribute('onclick').match(/openLightbox\('([^']+)',\s*'([^']*)'\)/);
  return match ? { src: match[1], caption: match[2] } : null;
}).filter(Boolean);

let currentLightboxIndex = 0;

function openLightbox(src, caption = '') {
  const idx = galleryItems.findIndex(item => item.src === src);
  currentLightboxIndex = idx >= 0 ? idx : 0;
  lightboxImg.src = src;
  lightboxCaption.textContent = caption;
  lightbox.classList.add('open');
}

function navigateLightbox(dir) {
  if (!galleryItems.length) return;
  currentLightboxIndex = (currentLightboxIndex + dir + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentLightboxIndex];
  lightboxImg.src = item.src;
  lightboxCaption.textContent = item.caption;
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxImg.src = '';
}

// 新闻详情弹窗
const newsDetails = {
  zh: [
    {
      tag: '政策趋势',
      date: '2026-12',
      title: '城市地下管网更新改造加速，UV-CIPP 非开挖修复迎万亿级市场',
      paragraphs: [
        '随着国家“城市生命线”安全工程、老旧小区改造及雨污分流治理的持续推进，全国城市地下管网更新改造需求正处于高速增长期。',
        '相比传统开挖翻建，紫外线光固化（UV-CIPP）原位固化技术具备不封路、工期短、对交通与周边环境影响小等显著优势，已成为市政排水管网修复的主流工艺。',
        '常州罗德里克智能装备有限公司持续深耕 UV-CIPP 核心装备研发，以高可靠性的 UV-1500 主机与整车集成方案，助力各地市政工程高效落地。'
      ]
    },
    {
      tag: '装备升级',
      date: '2026-11',
      title: '大功率紫外线光固化主机与特种工程车加速国产化与智能化',
      paragraphs: [
        '近年来，国内非开挖装备制造企业在高效 UV 灯架、智能测温控制及特种工程车集成领域取得了突破性进展，打破了长期依赖进口设备的局面。',
        '新一代光固化主机不仅在功率密度、散热效率与电缆收放稳定性上大幅提升，还集成了实时影像监控与自动化参数调节系统，显著降低了综合施工成本。'
      ]
    },
    {
      tag: '智慧运维',
      date: '2026-10',
      title: 'UV-CIPP 与 CCTV 检测协同，推动管网全生命周期健康管理',
      paragraphs: [
        '现代市政管网运维正从“被动抢修”向“主动健康管理”转变。在 UV-CIPP 施工前，通过 CCTV 管道机器人与声呐检测精准定位破损点；施工中实时监控固化温度与牵引速度；施工后再次复检存档，实现全流程质量可追溯。'
      ]
    }
  ],
  en: [
    {
      tag: 'Policy & Market',
      date: '2026-12',
      title: 'Urban Pipeline Renewal Accelerates, Driving Rapid UV-CIPP Adoption',
      paragraphs: [
        'With ongoing national urban lifeline safety initiatives and stormwater/sewage separation upgrades, demand for underground pipeline rehabilitation is surging.',
        'Compared with traditional open-cut excavation, UV-CIPP cured-in-place pipe technology offers zero road closures, rapid curing, and minimal environmental disruption.',
        'Changzhou Roderick Intelligent Equipment Co., Ltd. continues to advance UV-1500 curing hosts and turnkey engineering vehicles to support municipal projects.'
      ]
    },
    {
      tag: 'Equipment',
      date: '2026-11',
      title: 'High-Power UV Curing Hosts & Specialized Vehicles Advance in Intelligence',
      paragraphs: [
        'Domestic trenchless equipment manufacturers have achieved major breakthroughs in high-output UV light trains, smart temperature control, and vehicle integration.',
        'Modern curing hosts combine high power density with real-time CCTV monitoring and automated parameter control, lowering overall project costs.'
      ]
    },
    {
      tag: 'Smart O&M',
      date: '2026-10',
      title: 'Combining UV-CIPP with CCTV Inspection for Full-Lifecycle Pipeline Health',
      paragraphs: [
        'Municipal pipeline maintenance is shifting from reactive repairs to proactive lifecycle management—integrating pre-rehab CCTV/sonar diagnosis, real-time curing telemetry, and post-rehab verification.'
      ]
    }
  ]
};

const newsModal = document.getElementById('newsModal');
function openNewsModal(index) {
  const item = newsDetails[currentLang][index];
  if (!item) return;
  document.getElementById('modalTag').textContent = item.tag;
  document.getElementById('modalDate').textContent = item.date;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalBody').innerHTML = item.paragraphs.map(p => `<p>${p}</p>`).join('');
  newsModal.classList.add('open');
}

function closeNewsModal() {
  newsModal.classList.remove('open');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && newsModal.classList.contains('open')) closeNewsModal();
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigateLightbox(-1);
  if (e.key === 'ArrowRight') navigateLightbox(1);
});

// 快速咨询表单 -> 调起邮件客户端
const inquiryForm = document.getElementById('inquiryForm');
const formNote = document.getElementById('formNote');

inquiryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent(`官网咨询 - ${name}`);
  const body = encodeURIComponent(`联系人/公司：${name}\n联系电话：${phone}\n\n咨询内容：\n${message}`);
  window.location.href = `mailto:13134967@sina.com?subject=${subject}&body=${body}`;
  formNote.textContent = currentLang === 'zh'
    ? '已为您打开邮件客户端，您也可以直接致电 139-1231-2870 联系我们。'
    : 'Email client opened. You can also call us directly at 139-1231-2870.';
});
