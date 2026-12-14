/* Zentora Trading — site interactions */
(function () {
  "use strict";

  /* ======================================================
     CONTACT DETAILS — fill these in when you have them.
     Anything left empty is simply not shown.
     The enquiry form appears once EMAIL or WHATSAPP is set:
       - WHATSAPP set → form opens a WhatsApp chat
       - otherwise EMAIL set → form opens the visitor's email app
     ====================================================== */
  const CONTACT = {
    EMAIL: "ai@zentoratrading.com",
    PHONE: "",       // e.g. "+60 12-345 6789"
    WHATSAPP: ""     // digits only with country code, e.g. "60123456789"
  };

  /* ---------- Chinese translations (English lives in the HTML) ---------- */
  const zh = {
    "nav.about": "关于我们",
    "nav.products": "产品",
    "nav.services": "服务",
    "nav.why": "我们的优势",
    "nav.contact": "联系我们",
    "nav.cta": "联系我们",

    "hero.tag": "家电与综合贸易 · 马六甲",
    "hero.title": "可靠贸易，<br><span>交付到位。</span>",
    "hero.sub": "Zentora Trading 为家庭、零售商和企业供应家电及日常用品——用心采购，价格公道。",
    "hero.cta1": "查看产品",
    "hero.cta2": "联系我们",

    "tk.1": "厨房电器",
    "tk.2": "冷藏设备",
    "tk.3": "洗衣设备",
    "tk.4": "小家电",
    "tk.5": "冷气",
    "tk.6": "综合商品",
    "tk.7": "批发",
    "tk.8": "进口与代寻",

    "about.eyebrow": "关于 Zentora",
    "about.title": "值得信赖的贸易伙伴",
    "about.p1": "Zentora Trading 是一家位于马六甲 Kuala Sungai Baru 的马来西亚贸易公司，专注于家电及相关产品，服务个人客户与企业。",
    "about.p2": "我们的做法很简单：了解您的需求，采购合适的产品，清楚报价，并跟进每一张订单。",
    "about.f1l": "所在地",
    "about.f1v": "马来西亚马六甲",
    "about.f2l": "业务重点",
    "about.f2v": "家电与综合商品",
    "about.f3l": "服务对象",
    "about.f3v": "家庭、零售商与企业",

    "prod.eyebrow": "贸易产品",
    "prod.title": "产品范围",
    "prod.lead": "精选家用与商用电器及商品。如需特定型号或数量，欢迎咨询。",
    "prod.1t": "厨房电器",
    "prod.1d": "炉灶、抽油烟机、烤箱、微波炉和洗碗机。",
    "prod.2t": "冷藏设备",
    "prod.2d": "适用于家庭和商店的冰箱、冷冻柜和展示冷柜。",
    "prod.3t": "洗衣设备",
    "prod.3d": "洗衣机、烘干机及洗烘一体机。",
    "prod.4t": "小家电",
    "prod.4d": "烤箱、电饭锅、空气炸锅、电热水壶、风扇等。",
    "prod.5t": "冷气",
    "prod.5d": "冷气机、空气净化器及降温产品。",
    "prod.6t": "综合商品",
    "prod.6d": "家居用品及其他可按需供应的贸易产品。",

    "svc.eyebrow": "我们的服务",
    "svc.title": "我们可以这样与您合作",
    "svc.1t": "批发分销",
    "svc.1d": "为零售商、经销商和转售商提供批发价格与稳定供货。",
    "svc.2t": "零售供应",
    "svc.2d": "为屋主和租户提供单件或整套家电。",
    "svc.3t": "进口与代寻",
    "svc.3d": "需要特定产品或规格？我们帮您寻找货源。",
    "svc.4t": "批量与企业订单",
    "svc.4d": "为办公室、酒店、发展商及其他项目统筹供应。",

    "why.eyebrow": "为什么选择 Zentora",
    "why.title": "简单直接的贸易，认真做好",
    "why.1t": "用心采购",
    "why.1d": "以品质和可靠性为标准挑选产品与供应商。",
    "why.2t": "价格公道",
    "why.2d": "单件价格有竞争力，批量订单更优惠。",
    "why.3t": "报价清楚",
    "why.3d": "分项报价，没有隐藏费用，费用一目了然。",
    "why.4t": "回应迅速",
    "why.4d": "从咨询到交货，快速回复、全程跟进。",

    "ct.eyebrow": "联系我们",
    "ct.title": "与 Zentora 联系",
    "ct.lead": "欢迎到马六甲拜访我们，或咨询产品、价格及批量订单。",
    "ct.address": "地址",
    "ct.email": "邮箱",
    "ct.phone": "电话",
    "ct.whatsapp": "WhatsApp",

    "form.title": "发送咨询",
    "form.name": "姓名",
    "form.phone": "电话",
    "form.type": "我是",
    "form.t1": "个人 / 屋主",
    "form.t2": "零售商 / 经销商",
    "form.t3": "企业 / 项目",
    "form.cat": "产品",
    "form.c6": "综合商品 / 其他",
    "form.msg": "详情（型号、数量、时间）",
    "form.submit": "发送咨询",
    "form.err": "请填写姓名和电话。",
    "form.okMail": "已打开您的邮件程序，发送邮件即可完成咨询。",
    "form.okWa": "已打开 WhatsApp，发送消息即可完成咨询。",

    "ft.tag": "家电与综合贸易 · 马来西亚马六甲",
    "ft.explore": "浏览",
    "ft.visit": "欢迎到访",
    "ft.rights": "版权所有。",
    "ft.top": "回到顶部 ↑"
  };

  const enExtra = {
    "ct.email": "Email",
    "ct.phone": "Phone",
    "ct.whatsapp": "WhatsApp",
    "form.err": "Please fill in your name and phone number.",
    "form.okMail": "Your email app should now be open — just press send.",
    "form.okWa": "WhatsApp should now be open — just send the message."
  };

  /* ---------- Contact rows from CONTACT ---------- */
  const ICONS = {
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.5 2.5 2.5 4.5 5 5l1-1.5 2 1"/></svg>'
  };
  const infoList = document.getElementById("infoList");
  const addRow = (kind, key, href, text) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="i-icon">${ICONS[kind]}</span><div><small data-i18n="${key}">${enExtra[key]}</small><a></a></div>`;
    const a = li.querySelector("a");
    a.href = href;
    a.textContent = text;
    if (kind === "whatsapp") { a.target = "_blank"; a.rel = "noopener"; }
    infoList.appendChild(li);
  };
  const waDigits = CONTACT.WHATSAPP.replace(/\D/g, "");
  if (CONTACT.PHONE) addRow("phone", "ct.phone", "tel:" + CONTACT.PHONE.replace(/[^\d+]/g, ""), CONTACT.PHONE);
  if (waDigits) addRow("whatsapp", "ct.whatsapp", "https://wa.me/" + waDigits, "+" + waDigits);
  if (CONTACT.EMAIL) addRow("email", "ct.email", "mailto:" + CONTACT.EMAIL, CONTACT.EMAIL);

  /* ---------- Language switching ---------- */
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

  /* ---------- Header state ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuToggle");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Active nav link ---------- */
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

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Enquiry form ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");

  if (!waDigits && !CONTACT.EMAIL) {
    // Nowhere to send enquiries yet: hide the form, show address + map side by side.
    form.hidden = true;
    document.getElementById("contactGrid").classList.add("no-form");
  }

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
      note.classList.remove("ok");
      return;
    }

    const lines = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Customer type: ${data.get("type")}`,
      `Product: ${data.get("category")}`,
      "",
      "Details:",
      data.get("message") || "-"
    ];

    if (waDigits) {
      const text = ["Hi Zentora, I'd like to enquire:", "", ...lines].join("\n");
      window.open(`https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      note.textContent = t("form.okWa");
    } else {
      const subject = `Enquiry: ${data.get("category")} — ${name}`;
      window.location.href = `mailto:${CONTACT.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      note.textContent = t("form.okMail");
    }
    note.classList.add("ok");
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
