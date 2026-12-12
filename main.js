const $ = (id) => document.getElementById(id);


/* ---------- TIL (En / Ru / Uz) ---------- */
const I18N = {
  uz: { sub:"Xodimlar uchun kirish", idlogin:"whydots ID orqali kirish", or:"yoki", login:"Login", pass:"Parol", enter:"Kirish",
    err:"Login yoki parol noto'g'ri", g_students:"O'quvchilar guruhi", notconn:"ulanmagan", g_parents:"Ota-onalar guruhi", conn:"ulangan",
    delg:"Guruhni o'chirish", l_dir:"YO'NALISH", l_time:"DARS VAQTI", l_days:"DARS KUNLARI", l_room:"DARS HONASI", l_term:"MUDDAT", l_count:"DARSLAR SONI",
    empty:"Guruh yo'q. Chap tomondagi + tugmasini bosib guruh qo'shing.", fam:"Familiya", ism:"Ism", addS:"+ O'quvchi qo'shish",
    m_title:"Yangi guruh", m_course:"Kurs", m_name:"Guruh nomi", m_time:"Dars vaqti", m_days:"Dars kunlari", m_room:"Dars honasi", m_start:"Boshlanish sanasi",
    o_ai:"AI (3 oy)", o_fs:"Full Stack (12 oy)", cancel:"Bekor qilish", saveb:"Saqlash", month:"oy",
    wd1:"Du", wd2:"Se", wd3:"Ch", wd4:"Pa", wd5:"Ju", wd6:"Sh", wd0:"Ya",
    t_list:"O'quvchilar ro'yxati", t_arch:"Arxiv", t_tg:"Telegram", tg_add:"+ username", tg_prompt:"Telegram username (masalan: @username). Bo'sh qoldirsangiz o'chadi.", tgph:"Telegram @username", t_ph:"Telefon", ph_add:"+ raqam", ph_prompt:"Telefon raqami (masalan: +998 90 123 45 67). Bo'sh qoldirsangiz o'chadi.", phph:"Telefon +998...", t_pay:"Oylik to'lov", p_fee:"Summa", p_cur:"so'm", p_yes:"To'landi", p_no:"Hali to'lamadi", p_paid:"To'laganlar", p_got:"Yig'ildi", p_debt:"Qarz", nav_pay:"To'lov", nav_gr:"Baholar", avg:"O'rtacha", c_pay:"To'lov tarixi", c_note:"Izoh", close:"Yopish", t_pct:"Davomat", rem:"Eslatish", toast:"Matn nusxalandi. Telegramda Ctrl+V bilan joylashtiring.",
    mon:["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],
    remMsg:(f,m,s)=>`Assalomu alaykum, ${f}! ${m} oyi uchun ${s} so'm to'lov hali qilinmagan. Iltimos, to'lovni amalga oshirib qo'ying. Rahmat!`,
    bkp:"Zaxira", rst:"Tiklash", cbk:"Hamma ma'lumot shu fayldagi bilan almashtiriladi. Davom etasizmi?", badf:"Fayl noto'g'ri yoki buzilgan", nodays:"Bu oyda dars kuni yo'q. Yuqorida dars kunlarini tanlang.",
    cdelg:(n)=>`"${n}" guruhini o'chirasizmi?`, cdels:"O'quvchini o'chirasizmi?", fill:"Nom, vaqt, dars kunlari va sanani to'ldiring",
    hint:(a,b,n)=>`Oylar avtomatik qo'shiladi: ${a} dan ${b} gacha (${n} oy)` },
  en: { sub:"Staff login", idlogin:"Sign in with whydots ID", or:"or", login:"Login", pass:"Password", enter:"Sign in",
    err:"Wrong login or password", g_students:"Students group", notconn:"not connected", g_parents:"Parents group", conn:"connected",
    delg:"Delete group", l_dir:"DIRECTION", l_time:"LESSON TIME", l_days:"LESSON DAYS", l_room:"ROOM", l_term:"PERIOD", l_count:"LESSONS",
    empty:"No groups. Press the + button on the left to add one.", fam:"Last name", ism:"First name", addS:"+ Add student",
    m_title:"New group", m_course:"Course", m_name:"Group name", m_time:"Lesson time", m_days:"Lesson days", m_room:"Room", m_start:"Start date",
    o_ai:"AI (3 months)", o_fs:"Full Stack (12 months)", cancel:"Cancel", saveb:"Save", month:"months",
    wd1:"Mo", wd2:"Tu", wd3:"We", wd4:"Th", wd5:"Fr", wd6:"Sa", wd0:"Su",
    t_list:"Students", t_arch:"Archive", t_tg:"Telegram", tg_add:"+ username", tg_prompt:"Telegram username (e.g. @username). Leave empty to remove.", tgph:"Telegram @username", t_ph:"Phone", ph_add:"+ number", ph_prompt:"Phone number (e.g. +998 90 123 45 67). Leave empty to remove.", phph:"Phone +998...", t_pay:"Monthly payment", p_fee:"Amount", p_cur:"UZS", p_yes:"Paid", p_no:"Not paid yet", p_paid:"Paid", p_got:"Collected", p_debt:"Debt", nav_pay:"Payments", nav_gr:"Grades", avg:"Average", c_pay:"Payment history", c_note:"Note", close:"Close", t_pct:"Attendance", rem:"Remind", toast:"Text copied. Paste it in Telegram with Ctrl+V.",
    mon:["January","February","March","April","May","June","July","August","September","October","November","December"],
    remMsg:(f,m,s)=>`Hello, ${f}! The payment of ${s} UZS for ${m} has not been received yet. Please make the payment. Thank you!`,
    bkp:"Backup", rst:"Restore", cbk:"All data will be replaced with the data from this file. Continue?", badf:"The file is invalid or corrupted", nodays:"No lesson days this month. Choose lesson days above.",
    cdelg:(n)=>`Delete group "${n}"?`, cdels:"Delete this student?", fill:"Fill in name, time, lesson days and date",
    hint:(a,b,n)=>`Months are added automatically: ${a} to ${b} (${n} months)` },
  ru: { sub:"Вход для сотрудников", idlogin:"Войти через whydots ID", or:"или", login:"Логин", pass:"Пароль", enter:"Войти",
    err:"Неверный логин или пароль", g_students:"Группа учеников", notconn:"не подключена", g_parents:"Группа родителей", conn:"подключена",
    delg:"Удалить группу", l_dir:"НАПРАВЛЕНИЕ", l_time:"ВРЕМЯ УРОКА", l_days:"ДНИ УРОКОВ", l_room:"КАБИНЕТ", l_term:"СРОК", l_count:"КОЛ-ВО УРОКОВ",
    empty:"Групп нет. Нажмите + слева, чтобы добавить.", fam:"Фамилия", ism:"Имя", addS:"+ Добавить ученика",
    m_title:"Новая группа", m_course:"Курс", m_name:"Название группы", m_time:"Время урока", m_days:"Дни уроков", m_room:"Кабинет", m_start:"Дата начала",
    o_ai:"AI (3 мес.)", o_fs:"Full Stack (12 мес.)", cancel:"Отмена", saveb:"Сохранить", month:"мес.",
    wd1:"Пн", wd2:"Вт", wd3:"Ср", wd4:"Чт", wd5:"Пт", wd6:"Сб", wd0:"Вс",
    t_list:"Список учеников", t_arch:"Архив", t_tg:"Telegram", tg_add:"+ username", tg_prompt:"Telegram username (например: @username). Пусто — удалить.", tgph:"Telegram @username", t_ph:"Телефон", ph_add:"+ номер", ph_prompt:"Номер телефона (например: +998 90 123 45 67). Пусто — удалить.", phph:"Телефон +998...", t_pay:"Ежемесячная оплата", p_fee:"Сумма", p_cur:"сум", p_yes:"Оплачено", p_no:"Ещё не оплатил", p_paid:"Оплатили", p_got:"Собрано", p_debt:"Долг", nav_pay:"Оплата", nav_gr:"Оценки", avg:"Средний", c_pay:"История оплат", c_note:"Заметка", close:"Закрыть", t_pct:"Посещ.", rem:"Напомнить", toast:"Текст скопирован. Вставьте в Telegram (Ctrl+V).",
    mon:["январь","февраль","март","апрель","май","июнь","июль","август","сентябрь","октябрь","ноябрь","декабрь"],
    remMsg:(f,m,s)=>`Здравствуйте, ${f}! Оплата за ${m} в размере ${s} сум ещё не поступила. Пожалуйста, внесите оплату. Спасибо!`,
    bkp:"Копия", rst:"Восстановить", cbk:"Все данные будут заменены данными из этого файла. Продолжить?", badf:"Файл неверный или повреждён", nodays:"В этом месяце нет уроков. Выберите дни уроков выше.",
    cdelg:(n)=>`Удалить группу «${n}»?`, cdels:"Удалить ученика?", fill:"Заполните название, время, дни и дату",
    hint:(a,b,n)=>`Месяцы добавляются автоматически: с ${a} по ${b} (${n} мес.)` },
};
let lang = localStorage.getItem("whydost_lang") || "uz";
if (!I18N[lang]) lang = "uz";
const t = (k, ...a) => { const v = (I18N[lang][k] !== undefined ? I18N[lang] : I18N.uz)[k]; return typeof v === "function" ? v(...a) : v; };
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach((e) => (e.textContent = t(e.dataset.i)));
  document.querySelectorAll("[data-ph]").forEach((e) => (e.placeholder = t(e.dataset.ph)));
  document.querySelectorAll(".langs span").forEach((s) => s.classList.toggle("act", s.dataset.l === lang));
  $("err").textContent = "";
  if (!$("app").classList.contains("hidden")) render();
}
document.querySelector(".langs").addEventListener("click", (e) => {
  const s = e.target.closest("span[data-l]"); if (!s) return;
  lang = s.dataset.l; localStorage.setItem("whydost_lang", lang); applyLang();
});

