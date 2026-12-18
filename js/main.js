/* Zentora — homepage interactions */
(function () {
  "use strict";

  const EMAIL = "ai@zentoratrading.com";

  /* ---------- Chinese translations (English lives in the HTML) ---------- */
  const zh = {
    "logo.sub": "平台",
    "nav.platform": "平台",
    "nav.features": "功能",
    "nav.solutions": "适用对象",
    "nav.plans": "方案",
    "nav.trading": "贸易",
    "nav.contact": "联系我们",
    "nav.demo": "在线演示",
    "nav.cta": "申请开通",

    "hero.tag": "服务商专用 SaaS 平台",
    "hero.title": "用<span>一个平台</span>，管理您的整个服务业务。",
    "hero.sub": "Zentora 为家电经销商、维修服务中心与分销商提供一套云端系统，统一管理订单、库存、客户、报价、发票与售后服务——并直接连接 Zentora Trading 的供货。",
    "hero.cta1": "申请开通",
    "hero.cta2": "试用在线演示 →",
    "hero.p1": "云端运行，无需安装",
    "hero.p2": "电脑、平板、手机都能用",
    "hero.p3": "每个服务商独立工作区",

    "mock.k1": "订单",
    "mock.k2": "待处理工单",
    "mock.k3": "低库存",
    "mock.today": "今天",
    "mock.reorder": "需补货",
    "mock.note": "示意图 · 示例数据",
    "st.new": "新订单",
    "st.scheduled": "已排期",
    "st.delivered": "已送达",

    "mod.orders": "订单管理",
    "mod.inventory": "库存管理",
    "mod.customers": "客户管理",
    "mod.quotes": "报价与发票",
    "mod.tickets": "售后工单",
    "mod.tech": "技师排班",
    "mod.purchasing": "采购补货",
    "mod.reports": "数据报表",

    "pf.eyebrow": "平台介绍",
    "pf.title": "一个系统，覆盖销售、服务与供应",
    "pf.lead": "告别 Excel 表格、聊天群组和纸本工单。Zentora 把服务商每天的所有工作连接在同一个地方。",
    "pf.1t": "销售",
    "pf.1d": "制作报价单，一键转成订单和发票，每位客户的往来记录都在同一份档案里。",
    "pf.2t": "服务",
    "pf.2d": "登记安装与维修工作，分派技师，从预约到完工全程追踪每张工单。",
    "pf.3t": "供应",
    "pf.3d": "查看各地点库存，接收低库存提醒，几下点击就能向 Zentora Trading 补货。",
    "pf.warranty": "保修记录",
    "pf.alerts": "低库存提醒",

    "ft2.eyebrow": "功能",
    "ft2.title": "服务商需要的，一应俱全",
    "ft2.lead": "点选模块了解它的功能——或打开在线演示亲自试用。",
    "f.try": "在演示中试用 →",
    "f.ask": "预约功能讲解 →",
    "f.orders.t": "从询价到送货的订单管理",
    "f.orders.d": "几秒内记录销售，追踪每张订单状态，库存自动同步。",
    "f.orders.1": "可从报价单或直接新建订单",
    "f.orders.2": "状态流程：新订单 → 处理中 → 已送达",
    "f.orders.3": "销售时自动扣减库存",
    "f.inventory.t": "库存状况，随时掌握",
    "f.inventory.d": "追踪每个型号、序列号与存放地点，缺货前就会提醒。",
    "f.inventory.1": "按产品、品牌与地点查看库存",
    "f.inventory.2": "设定补货点，低库存自动提醒",
    "f.inventory.3": "完整的入库与出库记录",
    "f.customers.t": "每位客户，一份完整档案",
    "f.customers.d": "联系方式、购买记录、已安装家电与维修历史集中在一起。",
    "f.customers.1": "家庭客户与企业客户",
    "f.customers.2": "完整的订单与服务记录",
    "f.customers.3": "已安装家电与保修日期",
    "f.quotes.t": "专业的报价单与发票",
    "f.quotes.d": "几分钟内发出带公司品牌的文件，客户确认后直接转成订单。",
    "f.quotes.1": "报价 → 订单 → 发票，一气呵成",
    "f.quotes.2": "每份文件都有您的公司标志与资料",
    "f.quotes.3": "追踪已付与未付发票",
    "f.tickets.t": "售后服务，井井有条",
    "f.tickets.d": "安装、维修与保养工作在清晰的看板上流转，不再遗漏。",
    "f.tickets.1": "待处理 → 已排期 → 进行中 → 已完成",
    "f.tickets.2": "关联客户与具体家电",
    "f.tickets.3": "每次上门的备注与工作内容都有记录",
    "f.tech.t": "合适的技师，合适的时间",
    "f.tech.d": "分派工作、查看每位技师的排班，避免重复预约。",
    "f.tech.1": "把工单分派给技师",
    "f.tech.2": "每位成员的每日排班",
    "f.tech.3": "工作量一目了然",
    "f.purchasing.t": "直接向 Zentora Trading 补货",
    "f.purchasing.d": "Zentora 本身也是供应商，您可以在平台内直接补货。",
    "f.purchasing.1": "向 Zentora Trading 或其他供应商下采购单",
    "f.purchasing.2": "从低库存提醒一键生成采购单",
    "f.purchasing.3": "收货后库存自动更新",
    "f.reports.t": "清楚掌握业务表现",
    "f.reports.d": "销售、库存与服务表现的实时仪表板。",
    "f.reports.1": "按月份、产品与客户查看销售",
    "f.reports.2": "待处理与已完成的服务工作",
    "f.reports.3": "库存价值与滞销品",

    "so.eyebrow": "适用对象",
    "so.title": "专为家电服务商打造",
    "so.1t": "经销商与零售商",
    "so.1d": "门店销售、库存控制与客户跟进。",
    "so.2t": "安装与维修中心",
    "so.2d": "工单、技师排班，以及每台家电的服务记录。",
    "so.3t": "分销商与批发商",
    "so.3d": "批量订单、多地点库存与经销商账户。",
    "so.4t": "项目供应商与承包商",
    "so.4d": "项目报价、按期送货与安装追踪。",

    "how.eyebrow": "开始使用",
    "how.title": "四个步骤即可上线",
    "how.lead": "我们与您一起设置工作区，让团队顺利开始使用 Zentora，不影响日常运作。",
    "how.1t": "申请开通",
    "how.1d": "告诉我们您的业务、团队规模与门店地点。",
    "how.2t": "设置工作区",
    "how.2d": "我们为您建立专属工作区与用户账号。",
    "how.3t": "导入资料",
    "how.3d": "在我们协助下导入产品、库存与客户名单。",
    "how.4t": "正式上线",
    "how.4d": "团队开始在 Zentora 上工作，需要时随时有支持。",

    "pl.eyebrow": "方案",
    "pl.title": "适合每个成长阶段的方案",
    "pl.lead": "所有方案都包含上线设置支持。欢迎联系我们，获取适合您团队的报价。",
    "pl.price": "价格请联系我们",
    "pl.cta": "咨询方案",
    "pl.rec": "推荐",
    "pl.1t": "入门版",
    "pl.1f": "适合小型门店与新服务商",
    "pl.2t": "商业版",
    "pl.2f": "适合成长中的经销商与服务中心",
    "pl.3t": "企业版",
    "pl.3f": "适合分销商与多分店集团",
    "pl.oneloc": "单一地点",
    "pl.allstarter": "包含入门版全部功能",
    "pl.allbusiness": "包含商业版全部功能",
    "pl.multiloc": "多分店与多仓库",
    "pl.roles": "进阶用户权限",
    "pl.custom": "定制化设置与培训",
    "pl.priority": "优先支持",

    "tr.eyebrow": "由 Zentora Trading 支持",
    "tr.title": "软件与货源，来自同一个伙伴",
    "tr.lead": "Zentora Trading 是一家位于马六甲 Kuala Sungai Baru 的家电与综合贸易公司。平台用户可以直接向我们进货——也可以单纯把我们当作贸易伙伴采购。",
    "tr.c1": "厨房电器",
    "tr.c2": "冷藏设备",
    "tr.c3": "洗衣设备",
    "tr.c4": "小家电",
    "tr.c5": "冷气",
    "tr.c6": "综合商品",
    "tr.cta": "贸易咨询 →",

    "fq.eyebrow": "常见问题",
    "fq.title": "常见问题",
    "fq.1q": "需要安装任何软件吗？",
    "fq.1a": "不需要。Zentora 在网页浏览器中运行，电脑、平板和手机都能使用，团队登录即可。",
    "fq.2q": "我的资料会和其他服务商分开吗？",
    "fq.2a": "会。每个服务商都有专属工作区，用户只能看到自己所属的工作区。",
    "fq.3q": "每位员工可以有自己的账号吗？",
    "fq.3a": "可以。您可以为销售、技师与经理分别建立账号，并给予各自需要的权限。",
    "fq.4q": "可以帮我们转移现有资料吗？",
    "fq.4a": "可以。在设置阶段，我们会协助您导入产品、库存与客户名单。",
    "fq.5q": "开通前可以先试用吗？",
    "fq.5a": "可以先在本网站打开在线演示，用示例数据体验，再申请开通您自己的工作区。",

    "ct.eyebrow": "联系我们",
    "ct.title": "申请开通或预约功能讲解",
    "ct.lead": "告诉我们您的业务情况，我们会回复开通工作区的后续步骤。",
    "ct.email": "邮箱",
    "ct.address": "地址",

    "form.title": "介绍一下您的业务",
    "form.name": "姓名",
    "form.phone": "电话",
    "form.company": "公司名称",
    "form.need": "我想要",
    "form.n1": "申请开通平台",
    "form.n2": "预约演示讲解",
    "form.n3": "咨询价格",
    "form.n4": "贸易 / 产品咨询",
    "form.plan": "感兴趣的方案",
    "form.p0": "还不确定",
    "form.type": "业务类型",
    "form.other": "其他",
    "form.team": "团队人数",
    "form.msg": "还有什么需要我们了解的？",
    "form.submit": "发送申请",
    "form.note": "点击后将打开您的邮件程序，并自动填好内容。",
    "form.err": "请填写姓名和电话。",
    "form.ok": "已打开您的邮件程序，发送邮件即可完成申请。",

    "ftr.tag": "专为家电服务商打造的 SaaS 平台，由 Zentora Trading 提供。",
    "ftr.product": "产品",
    "ftr.company": "公司",
    "ftr.rights": "版权所有。",
    "ftr.top": "回到顶部 ↑"
  };

  const enExtra = {
    "form.err": "Please fill in your name and phone number.",
    "form.ok": "Your email app should now be open — just press send."
  };

  /* ---------- Language switching (shared with demo.html via "zt-lang") ---------- */
  const i18nEls = document.querySelectorAll("[data-i18n]");
  const en = { ...enExtra };
  i18nEls.forEach((el) => { if (!(el.dataset.i18n in en)) en[el.dataset.i18n] = el.innerHTML; });

  let lang = "en";
  let saved = null;
  try { saved = localStorage.getItem("zt-lang"); } catch (e) { /* storage blocked */ }
  if (saved === "en" || saved === "zh") lang = saved;
  else if ((navigator.language || "").toLowerCase().startsWith("zh")) lang = "zh";

  const t = (key) => (lang === "zh" && zh[key]) || en[key] || key;

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    i18nEls.forEach((el) => {
      const val = lang === "zh" ? zh[el.dataset.i18n] : en[el.dataset.i18n];
      if (val !== undefined) el.innerHTML = val;
    });
    try { localStorage.setItem("zt-lang", lang); } catch (e) { /* ignore */ }
  }
  document.getElementById("langToggle").addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));
  if (lang === "zh") applyLang("zh");

  /* ---------- Header ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const menuBtn = document.getElementById("menuToggle");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  const navLinks = [...document.querySelectorAll(".nav a")];
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) navObs.observe(s); });
  }

  /* ---------- Reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("in"); obs.unobserve(entry.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Feature tabs (click + arrow keys) ---------- */
  const tabs = [...document.querySelectorAll(".tab")];
  const selectTab = (tab, focus) => {
    tabs.forEach((tb) => {
      const on = tb === tab;
      tb.setAttribute("aria-selected", String(on));
      tb.tabIndex = on ? 0 : -1;
      document.getElementById(tb.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!dir) return;
      e.preventDefault();
      selectTab(tabs[(i + dir + tabs.length) % tabs.length], true);
    });
  });

  /* ---------- Form ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");

  // Plan buttons pre-select the plan in the form
  document.querySelectorAll("[data-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      form.elements.plan.value = btn.dataset.plan;
      form.elements.need.value = "Ask about pricing";
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").trim();
    const phone = (data.get("phone") || "").trim();
    form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
    if (!name || !phone) {
      if (!name) form.elements.name.closest(".field").classList.add("invalid");
      if (!phone) form.elements.phone.closest(".field").classList.add("invalid");
      note.textContent = t("form.err");
      note.className = "form-note err";
      return;
    }
    const subject = `Zentora: ${data.get("need")} — ${data.get("company") || name}`;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Company: ${data.get("company") || "-"}`,
      `Request: ${data.get("need")}`,
      `Plan of interest: ${data.get("plan")}`,
      `Business type: ${data.get("type")}`,
      `Team size: ${data.get("team")}`,
      "",
      "Message:",
      data.get("message") || "-"
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = t("form.ok");
    note.className = "form-note ok";
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
