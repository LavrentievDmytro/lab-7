const topics = [
  { id: 1, title: "Структура сторінки", technology: "HTML", hours: 2, status: "Вивчено" },
  { id: 2, title: "Таблиці та форми", technology: "HTML", hours: 3, status: "Заплановано" },
  { id: 3, title: "Селектори", technology: "CSS", hours: 2, status: "Вивчено" },
  { id: 4, title: "Компонування", technology: "CSS", hours: 4, status: "Заплановано" },
  { id: 5, title: "Функції", technology: "JavaScript", hours: 3, status: "Вивчено" },
  { id: 6, title: "DOM і події", technology: "JavaScript", hours: 4, status: "Заплановано" }
];

function sumHours(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].hours;
  }
  return total;
}

function selectTopics(items, value, limit) {
  const query = value.trim().toLowerCase();
  if (query === "") {
    return [];
  }
  return items.filter(item => {
    return item.technology.toLowerCase() === query && item.hours <= limit;
  });
}

const valueA = "  CSS  ";
const limitA = 4;
const valueB = "  HTML  ";
const limitB = 2;

const hoursOutput = document.querySelector("#hours-result");
const queryOutput = document.querySelector("#query-result");
const topicsOutput = document.querySelector("#topics-result");
const topicsList = document.querySelector("#topics-view");
const searchInput = document.querySelector("#topic-search");
const modeSelect = document.querySelector("#topic-mode");
const resetButton = document.querySelector("#view-reset");
const helpButton = document.querySelector("#help-toggle");
const helpText = document.querySelector("#plan-help");

const totalHours = sumHours(topics);
const completedHours = sumHours(topics.filter(item => item.status === "Вивчено"));
const remainingHours = totalHours - completedHours;
let percent = 0;

if (totalHours > 0) {
  percent = completedHours / totalHours * 100;
}

const progressReport = "Усього тем: " + topics.length + ". Виконано: " + completedHours + " з " + totalHours + " год. Залишилося: " + remainingHours + " год. Частка: " + percent.toFixed(1) + "%.";
hoursOutput.textContent = progressReport;

function renderTopics(items) {
  topicsList.textContent = "";
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const li = document.createElement("li");
    li.textContent = item.title + " — " + item.technology + "; " + item.hours + " год.; " + item.status + ".";
    topicsList.append(li);
  }
  if (items.length === 0) {
    topicsOutput.textContent = "Збігів немає. Показано: 0. Години: 0.";
  } else {
    topicsOutput.textContent = "Показано: " + items.length + ". Години: " + sumHours(items) + ".";
  }
}

function updateView() {
  const query = searchInput.value.trim().toLowerCase();
  let base = topics;

  if (modeSelect.value === "a") {
    base = selectTopics(topics, valueA, limitA);
  } else if (modeSelect.value === "b") {
    base = selectTopics(topics, valueB, limitB);
  }

  const visible = base.filter(item => {
    return item.title.toLowerCase().includes(query);
  });

  if (query === "") {
    queryOutput.textContent = "Запит: усі назви.";
  } else {
    queryOutput.textContent = "Запит: " + query + ".";
  }

  renderTopics(visible);
}

searchInput.addEventListener("input", updateView);
modeSelect.addEventListener("change", updateView);
resetButton.addEventListener("click", () => {
  searchInput.value = "";
  modeSelect.value = "all";
  updateView();
});

helpButton.addEventListener("click", () => {
  helpText.hidden = !helpText.hidden;
  helpButton.setAttribute("aria-expanded", String(!helpText.hidden));
  helpButton.textContent = helpText.hidden
    ? "Показати пояснення"
    : "Приховати пояснення";
});

updateView();