/* ---------- LOGIN ---------- */
const phone = $("phone"), pass = $("pass"), btn = $("loginBtn");
function check() {
  btn.classList.toggle("on", phone.value.trim().length > 0 && pass.value.trim().length > 0);
}
phone.addEventListener("input", () => { check(); $("err").textContent = ""; });
pass.addEventListener("input", check);
pass.addEventListener("keydown", (e) => e.key === "Enter" && login());
$("eye").addEventListener("click", () => { pass.type = pass.type === "password" ? "text" : "password"; });
btn.addEventListener("click", login);
function login() {
  if (!btn.classList.contains("on")) return;
  if (phone.value.trim() !== "Roma" || pass.value !== "0000") {
    $("err").textContent = t("err");
    return;
  }
  $("err").textContent = "";
  localStorage.setItem("whydost_auth", "1");
  showApp();
}
function showApp() {
  $("login").classList.add("hidden");
  $("app").classList.remove("hidden");
  render();
}
$("logout").addEventListener("click", () => {
  localStorage.removeItem("whydost_auth");
  $("app").classList.add("hidden");
  $("login").classList.remove("hidden");
  pass.value = ""; check();
});

/* ---------- YORDAMCHILAR ---------- */
const KEY = "whydost_state_v2";
const MN = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const WD = [["Du",1],["Se",2],["Ch",3],["Pa",4],["Ju",5],["Sh",6],["Ya",0]];
const COURSES = { ai: { name: "AI", months: 3 }, fs: { name: "Full Stack", months: 12 } };
const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => { const [a, b, c] = s.split("-").map(Number); return new Date(a, b - 1, c); };
const dm = (s) => `${s.slice(8)}.${s.slice(5, 7)}`;
const fmtFull = (d) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${String(d.getFullYear()).slice(2)}`;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- HOLAT ---------- */
// o'quvchilarning Telegram va telefon ma'lumotlari
const defKey = (n, f) => (n + " " + f).trim().toLowerCase();
const DEF = {
  "abdurasulov shamshodbek": { tg: "nikto_211",         ph: "998938558591" },
  "akramjonov islombek":     { tg: "Muttted",           ph: "998507860384", photo: "data:image/jpeg;base64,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" },
  "abdujamilov usmon":       { tg: "reactmini8",        ph: "998945972646", photo: "data:image/jpeg;base64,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" },
  "xokimjonov abdurasul":    { tg: "Lalalaalalaalalaa", ph: "998908186178", photo: "data:image/jpeg;base64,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" },
};
function fillDefaults(s) {
  const fix = s.photoV !== 2; s.photoV = 2; // rasmlar bir marta yangilanadi
  s.groups.forEach((g) => (g.students || []).forEach((st) => {
    const d = DEF[defKey(st.name, st.first)];
    if (d) { if (st.tg === undefined) st.tg = d.tg; if (st.ph === undefined) st.ph = d.ph; if (fix) { if (d.photo) st.photo = d.photo; else delete st.photo; } else if (st.photo === undefined && d.photo) st.photo = d.photo; }
  }));
}
function seedStudents() {
  return [["Abdurasulov","Shamshodbek"],["Akramjonov","Islombek"],["Abdujamilov","Usmon"],["Xokimjonov","Abdurasul"]]
    .map(([name, first]) => ({ id: uid(), name, first, status: "Aktiv", ...(DEF[defKey(name, first)] || {}) }));
}
function mkGroup(o) {
  return Object.assign({ id: uid(), direction: "[New] " + COURSES[o.course].name, students: [], att: {} }, o);
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && Array.isArray(s.groups)) { fillDefaults(s); return s; }
  } catch (e) {}
  const base = { time: "10:10", days: [1, 3, 5], room: "Room 2", start: iso(new Date()) };
  const gs = [mkGroup({ ...base, name: "AI", course: "ai" }), mkGroup({ ...base, name: "Full Stack", course: "fs" })];
  gs.forEach((g) => (g.students = seedStudents()));
  return { groups: gs, cur: gs[0].id, photoV: 2 };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

let state = load();
const G = () => state.groups.find((g) => g.id === state.cur) || state.groups[0];

// kurs oxiri: oxirgi oyning oxirgi kuni (AI: 3 oy, Full Stack: 12 oy)
function endDate(g) {
  const s = parse(g.start);
  return new Date(s.getFullYear(), s.getMonth() + COURSES[g.course].months, 0);
}
function defMonth(g) {
  const s = parse(g.start), t = new Date();
  const i = (t.getFullYear() - s.getFullYear()) * 12 + t.getMonth() - s.getMonth();
  return Math.max(0, Math.min(COURSES[g.course].months - 1, i));
}
const viewMonth = (g) => Math.max(0, Math.min(COURSES[g.course].months - 1, g.mi !== undefined ? g.mi : defMonth(g)));
let mi = G() ? viewMonth(G()) : 0;
save();

// tanlangan oydagi dars sanalari (tanlangan hafta kunlari bo'yicha)
function lessons(g, m) {
  const s = parse(g.start), e = endDate(g);
  const first = new Date(s.getFullYear(), s.getMonth() + m, 1);
  const out = [];
  for (let d = new Date(first); d.getMonth() === first.getMonth(); d.setDate(d.getDate() + 1)) {
    if (d >= s && d <= e && g.days.includes(d.getDay())) out.push(iso(d));
  }
  return out;
}

function makeDays(el, arr, cb) {
  el.innerHTML = WD.map(([l, v]) => `<span data-v="${v}" class="${arr.includes(v) ? "on" : ""}">${t("wd" + v)}</span>`).join("");
  el.onclick = (e) => {
    const t = e.target.closest("span"); if (!t) return;
    const v = +t.dataset.v;
    cb(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  };
}

/* ---------- CHIZISH ---------- */
function render() {
  renderSide();
  const has = state.groups.length > 0, v = has ? state.view || "group" : "";
  $("content").classList.toggle("hidden", v !== "group");
  $("payView").classList.toggle("hidden", v !== "pay");
  $("gradeView").classList.toggle("hidden", v !== "grade");
  $("empty").classList.toggle("hidden", has);
  if (!has) return;
  renderTop(); renderMonths(); renderTable();
}

function renderSide() {
  const v = state.view || "group";
  $("groups").innerHTML = state.groups.map((g) =>
    `<div class="g ${v === "group" && G() && g.id === G().id ? "act" : ""}" data-id="${g.id}"><b>👥</b>${esc(g.name)}</div>`).join("");
  $("payNav").classList.toggle("act", v === "pay"); $("gradeNav").classList.toggle("act", v === "grade");
}

function renderTop() {
  const g = G(), c = COURSES[g.course];
  $("gTitle").value = g.name; $("dir").value = g.direction; $("time").value = g.time; $("room").value = g.room;
  $("course").textContent = `${c.name} · ${c.months} ${t("month")}`;
  makeDays($("days"), g.days, (d) => { g.days = d; save(); renderTop(); renderTable(); });
  $("muddat").textContent = `${fmtFull(parse(g.start))} – ${fmtFull(endDate(g))}`;
  let n = 0; for (let i = 0; i < c.months; i++) n += lessons(g, i).length;
  $("soni").textContent = n;
}

function renderMonths() {
  const g = G(), s = parse(g.start), dn = defMonth(g);
  const mh = Array.from({ length: COURSES[g.course].months }, (_, i) => {
    const d = new Date(s.getFullYear(), s.getMonth() + i, 1);
    return `<span data-i="${i}" class="${i === mi ? "act" : i > dn ? "dim" : ""}">${MN[d.getMonth()]} <small>${String(d.getFullYear()).slice(2)}</small></span>`;
  }).join("");
  $("months").innerHTML = mh; $("pMonths").innerHTML = mh; $("gMonths").innerHTML = mh;
}

// Telegram username: @, havola va bo'shliqlarni olib tashlaydi
const normTg = (v) => String(v || "").trim().replace(/^https?:\/\/(t\.me|telegram\.me)\//i, "").replace(/^@/, "").replace(/[/?#].*$/, "").replace(/[^A-Za-z0-9_]/g, "");
// Telefon: faqat raqamlar saqlanadi (9 ta raqam bo'lsa +998 qo'shiladi)
const normPh = (v) => { const d = String(v || "").replace(/\D/g, ""); return !d ? "" : d.length === 9 ? "998" + d : d; };
const fmtPh = (d) => d.length === 12 && d.startsWith("998") ? `+998 ${d.slice(3, 5)} ${d.slice(5, 8)} ${d.slice(8, 10)} ${d.slice(10)}` : "+" + d;
function phCell(s) {
  if (s.ph) return `<a class="tgl" href="tel:+${s.ph}">${fmtPh(s.ph)}</a><span class="tge" data-f="ph" data-id="${s.id}" title="✎">✎</span>`;
  return `<span class="tga" data-f="ph" data-id="${s.id}">${t("ph_add")}</span>`;
}
// davomat foizi: keldi / (keldi + kelmadi), faqat belgilangan kataklar bo'yicha
function pctCell(g, s) {
  let p = 0, a = 0; const pre = s.id + "|";
  for (const k in g.att) if (k.startsWith(pre)) { if (g.att[k] === 1) p++; else if (g.att[k] === 2) a++; }
  const n = p + a; if (!n) return `<span class="pct n">—</span>`;
  const v = Math.round((p * 100) / n);
  return `<span class="pct ${v < 70 ? "low" : ""}" title="${p}/${n}">${v}%</span>`;
}
function tgCell(s) {
  if (s.tg) return `<a class="tgl" href="https://t.me/${s.tg}" target="_blank" rel="noopener">✈ @${esc(s.tg)}</a><span class="tge" data-f="tg" data-id="${s.id}" title="✎">✎</span>`;
  return `<span class="tga" data-f="tg" data-id="${s.id}">${t("tg_add")}</span>`;
}

/* ---------- OYLIK TO'LOV ---------- */
const fmtMoney = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const feeOf = (g) => g.fee || 1100000;
function monthKey(g, m) { const s = parse(g.start), d = new Date(s.getFullYear(), s.getMonth() + m, 1); return d.getFullYear() + "-" + pad(d.getMonth() + 1); }
function renderPay() {
  const g = G(), mk = monthKey(g, mi), s = parse(g.start), d = new Date(s.getFullYear(), s.getMonth() + mi, 1);
  const pay = g.pay || {}, fee = feeOf(g), n = g.students.length;
  $("payTitle").textContent = t("t_pay");
  $("pGroups").innerHTML = state.groups.map((x) => `<span data-id="${x.id}" class="${x.id === g.id ? "act" : ""}">${esc(x.name)}</span>`).join("");
  $("fee").value = fmtMoney(fee);
  let paid = 0, h = "";
  g.students.forEach((st, i) => {
    const p = pay[st.id + "|" + mk]; if (p) paid++;
    h += `<tr><td class="n">${i + 1}. <b>${esc(st.name)}</b> ${esc(st.first)}</td><td class="amt">${fmtMoney(fee)} ${t("p_cur")}</td><td><span class="ps ${p ? "yes" : "no"}" data-id="${st.id}">${p ? "✓ " + t("p_yes") + (typeof p === "string" ? " · " + dm(p) : "") : t("p_no")}</span></td><td>${!p && st.tg ? `<span class="rem" data-id="${st.id}">✈ ${t("rem")}</span>` : ""}</td></tr>`;
  });
  $("payTbl").innerHTML = h;
  $("paySum").innerHTML = `<span>${t("p_paid")}: <b>${paid}/${n}</b></span><span>${t("p_got")}: <b>${fmtMoney(paid * fee)} ${t("p_cur")}</b></span><span>${t("p_debt")}: <b>${fmtMoney((n - paid) * fee)} ${t("p_cur")}</b></span>`;
}
$("pGroups").onclick = $("gGroups").onclick = (e) => {
  const t = e.target.closest("[data-id]"); if (!t) return;
  state.cur = t.dataset.id; mi = viewMonth(G()); save(); render();
};
$("payNav").onclick = () => { state.view = "pay"; save(); render(); };
let toastT;
function toast(m) { const el = $("toast"); el.textContent = m; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 3500); }
$("payTbl").onclick = (e) => {
  const r = e.target.closest(".rem");
  if (r) {
    const g = G(), st = g.students.find((x) => x.id === r.dataset.id); if (!st || !st.tg) return;
    const s = parse(g.start), d = new Date(s.getFullYear(), s.getMonth() + mi, 1);
    const msg = t("remMsg", st.first, t("mon")[d.getMonth()], fmtMoney(feeOf(g)));
    try { navigator.clipboard.writeText(msg).catch(() => {}); } catch (_) {}
    toast(t("toast"));
    window.open(`https://t.me/${st.tg}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    return;
  }
  const b = e.target.closest(".ps"); if (!b) return;
  const g = G(), k = b.dataset.id + "|" + monthKey(g, mi);
  g.pay = g.pay || {};
  if (g.pay[k]) delete g.pay[k]; else g.pay[k] = iso(new Date());
  save(); renderPay();
};
$("fee").onchange = () => {
  const v = parseInt($("fee").value.replace(/\D/g, ""), 10);
  if (v > 0) { G().fee = v; save(); }
  renderPay();
};

