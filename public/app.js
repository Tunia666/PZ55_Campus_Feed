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

    if (!response.ok) {
      throw new Error(`Ошибка сервера: HTTP ${response.status}`);
    }
    const data = await response.json();
    const items = Array.isArray(data.items) ? data.items : [];
    const cards = items.map((item) => makeCard(item));
    list.replaceChildren(...cards);
    count.textContent = items.length;
    if (items.length === 0) {
      status.textContent = "Объявлений пока нет.";
    } else {
      status.textContent = `Загружено объявлений: ${items.length}`;
    }
  } catch (error) {
    status.textContent = "Не удалось загрузить объявления. Проверьте сервер.";
    status.classList.add("error");
    count.textContent = "0";
    console.error(error);
  } finally {
    reload.disabled = false;
  }
}

reload.addEventListener("click", loadAnnouncements);
loadAnnouncements();
