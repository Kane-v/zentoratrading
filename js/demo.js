/* Zentora Platform — live demo (sample data, stored in this browser only) */
(function () {
  "use strict";

  const STORE = "zt-demo-v1";
  const TECHS = ["Ahmad", "Wei Jie", "Ravi"];
  const ORDER_ST = ["new", "processing", "delivered"];
  const TICKET_ST = ["open", "scheduled", "progress", "done"];

  /* ======================================================
     Translations
     ====================================================== */
  const T = {
    en: {
      "ws.label": "Workspace", "ws.name": "Demo Appliance Centre",
      "nav.overview": "Overview", "nav.orders": "Orders", "nav.inventory": "Inventory & Purchasing",
      "nav.customers": "Customers", "nav.tickets": "Service Tickets",
      "reset": "Reset demo data", "cta": "Request your own workspace", "back": "← Website",
      "banner": "Demo workspace with sample data. Everything you change is saved only in this browser — use “Reset demo data” to start over.",
      "search": "Search…", "resetConfirm": "Reset the demo to its original sample data?",
      "ov.sales": "Sales this month", "ov.orders": "Orders this month", "ov.jobs": "Open service jobs", "ov.low": "Low-stock items",
      "ov.vsLast": "vs last month", "ov.today": "scheduled today", "ov.needReorder": "need reordering", "ov.allGood": "all stocked",
      "ov.chart": "Monthly sales (last 6 months)", "ov.recent": "Recent orders", "ov.lowList": "Low stock", "ov.service": "Service jobs",
      "ov.viewAll": "View all →", "ov.pending": "awaiting delivery", "ov.noneLow": "Nothing to reorder right now.",
      "col.order": "Order", "col.date": "Date", "col.customer": "Customer", "col.items": "Items", "col.total": "Total", "col.status": "Status",
      "col.sku": "SKU", "col.product": "Product", "col.category": "Category", "col.price": "Price", "col.stock": "Stock", "col.reorder": "Reorder at",
      "col.action": "", "col.name": "Name", "col.type": "Type", "col.area": "Area", "col.phone": "Phone", "col.orders": "Orders",
      "col.spent": "Total spent", "col.open": "Open jobs", "col.po": "PO", "col.qty": "Qty", "col.supplier": "Supplier",
      "st.new": "New", "st.processing": "Processing", "st.delivered": "Delivered",
      "st.open": "Open", "st.scheduled": "Scheduled", "st.progress": "In Progress", "st.done": "Completed",
      "st.ordered": "Ordered", "st.received": "Received", "st.ok": "In stock", "st.low": "Low", "st.out": "Out of stock",
      "cat.kitchen": "Kitchen", "cat.refrigeration": "Refrigeration", "cat.laundry": "Laundry", "cat.aircon": "Air Conditioning", "cat.small": "Small Appliances",
      "type.household": "Household", "type.business": "Business",
      "job.install": "Installation", "job.repair": "Repair", "job.maintenance": "Maintenance",
      "all": "All",
      "btn.newOrder": "+ New order", "btn.reorder": "Reorder", "btn.received": "Mark received", "btn.addCustomer": "+ Add customer",
      "btn.newTicket": "+ New ticket", "btn.save": "Save", "btn.cancel": "Cancel", "btn.create": "Create",
      "inv.title": "Stock levels", "po.title": "Purchase orders", "po.none": "No purchase orders yet.",
      "f.customer": "Customer", "f.product": "Product", "f.qty": "Quantity", "f.total": "Order total", "f.name": "Name", "f.phone": "Phone",
      "f.type": "Customer type", "f.area": "Area", "f.appliance": "Appliance", "f.job": "Job type", "f.tech": "Technician",
      "f.date": "Visit date", "f.note": "Issue / notes", "f.supplier": "Supplier", "f.inStock": "in stock",
      "m.newOrder": "New order", "m.reorder": "Purchase order", "m.addCustomer": "Add customer", "m.newTicket": "New service ticket",
      "msg.orderCreated": "Order created and stock updated.", "msg.notEnough": "Not enough stock for this quantity.",
      "msg.poCreated": "Purchase order sent to supplier.", "msg.received": "Goods received — stock updated.",
      "msg.customerAdded": "Customer added.", "msg.ticketCreated": "Service ticket created.", "msg.moved": "Ticket moved to",
      "msg.reset": "Demo data reset.", "msg.required": "Please fill in the required fields.", "msg.qty": "Enter a quantity of at least 1.",
      "msg.status": "Order status updated.",
      "tech.active": "active", "unassigned": "Unassigned", "empty": "No matching records.",
      "prev": "Move back", "next": "Move forward"
    },
    zh: {
      "ws.label": "工作区", "ws.name": "演示家电中心",
      "nav.overview": "总览", "nav.orders": "订单", "nav.inventory": "库存与采购",
      "nav.customers": "客户", "nav.tickets": "售后工单",
      "reset": "重置演示数据", "cta": "申请您自己的工作区", "back": "← 返回网站",
      "banner": "这是使用示例数据的演示工作区。您的所有更改只保存在这个浏览器中——点击“重置演示数据”即可重新开始。",
      "search": "搜索…", "resetConfirm": "要把演示恢复为原始示例数据吗？",
      "ov.sales": "本月销售额", "ov.orders": "本月订单", "ov.jobs": "待完成工单", "ov.low": "低库存商品",
      "ov.vsLast": "对比上月", "ov.today": "今天已排期", "ov.needReorder": "需要补货", "ov.allGood": "库存充足",
      "ov.chart": "月度销售额（近 6 个月）", "ov.recent": "最新订单", "ov.lowList": "低库存", "ov.service": "售后工单",
      "ov.viewAll": "查看全部 →", "ov.pending": "张待送达", "ov.noneLow": "目前没有需要补货的商品。",
      "col.order": "订单号", "col.date": "日期", "col.customer": "客户", "col.items": "商品", "col.total": "总额", "col.status": "状态",
      "col.sku": "编号", "col.product": "产品", "col.category": "类别", "col.price": "单价", "col.stock": "库存", "col.reorder": "补货点",
      "col.action": "", "col.name": "名称", "col.type": "类型", "col.area": "地区", "col.phone": "电话", "col.orders": "订单数",
      "col.spent": "累计消费", "col.open": "待完成工单", "col.po": "采购单", "col.qty": "数量", "col.supplier": "供应商",
      "st.new": "新订单", "st.processing": "处理中", "st.delivered": "已送达",
      "st.open": "待处理", "st.scheduled": "已排期", "st.progress": "进行中", "st.done": "已完成",
      "st.ordered": "已下单", "st.received": "已收货", "st.ok": "有货", "st.low": "偏低", "st.out": "缺货",
      "cat.kitchen": "厨房电器", "cat.refrigeration": "冷藏设备", "cat.laundry": "洗衣设备", "cat.aircon": "冷气", "cat.small": "小家电",
      "type.household": "家庭", "type.business": "企业",
      "job.install": "安装", "job.repair": "维修", "job.maintenance": "保养",
      "all": "全部",
      "btn.newOrder": "+ 新建订单", "btn.reorder": "补货", "btn.received": "确认收货", "btn.addCustomer": "+ 新增客户",
      "btn.newTicket": "+ 新建工单", "btn.save": "保存", "btn.cancel": "取消", "btn.create": "创建",
      "inv.title": "库存状况", "po.title": "采购单", "po.none": "还没有采购单。",
      "f.customer": "客户", "f.product": "产品", "f.qty": "数量", "f.total": "订单总额", "f.name": "名称", "f.phone": "电话",
      "f.type": "客户类型", "f.area": "地区", "f.appliance": "家电", "f.job": "工作类型", "f.tech": "技师",
      "f.date": "上门日期", "f.note": "问题 / 备注", "f.supplier": "供应商", "f.inStock": "件库存",
      "m.newOrder": "新建订单", "m.reorder": "采购单", "m.addCustomer": "新增客户", "m.newTicket": "新建售后工单",
      "msg.orderCreated": "订单已创建，库存已更新。", "msg.notEnough": "库存不足，无法满足这个数量。",
      "msg.poCreated": "采购单已发送给供应商。", "msg.received": "已收货——库存已更新。",
      "msg.customerAdded": "客户已新增。", "msg.ticketCreated": "售后工单已创建。", "msg.moved": "工单已移至",
      "msg.reset": "演示数据已重置。", "msg.required": "请填写必填项目。", "msg.qty": "数量至少为 1。",
      "msg.status": "订单状态已更新。",
      "tech.active": "项进行中", "unassigned": "未分派", "empty": "没有符合条件的记录。",
      "prev": "往回移动", "next": "往前移动"
    }
  };

  let lang = "en";
  try {
    const saved = localStorage.getItem("zt-lang");
    if (saved === "en" || saved === "zh") lang = saved;
    else if ((navigator.language || "").toLowerCase().startsWith("zh")) lang = "zh";
  } catch (e) { /* storage blocked */ }
  const t = (k) => (T[lang] && T[lang][k]) || T.en[k] || k;

  /* ======================================================
     Sample data
     ====================================================== */
  const DAY = 86400000;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);

  function seed() {
    const now = Date.now();
    const products = [
      { id: "P01", sku: "ZT-HOB-2Z", name: { en: "Induction Hob 2-Zone", zh: "双头电磁炉" }, cat: "kitchen", price: 899, stock: 14, reorder: 5 },
      { id: "P02", sku: "ZT-OVN-60", name: { en: "Built-in Oven 60cm", zh: "60cm 嵌入式烤箱" }, cat: "kitchen", price: 1899, stock: 6, reorder: 4 },
      { id: "P03", sku: "ZT-HD-90", name: { en: "Slim Cooker Hood 90cm", zh: "90cm 薄型抽油烟机" }, cat: "kitchen", price: 1299, stock: 9, reorder: 4 },
      { id: "P04", sku: "ZT-FR-450", name: { en: "2-Door Fridge 450L", zh: "450L 双门冰箱" }, cat: "refrigeration", price: 2399, stock: 3, reorder: 4 },
      { id: "P05", sku: "ZT-CF-200", name: { en: "Chest Freezer 200L", zh: "200L 卧式冷冻柜" }, cat: "refrigeration", price: 1199, stock: 7, reorder: 3 },
      { id: "P06", sku: "ZT-WM-10", name: { en: "Front-Load Washer 10kg", zh: "10kg 滚筒洗衣机" }, cat: "laundry", price: 1999, stock: 5, reorder: 4 },
      { id: "P07", sku: "ZT-DR-8", name: { en: "Heat-Pump Dryer 8kg", zh: "8kg 热泵干衣机" }, cat: "laundry", price: 2699, stock: 2, reorder: 3 },
      { id: "P08", sku: "ZT-AC-15", name: { en: "Inverter Air-Con 1.5HP", zh: "1.5 匹变频冷气" }, cat: "aircon", price: 1799, stock: 11, reorder: 6 },
      { id: "P09", sku: "ZT-AF-5", name: { en: "Air Fryer 5L", zh: "5L 空气炸锅" }, cat: "small", price: 299, stock: 24, reorder: 10 },
      { id: "P10", sku: "ZT-RC-18", name: { en: "Rice Cooker 1.8L", zh: "1.8L 电饭锅" }, cat: "small", price: 189, stock: 8, reorder: 10 }
    ];
    const customers = [
      { id: "C01", name: "Tan Family", phone: "012-••• 4821", type: "household", area: "Ayer Keroh" },
      { id: "C02", name: "Siti Aminah", phone: "013-••• 7710", type: "household", area: "Bukit Beruang" },
      { id: "C03", name: "Rajesh Kumar", phone: "016-••• 2390", type: "household", area: "Batu Berendam" },
      { id: "C04", name: "Bayu Café", phone: "06-••• 5512", type: "business", area: "Kota Laksamana" },
      { id: "C05", name: "Harmoni Homes", phone: "06-••• 8840", type: "business", area: "Alor Gajah" },
      { id: "C06", name: "Lim Wei Ming", phone: "017-••• 6604", type: "household", area: "Klebang" },
      { id: "C07", name: "Seri Guesthouse", phone: "06-••• 3127", type: "business", area: "Jonker" },
      { id: "C08", name: "Ong Mei Ling", phone: "019-••• 1458", type: "household", area: "Cheng" }
    ];
    // Deterministic pseudo-random so every reset looks the same
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const orders = [];
    for (let i = 0; i < 30; i++) {
      const age = Math.floor(rnd() * 170) + (i < 4 ? 0 : 3);
      const p = products[Math.floor(rnd() * products.length)];
      const qty = p.price < 400 ? 1 + Math.floor(rnd() * 4) : 1 + Math.floor(rnd() * 2);
      orders.push({
        id: "", date: iso(now - age * DAY), customer: customers[Math.floor(rnd() * customers.length)].id,
        items: [{ product: p.id, qty, price: p.price }],
        status: age > 6 ? "delivered" : age > 2 ? "processing" : "new"
      });
    }
    orders.sort((a, b) => a.date.localeCompare(b.date));
    orders.forEach((o, i) => { o.id = "SO-" + (1013 + i); });

    const tickets = [
      { id: "SV-0301", customer: "C01", product: "P08", job: "install", tech: "Ahmad", date: iso(now), status: "scheduled", note: "Bedroom unit, bracket needed" },
      { id: "SV-0302", customer: "C04", product: "P05", job: "repair", tech: "Ravi", date: iso(now - DAY), status: "progress", note: "Not cooling properly" },
      { id: "SV-0303", customer: "C02", product: "P06", job: "install", tech: "Wei Jie", date: iso(now + DAY), status: "scheduled", note: "Replace old top-loader" },
      { id: "SV-0304", customer: "C07", product: "P08", job: "maintenance", tech: "", date: iso(now + 3 * DAY), status: "open", note: "Service 4 guest-room units" },
      { id: "SV-0305", customer: "C06", product: "P03", job: "repair", tech: "", date: iso(now + 2 * DAY), status: "open", note: "Motor noise" },
      { id: "SV-0306", customer: "C05", product: "P02", job: "install", tech: "Ahmad", date: iso(now - 4 * DAY), status: "done", note: "Show unit installation" },
      { id: "SV-0307", customer: "C03", product: "P04", job: "repair", tech: "Ravi", date: iso(now - 6 * DAY), status: "done", note: "Door seal replaced" },
      { id: "SV-0308", customer: "C08", product: "P09", job: "maintenance", tech: "Wei Jie", date: iso(now), status: "progress", note: "Warranty check" }
    ];
    const purchases = [
      { id: "PO-0201", date: iso(now - 9 * DAY), product: "P09", qty: 20, supplier: "Zentora Trading", status: "received" },
      { id: "PO-0202", date: iso(now - 2 * DAY), product: "P06", qty: 6, supplier: "Zentora Trading", status: "ordered" }
    ];
    return { products, customers, orders, tickets, purchases, seq: { so: 1013 + orders.length, sv: 309, po: 203, c: 9 } };
  }

  let db;
  const load = () => {
    try { db = JSON.parse(localStorage.getItem(STORE)); } catch (e) { db = null; }
    if (!db || !db.products) db = seed();
  };
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(db)); } catch (e) { /* ignore */ } };
  load();

  /* ======================================================
     Helpers
     ====================================================== */
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "RM " + n.toLocaleString("en-MY", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString(lang === "zh" ? "zh-CN" : "en-MY", { day: "numeric", month: "short" });
  const prod = (id) => db.products.find((p) => p.id === id);
  const cust = (id) => db.customers.find((c) => c.id === id);
  const pname = (id) => { const p = prod(id); return p ? p.name[lang] || p.name.en : "—"; };
  const cname = (id) => { const c = cust(id); return c ? c.name : "—"; };
  const total = (o) => o.items.reduce((sum, it) => sum + it.qty * it.price, 0);
  const stockState = (p) => (p.stock <= 0 ? "out" : p.stock <= p.reorder ? "low" : "ok");
  const badge = (st) => `<span class="badge b-${st}">${esc(t("st." + st))}</span>`;
  const today = iso(Date.now());
  const monthKey = (d) => d.slice(0, 7);

  let toastTimer;
  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ======================================================
     Modal
     ====================================================== */
  const modal = $("modal");
  let onSubmit = null;
  function openModal(title, bodyHtml, okLabel, submit, onInput) {
    $("modalTitle").textContent = title;
    $("modalBody").innerHTML = bodyHtml;
    $("modalErr").textContent = "";
    $("modalOk").textContent = okLabel;
    $("modalCancel").textContent = t("btn.cancel");
    onSubmit = submit;
    const form = $("modalForm");
    form.oninput = onInput ? () => onInput(form) : null;
    if (onInput) onInput(form);
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
    const first = form.querySelector("input, select, textarea");
    if (first) first.focus();
  }
  const closeModal = () => { if (modal.close) modal.close(); else modal.removeAttribute("open"); };
  $("modalCancel").addEventListener("click", closeModal);
  $("modalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = onSubmit ? onSubmit(new FormData($("modalForm"))) : null;
    if (err) { $("modalErr").textContent = err; return; }
    closeModal();
  });

  const opts = (list, val, lab) => list.map((x) => `<option value="${esc(val(x))}">${esc(lab(x))}</option>`).join("");
  const customerOpts = () => opts(db.customers, (c) => c.id, (c) => c.name);
  const productOpts = (withStock) => opts(db.products, (p) => p.id, (p) => (p.name[lang] || p.name.en) + (withStock ? ` (${p.stock} ${t("f.inStock")})` : ""));

  /* ======================================================
     Actions
     ====================================================== */
  function newOrder(preCustomer) {
    openModal(t("m.newOrder"), `
      <label class="mf"><span>${t("f.customer")}</span><select name="customer">${customerOpts()}</select></label>
      <label class="mf"><span>${t("f.product")}</span><select name="product">${productOpts(true)}</select></label>
      <label class="mf"><span>${t("f.qty")}</span><input type="number" name="qty" min="1" value="1"></label>
      <div class="mf-total"><span>${t("f.total")}</span><b id="mTotal"></b></div>`,
      t("btn.create"),
      (fd) => {
        const p = prod(fd.get("product"));
        const qty = parseInt(fd.get("qty"), 10);
        if (!(qty >= 1)) return t("msg.qty");
        if (qty > p.stock) return t("msg.notEnough");
        p.stock -= qty;
        db.orders.push({ id: "SO-" + db.seq.so++, date: today, customer: fd.get("customer"), items: [{ product: p.id, qty, price: p.price }], status: "new" });
        save(); render(); toast(t("msg.orderCreated"));
        return null;
      },
      (form) => {
        const p = prod(form.elements.product.value);
        const q = Math.max(0, parseInt(form.elements.qty.value, 10) || 0);
        $("mTotal").textContent = money(p.price * q);
      });
    if (preCustomer) $("modalForm").elements.customer.value = preCustomer;
  }

  function reorder(productId) {
    const p = prod(productId);
    openModal(t("m.reorder"), `
      <label class="mf"><span>${t("f.product")}</span><select name="product">${productOpts(true)}</select></label>
      <div class="mf-row">
        <label class="mf"><span>${t("f.qty")}</span><input type="number" name="qty" min="1" value="${Math.max(p.reorder * 2 - p.stock, p.reorder)}"></label>
        <label class="mf"><span>${t("f.supplier")}</span><select name="supplier"><option>Zentora Trading</option></select></label>
      </div>`,
      t("btn.create"),
      (fd) => {
        const qty = parseInt(fd.get("qty"), 10);
        if (!(qty >= 1)) return t("msg.qty");
        db.purchases.push({ id: "PO-0" + db.seq.po++, date: today, product: fd.get("product"), qty, supplier: fd.get("supplier"), status: "ordered" });
        save(); render(); toast(t("msg.poCreated"));
        return null;
      });
    $("modalForm").elements.product.value = productId;
  }

  function receive(poId) {
    const po = db.purchases.find((x) => x.id === poId);
    if (!po || po.status === "received") return;
    po.status = "received";
    prod(po.product).stock += po.qty;
    save(); render(); toast(t("msg.received"));
  }

  function addCustomer() {
    openModal(t("m.addCustomer"), `
      <label class="mf"><span>${t("f.name")} *</span><input name="name" maxlength="60"></label>
      <div class="mf-row">
        <label class="mf"><span>${t("f.phone")}</span><input name="phone" maxlength="20"></label>
        <label class="mf"><span>${t("f.type")}</span><select name="type"><option value="household">${t("type.household")}</option><option value="business">${t("type.business")}</option></select></label>
      </div>
      <label class="mf"><span>${t("f.area")}</span><input name="area" maxlength="40"></label>`,
      t("btn.save"),
      (fd) => {
        const name = (fd.get("name") || "").trim();
        if (!name) return t("msg.required");
        db.customers.push({ id: "C" + String(db.seq.c++).padStart(2, "0"), name, phone: (fd.get("phone") || "").trim() || "—", type: fd.get("type"), area: (fd.get("area") || "").trim() || "—" });
        save(); render(); toast(t("msg.customerAdded"));
        return null;
      });
  }

  function newTicket() {
    openModal(t("m.newTicket"), `
      <label class="mf"><span>${t("f.customer")}</span><select name="customer">${customerOpts()}</select></label>
      <div class="mf-row">
        <label class="mf"><span>${t("f.appliance")}</span><select name="product">${productOpts(false)}</select></label>
        <label class="mf"><span>${t("f.job")}</span><select name="job"><option value="install">${t("job.install")}</option><option value="repair">${t("job.repair")}</option><option value="maintenance">${t("job.maintenance")}</option></select></label>
      </div>
      <div class="mf-row">
        <label class="mf"><span>${t("f.tech")}</span><select name="tech"><option value="">${t("unassigned")}</option>${TECHS.map((n) => `<option>${n}</option>`).join("")}</select></label>
        <label class="mf"><span>${t("f.date")}</span><input type="date" name="date" value="${today}"></label>
      </div>
      <label class="mf"><span>${t("f.note")}</span><textarea name="note" rows="2" maxlength="140"></textarea></label>`,
      t("btn.create"),
      (fd) => {
        const tech = fd.get("tech");
        db.tickets.push({ id: "SV-0" + db.seq.sv++, customer: fd.get("customer"), product: fd.get("product"), job: fd.get("job"), tech, date: fd.get("date") || today, status: tech ? "scheduled" : "open", note: (fd.get("note") || "").trim() });
        save(); render(); toast(t("msg.ticketCreated"));
        return null;
      });
  }

  function moveTicket(id, dir) {
    const tk = db.tickets.find((x) => x.id === id);
    const i = TICKET_ST.indexOf(tk.status) + dir;
    if (i < 0 || i >= TICKET_ST.length) return;
    tk.status = TICKET_ST[i];
    save(); render(); toast(`${t("msg.moved")} ${t("st." + tk.status)}`);
  }

  /* ======================================================
     Views
     ====================================================== */
  let view = "overview";
  let orderFilter = "all";
  const query = () => $("search").value.trim().toLowerCase();
  const match = (...fields) => { const q = query(); return !q || fields.join(" ").toLowerCase().includes(q); };
  const table = (head, rows) => rows.length
    ? `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`
    : `<div class="table-wrap"><p class="empty">${t("empty")}</p></div>`;

  function vOverview() {
    const thisM = monthKey(today);
    const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1);
    const lastM = iso(d).slice(0, 7);
    const sumMonth = (m) => db.orders.filter((o) => monthKey(o.date) === m).reduce((s, o) => s + total(o), 0);
    const salesNow = sumMonth(thisM), salesLast = sumMonth(lastM);
    const change = salesLast ? Math.round(((salesNow - salesLast) / salesLast) * 100) : 0;
    const ordersNow = db.orders.filter((o) => monthKey(o.date) === thisM).length;
    const openJobs = db.tickets.filter((x) => x.status !== "done");
    const todayJobs = openJobs.filter((x) => x.date === today).length;
    const low = db.products.filter((p) => stockState(p) !== "ok");

    // last 6 months chart
    const months = [];
    for (let i = 5; i >= 0; i--) { const m = new Date(); m.setDate(1); m.setMonth(m.getMonth() - i); months.push(iso(m).slice(0, 7)); }
    const vals = months.map(sumMonth);
    const max = Math.max(...vals, 1);
    const mLabel = (m) => new Date(m + "-01T00:00:00").toLocaleDateString(lang === "zh" ? "zh-CN" : "en-MY", { month: "short" });
    const bars = months.map((m, i) => `<div class="bar${m === thisM ? " now" : ""}"><b>${vals[i] ? "RM " + Math.round(vals[i] / 1000) + "k" : "—"}</b><i style="height:${Math.round((vals[i] / max) * 78) + 2}%"></i><span>${esc(mLabel(m))}</span></div>`).join("");

    const recent = db.orders.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, 5)
      .map((o) => `<li><span class="id">${o.id}</span><span class="grow">${esc(cname(o.customer))} <span class="muted">· ${esc(pname(o.items[0].product))}</span></span><b>${money(total(o))}</b>${badge(o.status)}</li>`).join("");
    const lowList = low.length
      ? low.map((p) => `<li><span class="grow">${esc(p.name[lang] || p.name.en)} <span class="muted">· ${p.stock}/${p.reorder}</span></span>${badge(stockState(p))}<button class="btn-mini pri" data-act="reorder" data-id="${p.id}">${t("btn.reorder")}</button></li>`).join("")
      : `<li class="muted">${t("ov.noneLow")}</li>`;
    const counts = TICKET_ST.map((st) => `<div><b>${db.tickets.filter((x) => x.status === st).length}</b><small>${t("st." + st)}</small></div>`).join("");

    return `
      <div class="row-head"><h2></h2><button class="btn-mini mobile-reset" data-act="reset">${t("reset")}</button><button class="btn-pri" data-act="newOrder">${t("btn.newOrder")}</button></div>
      <div class="kpis">
        <div class="kpi"><small>${t("ov.sales")}</small><b>${money(salesNow)}</b><em>${change >= 0 ? "▲" : "▼"} ${Math.abs(change)}% ${t("ov.vsLast")}</em></div>
        <div class="kpi"><small>${t("ov.orders")}</small><b>${ordersNow}</b><em>${db.orders.filter((o) => o.status !== "delivered").length} ${t("ov.pending")}</em></div>
        <div class="kpi ${openJobs.length ? "warn" : ""}"><small>${t("ov.jobs")}</small><b>${openJobs.length}</b><em>${todayJobs} ${t("ov.today")}</em></div>
        <div class="kpi ${low.length ? "bad" : ""}"><small>${t("ov.low")}</small><b>${low.length}</b><em>${low.length ? t("ov.needReorder") : t("ov.allGood")}</em></div>
      </div>
      <div class="grid-2">
        <div class="card"><h2>${t("ov.chart")}</h2><div class="chart">${bars}</div></div>
        <div class="card"><h2>${t("ov.service")}</h2><div class="stat-row">${counts}</div><p style="margin:14px 0 0"><a href="#tickets" class="btn-mini">${t("ov.viewAll")}</a></p></div>
      </div>
      <div class="grid-2">
        <div class="card"><h2>${t("ov.recent")}</h2><ul class="mini-list">${recent}</ul><p style="margin:10px 0 0"><a href="#orders" class="btn-mini">${t("ov.viewAll")}</a></p></div>
        <div class="card"><h2>${t("ov.lowList")}</h2><ul class="mini-list">${lowList}</ul></div>
      </div>`;
  }

  function vOrders() {
    const list = db.orders.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
      .filter((o) => orderFilter === "all" || o.status === orderFilter)
      .filter((o) => match(o.id, cname(o.customer), o.items.map((it) => pname(it.product)).join(" ")));
    const chip = (st) => `<button class="chip" data-act="filter" data-id="${st}" aria-pressed="${orderFilter === st}">${t(st === "all" ? "all" : "st." + st)}<span class="n">${st === "all" ? db.orders.length : db.orders.filter((o) => o.status === st).length}</span></button>`;
    const rows = list.map((o) => `<tr>
      <td><span class="id">${o.id}</span></td><td>${fmtDate(o.date)}</td><td>${esc(cname(o.customer))}</td>
      <td class="wrap">${o.items.map((it) => `${esc(pname(it.product))} × ${it.qty}`).join(", ")}</td>
      <td class="num">${money(total(o))}</td>
      <td><select class="status-select" data-act="orderStatus" data-id="${o.id}" aria-label="${t("col.status")}">${ORDER_ST.map((st) => `<option value="${st}"${st === o.status ? " selected" : ""}>${t("st." + st)}</option>`).join("")}</select></td></tr>`);
    return `
      <div class="row-head"><div class="chips">${["all", ...ORDER_ST].map(chip).join("")}</div><span style="margin-left:auto"></span><button class="btn-pri" data-act="newOrder">${t("btn.newOrder")}</button></div>
      ${table(`<th>${t("col.order")}</th><th>${t("col.date")}</th><th>${t("col.customer")}</th><th>${t("col.items")}</th><th class="num">${t("col.total")}</th><th>${t("col.status")}</th>`, rows)}`;
  }

  function vInventory() {
    const rows = db.products.filter((p) => match(p.sku, p.name.en, p.name.zh, t("cat." + p.cat))).map((p) => `<tr>
      <td><span class="id">${p.sku}</span></td><td>${esc(p.name[lang] || p.name.en)}</td><td>${t("cat." + p.cat)}</td>
      <td class="num">${money(p.price)}</td><td class="num"><b>${p.stock}</b></td><td class="num">${p.reorder}</td>
      <td>${badge(stockState(p))}</td>
      <td><button class="btn-mini${stockState(p) !== "ok" ? " pri" : ""}" data-act="reorder" data-id="${p.id}">${t("btn.reorder")}</button></td></tr>`);
    const pos = db.purchases.slice().reverse().filter((x) => match(x.id, pname(x.product), x.supplier)).map((x) => `<tr>
      <td><span class="id">${x.id}</span></td><td>${fmtDate(x.date)}</td><td>${esc(pname(x.product))}</td><td class="num">${x.qty}</td>
      <td>${esc(x.supplier)}</td><td>${badge(x.status)}</td>
      <td>${x.status === "ordered" ? `<button class="btn-mini pri" data-act="receive" data-id="${x.id}">${t("btn.received")}</button>` : ""}</td></tr>`);
    return `
      <div class="row-head"><h2>${t("inv.title")}</h2></div>
      ${table(`<th>${t("col.sku")}</th><th>${t("col.product")}</th><th>${t("col.category")}</th><th class="num">${t("col.price")}</th><th class="num">${t("col.stock")}</th><th class="num">${t("col.reorder")}</th><th>${t("col.status")}</th><th></th>`, rows)}
      <div class="row-head" style="margin-top:28px"><h2>${t("po.title")}</h2></div>
      ${pos.length ? table(`<th>${t("col.po")}</th><th>${t("col.date")}</th><th>${t("col.product")}</th><th class="num">${t("col.qty")}</th><th>${t("col.supplier")}</th><th>${t("col.status")}</th><th></th>`, pos) : `<div class="table-wrap"><p class="empty">${t("po.none")}</p></div>`}`;
  }

  function vCustomers() {
    const rows = db.customers.filter((c) => match(c.name, c.area, c.phone, t("type." + c.type))).map((c) => {
      const os = db.orders.filter((o) => o.customer === c.id);
      const open = db.tickets.filter((x) => x.customer === c.id && x.status !== "done").length;
      return `<tr><td><b>${esc(c.name)}</b></td><td><span class="badge b-type">${t("type." + c.type)}</span></td><td>${esc(c.area)}</td><td>${esc(c.phone)}</td>
        <td class="num">${os.length}</td><td class="num">${money(os.reduce((s, o) => s + total(o), 0))}</td><td class="num">${open || "—"}</td>
        <td><button class="btn-mini" data-act="orderFor" data-id="${c.id}">${t("btn.newOrder")}</button></td></tr>`;
    });
    return `
      <div class="row-head"><h2></h2><button class="btn-pri" data-act="addCustomer">${t("btn.addCustomer")}</button></div>
      ${table(`<th>${t("col.name")}</th><th>${t("col.type")}</th><th>${t("col.area")}</th><th>${t("col.phone")}</th><th class="num">${t("col.orders")}</th><th class="num">${t("col.spent")}</th><th class="num">${t("col.open")}</th><th></th>`, rows)}`;
  }

  function vTickets() {
    const list = db.tickets.filter((x) => match(x.id, cname(x.customer), pname(x.product), x.tech, x.note, t("job." + x.job)));
    const techs = TECHS.map((n) => `<span class="tech"><span class="avatar">${n.split(" ").map((w) => w[0]).join("")}</span>${n} <small>${db.tickets.filter((x) => x.tech === n && x.status !== "done").length} ${t("tech.active")}</small></span>`).join("");
    const cols = TICKET_ST.map((st, i) => {
      const cards = list.filter((x) => x.status === st).sort((a, b) => a.date.localeCompare(b.date)).map((x) => `
        <article class="tcard">
          <header><span class="id">${x.id}</span><span class="badge b-type">${t("job." + x.job)}</span></header>
          <p><b>${esc(cname(x.customer))}</b></p>
          <p class="muted">${esc(pname(x.product))}${x.note ? " · " + esc(x.note) : ""}</p>
          <footer>
            <span class="who">${x.tech ? esc(x.tech) : t("unassigned")} · ${fmtDate(x.date)}</span>
            <span>
              <button class="btn-mini" data-act="move" data-id="${x.id}" data-dir="-1" aria-label="${t("prev")}" ${i === 0 ? "disabled" : ""}>←</button>
              <button class="btn-mini pri" data-act="move" data-id="${x.id}" data-dir="1" aria-label="${t("next")}" ${i === TICKET_ST.length - 1 ? "disabled" : ""}>→</button>
            </span>
          </footer>
        </article>`).join("");
      return `<section class="col"><h3>${t("st." + st)}<span>${list.filter((x) => x.status === st).length}</span></h3>${cards}</section>`;
    }).join("");
    return `
      <div class="row-head"><div class="techs">${techs}</div><span style="margin-left:auto"></span><button class="btn-pri" data-act="newTicket">${t("btn.newTicket")}</button></div>
      <div class="board">${cols}</div>`;
  }

  const VIEWS = { overview: vOverview, orders: vOrders, inventory: vInventory, customers: vCustomers, tickets: vTickets };

  /* ======================================================
     Render & events
     ====================================================== */
  function renderShell() {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $("search").placeholder = t("search");
    const low = db.products.filter((p) => stockState(p) !== "ok").length;
    const jobs = db.tickets.filter((x) => x.status === "open").length;
    $("badgeLow").hidden = !low; $("badgeLow").textContent = low;
    $("badgeJobs").hidden = !jobs; $("badgeJobs").textContent = jobs;
  }

  function render() {
    renderShell();
    document.querySelectorAll(".side-nav a").forEach((a) => {
      const on = a.dataset.view === view;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      if (on && window.matchMedia("(max-width: 860px)").matches) a.scrollIntoView({ block: "nearest", inline: "center" });
    });
    $("viewTitle").textContent = t("nav." + view);
    $("view").innerHTML = VIEWS[view]();
  }

  function route() {
    const h = location.hash.replace("#", "");
    view = VIEWS[h] ? h : "overview";
    $("search").value = "";
    render();
  }

  $("view").addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || el.tagName === "SELECT") return;
    const id = el.dataset.id;
    switch (el.dataset.act) {
      case "newOrder": newOrder(); break;
      case "orderFor": newOrder(id); break;
      case "reorder": reorder(id); break;
      case "receive": receive(id); break;
      case "addCustomer": addCustomer(); break;
      case "newTicket": newTicket(); break;
      case "move": moveTicket(id, parseInt(el.dataset.dir, 10)); break;
      case "filter": orderFilter = id; render(); break;
      case "reset": resetDemo(); break;
    }
  });
  $("view").addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.act !== "orderStatus") return;
    const o = db.orders.find((x) => x.id === el.dataset.id);
    o.status = el.value;
    save(); render(); toast(t("msg.status"));
  });

  let searchTimer;
  $("search").addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { $("view").innerHTML = VIEWS[view](); }, 120);
  });

  function resetDemo() {
    if (!confirm(t("resetConfirm"))) return;
    db = seed(); save(); orderFilter = "all"; render(); toast(t("msg.reset"));
  }
  $("resetBtn").addEventListener("click", resetDemo);

  $("langToggle").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    try { localStorage.setItem("zt-lang", lang); } catch (e) { /* ignore */ }
    render();
  });

  window.addEventListener("hashchange", route);
  route();
})();