function renderTable() {
  const g = G(), ds = lessons(g, mi), td = iso(new Date());
  let h = `<tr><th class="l">${t("t_list")}</th><th>${t("t_tg")}</th><th>${t("t_ph")}</th><th>${t("t_pct")}</th><th>${t("t_arch")}</th>`;
  ds.forEach((d) => { h += `<th class="${d === td ? "today" : ""}">${dm(d)}<small>Raxmatulla.Q</small></th>`; });
  h += `</tr>`;
  g.students.forEach((s, i) => {
    h += `<tr><td class="n"><span class="d"></span><span class="nm">${i + 1}.</span><span class="sn" data-id="${s.id}">${avHtml(s)}${esc(s.name)} <em>${esc(s.first)}</em>${s.note ? " 📝" : ""}</span><span class="st">${s.status}</span><span class="x" data-id="${s.id}" title="O'chirish">×</span></td><td class="tg">${tgCell(s)}</td><td class="tg">${phCell(s)}</td><td>${pctCell(g, s)}</td><td></td>`;
    ds.forEach((d) => {
      const v = g.att[s.id + "|" + d] || 0;
      h += `<td class="${d === td ? "today" : ""}"><span class="cb ${v === 1 ? "p" : v === 2 ? "a" : ""}" data-k="${s.id}|${d}">${v === 1 ? "✓" : v === 2 ? "Y" : ""}</span></td>`;
    });
    h += `</tr>`;
  });
  $("tbl").innerHTML = h;
  $("note").textContent = ds.length ? "" : t("nodays");
  renderPay(); renderGrades();
}

