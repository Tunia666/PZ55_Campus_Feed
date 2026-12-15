const list = document.querySelector("#list");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const reload = document.querySelector("#reload");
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
async function loadAnnouncements() {
  status.textContent = "Загрузка объявлений…";
  status.classList.remove("error");
  reload.disabled = true;
  list.replaceChildren();
  try {
    const response = await fetch("/api/announcements");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { items } = await response.json();
    list.append(...items.map(makeCard));
    count.textContent = items.length;
    status.textContent = items.length ? "Лента обновлена." : "Объявлений пока нет.";
  } catch (error) {
    count.textContent = "—";
    status.textContent = "Не удалось загрузить объявления. Попробуйте обновить ленту.";
    status.classList.add("error");
    console.error(error);
  } finally {
    reload.disabled = false;
  }
}
reload.addEventListener("click", loadAnnouncements);
// TODO 7: загрузите данные при первом открытии страницы.
