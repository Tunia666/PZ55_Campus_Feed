const list = document.querySelector("#list");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const reload = document.querySelector("#reload");
const important = document.querySelector("#important");
let announcements = [];

function makeCard(item) {
  const card = document.createElement("article");
  card.className = "item";
  const meta = document.createElement("div");
  meta.className = "meta";
  const badge = document.createElement("span");
  badge.className = "pill";
  badge.textContent = item.category;
  const date = document.createElement("time");
  date.dateTime = item.date;
  date.textContent = item.date;
  const title = document.createElement("h3");
  title.textContent = item.title;
  const desc = document.createElement("p");
  desc.textContent = item.description;
  meta.append(badge, date);
  card.append(meta, title, desc);
  return card;
}

function renderAnnouncements() {
  const visible = important.checked
    ? announcements.filter(item => item.category === "Важно")
    : announcements;
  list.replaceChildren(...visible.map(makeCard));
  count.textContent = visible.length;
  if (!visible.length) {
    status.textContent = important.checked ? "Важных объявлений нет." : "Объявлений пока нет.";
  } else {
    status.textContent = important.checked ? "Показаны только важные объявления." : "Лента обновлена.";
  }
}

async function loadAnnouncements() {
  status.textContent = "Загрузка объявлений…";
  status.classList.remove("error");
  reload.disabled = true;
  important.disabled = true;
  count.textContent = "—";
  list.replaceChildren();
  try {
    const response = await fetch("/api/announcements");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { items } = await response.json();
    announcements = items;
    renderAnnouncements();
    important.disabled = false;
  } catch (error) {
    status.textContent = "Не удалось загрузить объявления. Попробуйте обновить ленту.";
    status.classList.add("error");
    console.error(error);
  } finally {
    reload.disabled = false;
  }
}
important.addEventListener("change", renderAnnouncements);
reload.addEventListener("click", loadAnnouncements);
loadAnnouncements();