/* ---------- HODISALAR ---------- */
$("groups").onclick = (e) => {
  const t = e.target.closest("[data-id]"); if (!t) return;
  state.cur = t.dataset.id; state.view = "group"; mi = viewMonth(G()); save(); render();
};
$("months").onclick = $("pMonths").onclick = $("gMonths").onclick = (e) => {
  const t = e.target.closest("span[data-i]"); if (!t) return;
  mi = +t.dataset.i; G().mi = mi; save(); renderMonths(); renderTable();
};
$("gTitle").oninput = (e) => { G().name = e.target.value; save(); renderSide(); };
$("dir").oninput = (e) => { G().direction = e.target.value; save(); };
$("time").oninput = (e) => { G().time = e.target.value; save(); };
$("room").oninput = (e) => { G().room = e.target.value; save(); };

$("delG").onclick = () => {
  const id = G().id;
  if (!confirm(t("cdelg", G().name))) return;
  state.groups = state.groups.filter((x) => x.id !== id);
  state.cur = state.groups[0] ? state.groups[0].id : null;
  if (G()) mi = viewMonth(G());
  save(); render();
};

// katakcha: bo'sh → keldi → kelmadi (Y) → bo'sh
$("tbl").onclick = (e) => {
  const sn = e.target.closest(".sn"); if (sn) return openCard(sn.dataset.id);
  const g = G(), c = e.target.closest(".cb");
  if (c) { const k = c.dataset.k; g.att[k] = ((g.att[k] || 0) + 1) % 3; save(); renderTable(); return; }
  const ed = e.target.closest(".tge, .tga");
  if (ed) {
    const s = g.students.find((x) => x.id === ed.dataset.id); if (!s) return;
    const f = ed.dataset.f;
    const v = prompt(t(f === "tg" ? "tg_prompt" : "ph_prompt"), f === "tg" ? (s.tg ? "@" + s.tg : "@") : (s.ph ? "+" + s.ph : "+998 "));
    if (v !== null) { if (f === "tg") s.tg = normTg(v); else s.ph = normPh(v); save(); renderTable(); }
    return;
  }
  const x = e.target.closest(".x");
  if (x && confirm(t("cdels"))) {
    g.students = g.students.filter((s) => s.id !== x.dataset.id); save(); renderTable();
  }
};

