const list = document.querySelector("#list");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const reload = document.querySelector("#reload");
const importantOnly = document.querySelector("#important-only");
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
  const visible = importantOnly.checked
    ? announcements.filter((item) => item.category === "Важно")
    : announcements;

  list.replaceChildren(...visible.map(makeCard));
  count.textContent = announcements.length;
  if (visible.length === 0) {
    status.textContent = importantOnly.checked && announcements.length > 0
      ? "Важных объявлений нет"
      : "Объявлений пока нет";
    return;
  }
  status.textContent = importantOnly.checked
    ? `Показано важных объявлений: ${visible.length} из ${announcements.length}`
    : "Лента загружена";
}

async function loadAnnouncements() {
  status.textContent = "Загрузка объявлений…";
  status.classList.remove("error");
  reload.disabled = true;
  importantOnly.disabled = true;
  count.textContent = "—";
  list.replaceChildren();
  try {
    // TODO 1: отправьте GET-запрос на /api/announcements с помощью fetch.
    const response = await fetch("/api/announcements");
    // TODO 2: проверьте response.ok; при ошибке выбросьте Error.
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    // TODO 3: получите JSON и извлеките массив items.
    const { items } = await response.json();
    if (!Array.isArray(items)) throw new Error("В ответе нет массива объявлений");
    announcements = items;
    // TODO 4: создайте карточки через makeCard и добавьте их в list.
    // TODO 5: обновите count и status (учтите пустой массив).
    renderAnnouncements();
    importantOnly.disabled = false;
  } catch (error) {
    // TODO 6: покажите понятное сообщение об ошибке и добавьте класс error.
    status.textContent = "Не удалось загрузить объявления, попробуйте обновить ленту";
    status.classList.add("error");
    console.error(error);
  } finally {
    reload.disabled = false;
  }
}
reload.addEventListener("click", loadAnnouncements);
// TODO 7: загрузите данные при первом открытии страницы.
importantOnly.addEventListener("change", renderAnnouncements);
loadAnnouncements();
