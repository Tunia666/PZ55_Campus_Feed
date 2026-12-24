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
    // TODO 1: отправьте GET-запрос на /api/announcements с помощью fetch.
    const response = await fetch("/api/announcements");

    // TODO 2: проверьте response.ok; при ошибке выбросьте Error.
    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }

    // TODO 3: получите JSON и извлеките массив items.
    const data = await response.json();
    const items = Array.isArray(data) ? data : data.items || [];

    // TODO 4: создайте карточки через makeCard и добавьте их в list.
    const cards = items.map((item) => makeCard(item));
    list.append(...cards);

    // TODO 5: обновите count и status (учтите пустой массив).
    count.textContent = `Всего объявлений: ${items.length}`;
    status.textContent =
      items.length === 0 ? "Объявлений пока нет." : "Объявления загружены.";
  } catch (error) {
    // TODO 6: покажите понятное сообщение об ошибке и добавьте класс error.
    status.textContent = "Не удалось загрузить объявления. Попробуйте снова.";
    status.classList.add("error");
    count.textContent = "Всего объявлений: 0";
    console.error(error);
  } finally {
    reload.disabled = false;
  }
}

reload.addEventListener("click", loadAnnouncements);

// TODO 7: загрузите данные при первом открытии страницы.
loadAnnouncements();