function addStudent() {
  const f = $("sFam").value.trim(), i = $("sIsm").value.trim();
  if (!f || !i) return;
  G().students.push({ id: uid(), name: f, first: i, status: "Aktiv", tg: normTg($("sTg").value), ph: normPh($("sPh").value) });
  save(); $("sFam").value = ""; $("sIsm").value = ""; $("sTg").value = ""; $("sPh").value = ""; renderTable(); $("sFam").focus();
}
$("sAdd").onclick = addStudent;
$("sIsm").addEventListener("keydown", (e) => { if (e.key === "Enter") $("sTg").focus(); });
$("sTg").addEventListener("keydown", (e) => { if (e.key === "Enter") $("sPh").focus(); });
$("sPh").addEventListener("keydown", (e) => { if (e.key === "Enter") addStudent(); });
$("sFam").addEventListener("keydown", (e) => { if (e.key === "Enter") $("sIsm").focus(); });

/* ---------- YANGI GURUH ---------- */
let tmpDays = [1, 3, 5], autoName = "AI";
function modalDays() { makeDays($("gDays"), tmpDays, (d) => { tmpDays = d; modalDays(); }); }
function hint() {
  const v = $("gStart").value; if (!v) { $("gHint").textContent = ""; return; }
  const c = COURSES[$("gCourse").value], s = parse(v), e = new Date(s.getFullYear(), s.getMonth() + c.months, 0);
  $("gHint").textContent = t("hint", `${MN[s.getMonth()]} ${String(s.getFullYear()).slice(2)}`, `${MN[e.getMonth()]} ${String(e.getFullYear()).slice(2)}`, c.months);
}
$("addG").onclick = () => {
  $("gCourse").value = "ai"; autoName = "AI"; $("gName").value = "AI";
  $("gTime").value = "10:10"; tmpDays = [1, 3, 5]; modalDays();
  $("gRoom").value = "Room 1"; $("gStart").value = iso(new Date()); hint();
  $("modal").classList.remove("hidden");
};
$("gCourse").onchange = () => {
  const n = COURSES[$("gCourse").value].name;
  if ($("gName").value === autoName) $("gName").value = n;
  autoName = n; hint();
};
$("gStart").onchange = hint;
$("gCancel").onclick = () => $("modal").classList.add("hidden");
$("gSave").onclick = () => {
  const name = $("gName").value.trim();
  if (!name || !tmpDays.length || !$("gStart").value || !$("gTime").value) {
    $("gHint").textContent = t("fill"); return;
  }
  const g = mkGroup({ name, course: $("gCourse").value, time: $("gTime").value, days: tmpDays, room: $("gRoom").value || "Room 1", start: $("gStart").value });
  state.groups.push(g); state.cur = g.id; state.view = "group"; mi = defMonth(g); save();
  $("modal").classList.add("hidden"); render();
};

/* ---------- BAHOLAR ---------- */
function avgOf(g, s) {
  const v = Object.keys(g.gr || {}).filter((k) => k.startsWith(s.id + "|")).map((k) => g.gr[k]);
  return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : "—";
}
function renderGrades() {
  const g = G(), ds = lessons(g, mi); g.gr = g.gr || {};
  $("gGroups").innerHTML = state.groups.map((x) => `<span data-id="${x.id}" class="${x.id === g.id ? "act" : ""}">${esc(x.name)}</span>`).join("");
  let h = `<tr><th class="l">${t("t_list")}</th>${ds.map((d) => `<th>${dm(d)}</th>`).join("")}<th>${t("avg")}</th></tr>`;
  g.students.forEach((s, i) => {
    h += `<tr><td class="n">${i + 1}. <b>${esc(s.name)}</b> ${esc(s.first)}</td>${ds.map((d) => `<td><input class="gi" data-k="${s.id}|${d}" value="${g.gr[s.id + "|" + d] ?? ""}" inputmode="numeric" maxlength="3"></td>`).join("")}<td class="avg">${avgOf(g, s)}</td></tr>`;
  });
  $("gTbl").innerHTML = h;
}
$("gTbl").onchange = (e) => {
  const i = e.target.closest(".gi"); if (!i) return;
  const g = G(); g.gr = g.gr || {}; const v = parseInt(i.value, 10);
  if (isNaN(v) || v < 0 || v > 100) { delete g.gr[i.dataset.k]; i.value = ""; } else g.gr[i.dataset.k] = v;
  save(); i.closest("tr").querySelector(".avg").textContent = avgOf(g, { id: i.dataset.k.split("|")[0] });
};
$("gradeNav").onclick = () => { state.view = "grade"; save(); render(); };

/* ---------- O'QUVCHI KARTASI, RASM, IZOH ---------- */
const ini = (s) => ((s.name || "")[0] || "") + ((s.first || "")[0] || "");
const avHtml = (s) => s.photo ? `<img class="av2" src="${s.photo}">` : `<span class="av2">${esc(ini(s))}</span>`;
let scId = null;
const cardStu = () => G().students.find((x) => x.id === scId);
function openCard(id) { scId = id; renderCard(); $("sc").classList.remove("hidden"); }
function renderCard() {
  const g = G(), s = cardStu(); if (!s) return;
  $("scImg").innerHTML = s.photo ? `<img class="avBig" src="${s.photo}">` : `<span class="avBig">${esc(ini(s))}</span>`;
  $("scName").textContent = `${s.name} ${s.first}`;
  $("scLinks").innerHTML = [s.tg ? `<a class="tgl" href="https://t.me/${s.tg}" target="_blank" rel="noopener">✈ @${esc(s.tg)}</a>` : "", s.ph ? `<a class="tgl" href="tel:+${s.ph}">${fmtPh(s.ph)}</a>` : ""].filter(Boolean).join(" · ");
  $("scStats").innerHTML = `<span>${t("t_pct")}: ${pctCell(g, s)}</span><span>${t("avg")}: <b>${avgOf(g, s)}</b></span>`;
  const st = parse(g.start), pay = g.pay || {};
  $("scPay").innerHTML = Array.from({ length: COURSES[g.course].months }, (_, i) => {
    const p = pay[s.id + "|" + monthKey(g, i)], d = new Date(st.getFullYear(), st.getMonth() + i, 1);
    return `<span class="ps ${p ? "yes" : "no"}">${MN[d.getMonth()]} ${String(d.getFullYear()).slice(2)}${p ? " ✓" : ""}</span>`;
  }).join("");
  $("scNote").value = s.note || "";
}
$("scNote").oninput = (e) => { const s = cardStu(); if (s) { s.note = e.target.value; save(); } };
$("scClose").onclick = () => { $("sc").classList.add("hidden"); renderTable(); };
$("sc").onclick = (e) => { if (e.target === $("sc")) $("scClose").onclick(); };
$("scFile").onchange = (e) => {
  const f = e.target.files[0], s = cardStu(); if (!f || !s) return;
  const im = new Image();
  im.onload = () => {
    const c = document.createElement("canvas"), S = 160, m = Math.min(im.width, im.height);
    c.width = c.height = S; c.getContext("2d").drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, S, S);
    s.photo = c.toDataURL("image/jpeg", 0.8); save(); renderCard(); URL.revokeObjectURL(im.src);
  };
  im.src = URL.createObjectURL(f); e.target.value = "";
};

/* ---------- TUNGI REJIM ---------- */
const root = document.documentElement;
if (localStorage.getItem("whydost_dark") === "1") root.classList.add("dark");
$("dk").textContent = root.classList.contains("dark") ? "☀" : "🌙";
$("dk").onclick = () => {
  const on = root.classList.toggle("dark");
  localStorage.setItem("whydost_dark", on ? "1" : "0"); $("dk").textContent = on ? "☀" : "🌙";
};

/* ---------- ZAXIRA NUSXA ---------- */
$("bkp").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 1)], { type: "application/json" }));
  a.download = `whydots-zaxira-${iso(new Date())}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("rst").onclick = () => $("rstFile").click();
$("rstFile").onchange = (e) => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const o = JSON.parse(r.result);
      if (!o || !Array.isArray(o.groups) || o.groups.some((g) => !COURSES[g.course] || typeof g.start !== "string")) throw 0;
    } catch (err) { return alert(t("badf")); }
    if (!confirm(t("cbk"))) return;
    const o = JSON.parse(r.result);
    o.groups.forEach((g) => { g.students = g.students || []; g.att = g.att || {}; g.pay = g.pay || {}; g.days = g.days || [1, 3, 5]; });
    state = o;
    if (state.groups.length && !state.groups.find((g) => g.id === state.cur)) state.cur = state.groups[0].id;
    mi = G() ? viewMonth(G()) : 0; save(); render();
  };
  r.readAsText(f); e.target.value = "";
};

/* ---------- BOSHLANISH ---------- */
applyLang();
if (localStorage.getItem("whydost_auth") === "1") showApp();  