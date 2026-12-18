console.log("Growing Landing: JavaScript подключён");

// ===== ЛАБОРАТОРНАЯ №8. Объекты и типы данных =====

// Задание 1: проверка блоков
console.log("Задание 1:",
    document.querySelector(".hero") !== null,
    document.querySelector("#about") !== null,
    document.querySelector("#statistics") !== null,
    document.querySelector("#contact") !== null);

// Задание 2: объект developer
const developer = {
    name: "Айтунук",
    position: "Frontend Developer",
    age: 19,
    projectCount: 2,
    monthsLearning: 4,
    isAvailable: true
};
console.log("Задание 2: имя —", developer.name, "| профессия —", developer.position);

// Задание 3: typeof
console.log("Задание 3: typeof name =", typeof developer.name);
console.log("typeof age =", typeof developer.age);
console.log("typeof projectCount =", typeof developer.projectCount);
console.log("typeof isAvailable =", typeof developer.isAvailable);

// Задание 4: вложенный объект contacts
developer.contacts = {
    email: "vibecoder@gmail.com",
    phone: "+996 000 000 000",
    city: "Бишкек"
};
console.log("Задание 4: email —", developer.contacts.email);
console.log("Телефон —", developer.contacts.phone);
console.log("Город —", developer.contacts.city);

// Задание 5: квадратные скобки
// developer["name"] — то же, что developer.name; developer[name] без кавычек
// подставит значение переменной name, а такой переменной нет.
console.log("Задание 5:", developer["name"]);
console.log("Город через []:", developer["contacts"]["city"]);
const key = "position";
console.log("developer[key] при key = \"position\":", developer[key]);


// Задание 6: изменение свойств (const не мешает менять свойства внутри объекта)
console.log("Задание 6: прежняя профессия —", developer.position);
developer.position = "JavaScript Developer";
developer.projectCount = developer.projectCount + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;
console.log("Новая профессия —", developer.position);
console.log("projectCount —", developer.projectCount);
console.log("monthsLearning —", developer.monthsLearning);

// Задание 7: добавление свойств
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log("Задание 7: status —", developer.status);
console.log("telegram —", developer.contacts.telegram);

// Задание 8: оператор in
// "email" in developer — false: email лежит внутри вложенного contacts.
// console.log('Задание 8: "name" in developer =', mmm in developer);
console.log('"portfolioUrl" in developer =', "portfolioUrl" in developer);
console.log('"contacts" in developer =', "contacts" in developer);
console.log('"email" in developer.contacts =', "email" in developer.contacts);

// Задание 9: undefined и null
// Ключи существуют, хотя значения «пустые»: undefined — не задано, null — пусто нарочно.
developer.middleName = undefined;
developer.contacts.telegram = null;
console.log('Задание 9: "middleName" in developer =', "middleName" in developer);
console.log("middleName === undefined:", developer.middleName === undefined);
console.log('"telegram" in developer.contacts =', "telegram" in developer.contacts);
console.log("telegram === null:", developer.contacts.telegram === null);

// Задание 10: delete убирает сам ключ, а null ключ оставляет
developer.tempNote = "Временная заметка";
delete developer.tempNote;
console.log('Задание 10: "tempNote" in developer =', "tempNote" in developer);
console.log("tempNote:", developer.tempNote);

// Задание 11: имя в .hero
const nameElement = document.querySelector("#developer-name");
nameElement.textContent = developer.name;

// Задание 12: профессия в .hero
const positionElement = document.querySelector("#developer-position");
positionElement.textContent = developer.position;

// Задание 13: город и email в #about
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

// Задание 14: статистика
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;

// Задание 15: статус доступности
const availabilityElement = document.querySelector("#developer-availability");
if (developer.isAvailable === true) {
    availabilityElement.textContent = "Открыт к новым проектам";
} else {
    availabilityElement.textContent = "Сейчас не принимаю проекты";
}

let testAvailable = false;
if (testAvailable === true) {
    console.log("Задание 15 (тест true): Открыт к новым проектам");
} else {
    console.log("Задание 15 (тест false): Сейчас не принимаю проекты");
}
console.log("Задание 15: на странице —", availabilityElement.textContent);



// ============================================================
// ЛАБОРАТОРНАЯ №9. Массивы и циклы JavaScript
// Продолжение лабы №8: объект developer сохранён, ничего не удалено.
// ============================================================

// ===== Задание 1: анализ Growing Landing =====
// Через JS уже выводятся: имя, профессия, город, email, статус, статистика (проекты, месяцы).
// Пока статичны: бейджи HTML/CSS/JavaScript в .pill-row, число навыков в #stat-skills.
// Блок услуг — #services-list. Объект developer найден выше (лаба №8).
// Ответ: да, const запрещает только присвоить developer новый объект, а свойство skills добавить можно.
console.log("Задание 1: #services-list найден:", document.querySelector("#services-list") !== null);

// ===== Задание 2: массив developer.skills =====
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log("Задание 2:", developer.skills);
// typeof [] даёт "object": массив в JavaScript — особый вид объекта.
console.log("typeof developer.skills =", typeof developer.skills, "| Array.isArray =", Array.isArray(developer.skills));

// ===== Задание 3: индексы =====
console.log("Задание 3: первый —", developer.skills[0]);                                  // HTML
console.log("третий —", developer.skills[2]);                                             // JavaScript
console.log("последний —", developer.skills[developer.skills.length - 1]);                // Figma
// skills[5] не пятый элемент: индексы начинаются с 0, пятый — это skills[4]; skills[5] даст undefined.
console.log("skills[5] =", developer.skills[5]);

// ===== Задание 4: изменяем элемент =====
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Задание 4: было —", oldSkill, "| стало —", developer.skills[2]);
// const не мешает менять элементы массива: меняется содержимое, а не сама переменная.
developer.skills[2] = "JavaScript"; // возвращаем для следующих заданий

// ===== Задание 5: length и статистика =====
const skillsCountElement = document.querySelector("#skills-count");
skillsCountElement.textContent = "Навыков: " + developer.skills.length;
console.log("Задание 5: length =", developer.skills.length);
// Последний индекс = length - 1, потому что счёт индексов идёт с нуля: при 5 элементах индексы 0..4.

// ===== Задание 6: push() =====
const newLength = developer.skills.push("React");
console.log("Задание 6: новая длина —", newLength, "| добавлен —", developer.skills[developer.skills.length - 1]);
// push() возвращает НОВУЮ ДЛИНУ массива, а не добавленный элемент.

// ===== Задание 7: pop() =====
const removedSkill = developer.skills.pop();
skillsCountElement.textContent = "Навыков: " + developer.skills.length;
console.log("Задание 7: удалён —", removedSkill, "| длина —", developer.skills.length);
// Для пустого массива pop() вернёт undefined.
console.log("[].pop() =", [].pop());

// ===== Задание 8: цикл for =====
console.log("Задание 8: цикл for");
for (let i = 0; i < developer.skills.length; i++) {
    console.log(i, developer.skills[i]);
}
// При i <= length цикл сделает лишний шаг: skills[5] = undefined, выведется "5 undefined".

// ===== Задание 9: while и for...of =====
console.log("Задание 9: цикл while");
let w = 0;
while (w < developer.skills.length) {
    console.log(developer.skills[w]);
    w++; // без этой строки w не меняется, условие всегда true — бесконечный цикл, вкладка зависнет
}
console.log("Задание 9: цикл for...of");
for (const skill of developer.skills) {
    console.log(skill);
}

// ===== Задание 10: навыки в DOM =====
const skillsList = document.querySelector("#skills-list");
for (let i = 0; i < developer.skills.length; i++) {
    const badge = document.createElement("span");
    badge.classList.add("skill-badge");
    badge.textContent = developer.skills[i];
    skillsList.appendChild(badge);
}
console.log("Задание 10: бейджей на странице —", skillsList.children.length, "| length —", developer.skills.length);
// Заодно покажем число навыков в карточке статистики.
document.querySelector("#stat-skills").textContent = developer.skills.length;

// ===== Задание 11: массив developer.services =====
developer.services = [
    { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log("Задание 11:", developer.services[0].title, "| длина —", developer.services.length);
// developer.services.title — undefined: services это массив, у массива нет свойства title.
// title лежит внутри объекта-элемента, поэтому нужно сначала взять индекс: services[0].title.

// ===== Задание 12: подготовка контейнера =====
// В index.html у #services-list удалены три статичных article. Контейнер остался пустым.
// Если убрать id="services-list", querySelector("#services-list") вернёт null.
const servicesList = document.querySelector("#services-list");

// ===== Задание 14: четвёртая карточка через push() =====
// push() вызываем ДО цикла генерации (в задании 13), иначе карточки уже будут нарисованы без неё.
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});
console.log("Задание 14: длина services —", developer.services.length); // 4

// ===== Задание 13: создание карточек циклом =====
for (let i = 0; i < developer.services.length; i++) {
    const service = developer.services[i];

    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(i + 1).padStart(2, "0"); // 01, 02, 03, 04

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    // Все пять элементов кладём в card (а не друг в друга), чтобы они были соседями.
    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);
    // Лаба №13, задание 14: кнопка «Заказать» и такой же пункт в списке услуг
    const order = document.createElement("button");
    order.type = "button";
    order.classList.add("button", "button-primary", "order-button");
    order.dataset.service = "service-" + (i + 1);
    order.textContent = "Заказать";
    card.appendChild(order);

    const option = document.createElement("option");
    option.value = order.dataset.service;
    option.textContent = service.title;
    document.querySelector("#contact-service").appendChild(option);

    order.addEventListener("click", () => {
        document.querySelector("#contact-service").value = order.dataset.service;
        document.querySelector("#contact-message").value = `Здравствуйте, хочу заказать услугу «${service.title}».`;
        document.querySelector("#message-count").textContent = document.querySelector("#contact-message").value.length;
        document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
        document.querySelector("#contact-name").focus({ preventScroll: true });
    });

    servicesList.appendChild(card);
}
console.log("Задание 13: карточек на странице —", servicesList.children.length);

// ===== Задание 15: проверка и защита =====
// Меняем название в массиве (например, developer.services[0].title = "Лендинги и сайты")
// и перезагружаем страницу — карточка меняется. Цепочка: developer → services → for → createElement → appendChild.
// DOM не обновляется сам: цикл отработал один раз при загрузке страницы. Чтобы увидеть изменение массива,
// нужно заново выполнить код отрисовки (перезагрузить страницу).


// ============================================================
// ЛАБОРАТОРНАЯ №11. События и интерактивность
// Только textContent, classList, setAttribute (без небезопасной вставки HTML)
// ============================================================

// ===== Лаба №14, задание 03: тема сохраняется в localStorage =====
const themeBtn = document.querySelector(".theme-toggle");
function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeBtn.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(dark));
}
applyTheme(localStorage.getItem("theme") === "dark"); // восстановление при загрузке
themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
});

// ===== Задания 06–10: FAQ-аккордеон =====
const questions = document.querySelectorAll(".faq-question");
console.log("Задание 06: вопросов FAQ =", questions.length); // 3
for (const q of questions) {
    console.log(q.textContent.trim());
}

function closeItem(item) {
    const btn = item.querySelector(".faq-question");
    const icon = btn.querySelector("span");
    item.classList.remove("active");
    btn.setAttribute("aria-expanded", "false");
    icon.textContent = "＋";
}

function openItem(item) {
    const btn = item.querySelector(".faq-question");
    const icon = btn.querySelector("span");
    item.classList.add("active");
    btn.setAttribute("aria-expanded", "true");
    icon.textContent = "−";
}

for (const btn of questions) {
    btn.addEventListener("click", () => {
        const currentItem = btn.closest(".faq-item");           // Задание 08
        const wasOpen = currentItem.classList.contains("active");

        // Задание 09: закрываем все (одновременно открыт максимум один)
        for (const item of document.querySelectorAll(".faq-item")) {
            closeItem(item);
        }

        // Повторный клик по открытому вопросу просто закрывает его
        if (!wasOpen) {
            openItem(currentItem);                              // Задание 10
        }
    });
}

// ===== Задания 11–14: слайдер отзывов =====
const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        rating: 5
    },
    {
        text: "«Понятная структура и аккуратные карточки. Хорошо видно, что проект развивается.»",
        author: "Бекзат Т.",
        rating: 4
    },
    {
        text: "«Простой и чистый дизайн, удобно читать на телефоне.»",
        author: "Эльнура К.",
        rating: 5
    }
];

let currentIndex = 0; // Задание 11
console.log("Задание 11:", reviews[currentIndex]);

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewAvatar = document.querySelector(".review-avatar");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() { // Задание 12
    const review = reviews[currentIndex];

    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;

    reviewStars.textContent =
        "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Рейтинг: " + review.rating + " из 5");

    // Инициалы автора в аватарке: «Алина М.» -> «АМ»
    reviewAvatar.textContent = review.author
        .split(" ")
        .map((word) => word[0])
        .join("");

    const current = String(currentIndex + 1).padStart(2, "0");
    const total = String(reviews.length).padStart(2, "0");
    reviewCounter.textContent = current + " / " + total;
}

function nextSlide() { // Задание 13: 0 → 1 → 2 → 0
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() { // Задание 14: 0 → 2 → 1 → 0
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// ===== Задание 15: подключение кнопок и первый показ =====
document.querySelector("#prev-review").addEventListener("click", prevSlide);
document.querySelector("#next-review").addEventListener("click", nextSlide);

renderSlide();

// ===== Лаба №14, задания 09–10: автослайдер на setInterval =====
const slider = document.querySelector(".reviews-slider");
let intervalId = null; // ID таймера нужен, чтобы его остановить
function startSlider() {
    if (intervalId !== null) return; // защита: второй интервал не создаём
    intervalId = setInterval(nextSlide, 5000);
}
function stopSlider() {
    clearInterval(intervalId);
    intervalId = null; // сбрасываем ID, чтобы можно было запустить снова
}
slider.addEventListener("mouseenter", stopSlider); // пауза при наведении
slider.addEventListener("mouseleave", startSlider); // продолжаем после ухода курсора
startSlider();

/* Лабораторная №12 — вставьте в КОНЕЦ вашего script.js.
   Обёрнуто в IIFE, чтобы имена не конфликтовали с кодом лабораторной №11. */
(function () {
"use strict";
/* ---------- Задание 01. Массив проектов ---------- */
const projects = [
  { id: 1, title: "Coffee Landing", description: "Лендинг кофейни с меню и формой бронирования.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2024, image: "images/coffee-landing.svg" },
  { id: 2, title: "Book Shop", description: "Интернет-магазин книг с каталогом и корзиной.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/book-shop.svg" },
  { id: 3, title: "Task Manager", description: "Приложение для управления задачами и дедлайнами.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/task-manager.svg" },
  { id: 4, title: "Travel Landing", description: "Лендинг туристического сервиса с галереей.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/travel-landing.svg" },
  { id: 5, title: "Sneakers Store", description: "Магазин кроссовок с фильтрами и избранным.", category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/sneakers-store.svg" },
  { id: 6, title: "Weather App", description: "Приложение с прогнозом погоды на неделю.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "images/weather-app.svg" },
  { id: 7, title: "Fitness Landing", description: "Лендинг фитнес-клуба с тарифами и расписанием.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 3, year: 2023, image: "images/fitness-landing.svg" },
  { id: 8, title: "Flower Shop", description: "Магазин цветов с каталогом букетов.", category: "shop", technologies: ["HTML", "CSS"], rating: 3, year: 2023, image: "images/flower-shop.svg" },
  { id: 9, title: "Budget Tracker", description: "Приложение для учёта доходов и расходов.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 4, year: 2025, image: "images/budget-tracker.svg" },
  { id: 10, title: "Startup Landing", description: "Лендинг стартапа с анимациями и отзывами.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2026, image: "images/startup-landing.svg" },
  { id: 11, title: "Gadget Store", description: "Магазин электроники со сравнением товаров.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "images/gadget-store.svg" },
  { id: 12, title: "Quiz App", description: "Приложение-викторина с подсчётом баллов.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 3, year: 2023, image: "images/quiz-app.svg" }
];

/* ---------- Состояние приложения (Задание 15) ---------- */
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";
let limit = 4;
const LIMIT_STEP = 4;

/* ---------- Элементы DOM ---------- */
const projectsList = document.getElementById("projects-list");
const counter = document.getElementById("count");
const emptyState = document.getElementById("empty-state");
const showMoreBtn = document.getElementById("show-more");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const searchInput = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");

/* ---------- Лаба №14, задание 01: JSON ---------- */
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("Л14-01:", typeof jsonProjects, restoredProjects.length === projects.length);

/* ---------- Лаба №14, задание 04: сохранение и восстановление фильтров ---------- */
function saveFilters() {
  localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
}
function loadFilters() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("filters") ?? "{}") || {}; } catch (e) { saved = {}; }
  // подставляем только допустимые значения из разметки
  const categories = Array.from(categoryButtons).map(b => b.dataset.category);
  const techs = Array.from(techSelect.options).map(o => o.value);
  const sorts = Array.from(sortSelect.options).map(o => o.value);
  if (categories.includes(saved.category)) category = saved.category;
  if (techs.includes(saved.technology)) technology = saved.technology;
  if (sorts.includes(saved.sortBy)) sortBy = saved.sortBy;
  // синхронизируем интерфейс с состоянием
  categoryButtons.forEach(b => b.classList.toggle("active", b.dataset.category === category));
  techSelect.value = technology;
  sortSelect.value = sortBy;
}
loadFilters();

/* ---------- Лаба №14, задания 07–08: избранное (храним только ID) ---------- */
function readFavorites() {
  try {
    const ids = JSON.parse(localStorage.getItem("favorites") ?? "[]");
    return Array.isArray(ids) ? ids : [];
  } catch (e) { return []; }
}
let favorites = readFavorites();
let onlyFavorites = false;
const favoritesBtn = document.getElementById("favorites-only");
const favCount = document.getElementById("fav-count");

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id); // удаляем ID
  } else {
    favorites.push(id); // добавляем ID
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateProjects();
}
function filterFavorites(list) {
  return onlyFavorites ? list.filter(p => favorites.includes(p.id)) : list;
}

/* ---------- Лаба №14, задание 11: Debounce ---------- */
function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId); // отменяем прошлый запуск
    timerId = setTimeout(() => fn(...args), delay);
  };
}
const delayedUpdate = debounce(updateProjects, 300); // создаём один раз

/* ---------- Задания 04–06. Консольные упражнения ---------- */
// 04: map() возвращает НОВЫЙ массив строк, исходные объекты не меняются
const titles = projects.map(project => project.category);
console.log("04. Названия проектов:", titles, "длина совпадает:", titles.length === projects.length);

// 05: find() возвращает объект или undefined
const foundProject = projects.find(project => project.id === 5);
const missingProject = projects.find(project => project.id === 999);
console.log("05. Найден проект:", foundProject);
console.log("05. Несуществующий ID:", missingProject); // undefined
// Нельзя писать missingProject.title: у undefined нет свойств -> TypeError.
// Поэтому сначала проверяем результат:
if (missingProject) {
  console.log(missingProject.title);
} else {
  console.log("05. Проект с ID 999 не найден");
}

// 06: some() + includes() возвращают boolean
const hasReact = projects.some(project => project.technologies.includes("React"));
const hasVue = projects.some(project => project.technologies.includes("Vue"));
console.log("06. Есть проект с React:", hasReact); // true
console.log("06. Есть проект с Vue:", hasVue);     // false
const topProjects = projects.filter(project => project.rating > 4);
console.log("Проекты с рейтингом выше 4:", topProjects);
console.log(topProjects.map(project => project.title));

/* ---------- Задание 07. Создание карточки ---------- */
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;
  img.width = 640;
  img.height = 400;
  img.loading = "lazy";
  img.classList.add("project-card__image");

  const title = document.createElement("h3");
  title.classList.add("project-card__title");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.classList.add("project-card__desc");
  desc.textContent = project.description;

  const techList = document.createElement("div");
  techList.classList.add("project-card__techs");
  project.technologies.forEach(tech => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  const meta = document.createElement("div");
  meta.classList.add("project-card__meta");
  const rating = document.createElement("span");
  rating.classList.add("project-card__rating");
  rating.textContent = "★ " + project.rating + " / 5";
  const year = document.createElement("span");
  year.classList.add("project-card__year");
  year.textContent = project.year;
  meta.appendChild(rating);
  meta.appendChild(year);

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(techList);
  card.appendChild(meta);

  // Лаба №14, задание 07: кнопка «Избранное»
  const isFav = favorites.includes(project.id);
  const heart = document.createElement("button");
  heart.type = "button";
  heart.classList.add("favorite-btn");
  heart.textContent = isFav ? "♥" : "♡";
  heart.setAttribute("aria-pressed", String(isFav));
  heart.setAttribute("aria-label", (isFav ? "Убрать из избранного: " : "Добавить в избранное: ") + project.title);
  heart.addEventListener("click", () => toggleFavorite(project.id));
  card.appendChild(heart);

  return card;
}

/* ---------- Задание 08. Динамический вывод ---------- */
function renderProjects(list, count = 4) {
  projectsList.textContent = ""; // очищаем контейнер, иначе карточки задублируются
  const visibleProjects = list.slice(0, count);
  visibleProjects.forEach(project => {
    projectsList.appendChild(createProjectCard(project));
  });
}

/* ---------- Задание 09. Категории ---------- */
function filterProjects(list, selectedCategory = "all") {
  if (selectedCategory === "all") {
    return list;
  }
  return list.filter(project => project.category === selectedCategory);
}

/* ---------- Задание 10. Технологии ---------- */
function filterByTechnology(list, selectedTechnology = "all") {
  if (selectedTechnology === "all") {
    return list;
  }
  return list.filter(project => project.technologies.includes(selectedTechnology));
}

/* ---------- Задание 11. Сортировка ---------- */
function sortProjects(list, mode = "default") {
  const result = [...list]; // копия: sort() изменяет массив, на котором вызван
  switch (mode) {
    case "name-asc":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "name-desc":
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "rating-desc":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "year-desc":
      result.sort((a, b) => b.year - a.year);
      break;
    default:
      break; // исходный порядок
  }
  return result;
}

/* ---------- Задание 12. Счётчик ---------- */
function updateCounter(count) {
  const shown = Math.min(count, limit);
  counter.textContent =
    "Найдено: " + count + " из " + projects.length + " · Показано: " + shown;
}

/* ---------- Задание 14. Empty State ---------- */
function updateEmptyState(list) {
  const isEmpty = list.length === 0;
  emptyState.classList.toggle("hidden", !isEmpty);
  // кнопка скрыта, если показано всё (в том числе при 0 результатов)
  showMoreBtn.classList.toggle("hidden", limit >= list.length);
}

/* ---------- Задание 15. Единое обновление ---------- */
function updateProjects() {
  let result = projects;
  result = searchProjects(result, query);
  result = filterProjects(result, category);
  result = filterByTechnology(result, technology);
  result = sortProjects(result, sortBy);
  result = filterFavorites(result); // задание 08: до подсчёта и рендера
  favCount.textContent = favorites.length;
  emptyState.querySelector(".empty-text").textContent = onlyFavorites && favorites.length === 0
    ? "В избранном пока пусто. Нажмите ♡ на карточке проекта."
    : "Попробуйте изменить категорию или технологию.";
  renderProjects(result, limit);
  updateCounter(result.length);
  updateEmptyState(result);
}

/* ---------- Задание 13. Показать ещё ---------- */
function showMore() {
  limit += LIMIT_STEP;
  updateProjects();
}

/* ---------- Обработчики событий ---------- */
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    category = button.dataset.category;
    saveFilters();
    limit = 4; // при смене фильтра лимит сбрасывается
    updateProjects();
  });
});
// Лаба №14, задание 11: state обновляем сразу, отложен только рендер
searchInput.addEventListener("input", () => {
  query = searchInput.value;
  limit = 4;
  delayedUpdate();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  limit = 4;
  updateProjects();
});

techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  saveFilters();
  limit = 4;
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  saveFilters();
  limit = 4;
  updateProjects();
});

favoritesBtn.addEventListener("click", () => {
  onlyFavorites = !onlyFavorites;
  favoritesBtn.classList.toggle("active", onlyFavorites);
  favoritesBtn.setAttribute("aria-pressed", String(onlyFavorites));
  limit = 4; // при смене режима лимит сбрасывается
  updateProjects();
});

showMoreBtn.addEventListener("click", showMore);


function searchProjects(list, searchQuery = "") {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  if (normalizedQuery === "") {
    return list;
  }

  return list.filter(project =>
    project.title.toLowerCase().includes(normalizedQuery) ||
    project.description.toLowerCase().includes(normalizedQuery) ||
    project.technologies.some(tech =>
      tech.toLowerCase().includes(normalizedQuery)
    )
  );
}
updateProjects();


})();

/* ===== Лабораторная №13: форма, валидация, маска телефона ===== */
(function () {
    const form = document.querySelector("#contact-form");
    const nameInput = document.querySelector("#contact-name");
    const emailInput = document.querySelector("#contact-email");
    const phoneInput = document.querySelector("#contact-phone");
    const serviceSelect = document.querySelector("#contact-service");
    const messageInput = document.querySelector("#contact-message");
    const agreement = document.querySelector("#contact-agreement");
    const messageCount = document.querySelector("#message-count");
    const statusBox = document.querySelector("#form-status");
    const spinner = statusBox.querySelector(".spinner");
    const statusText = document.querySelector("#status-text");
    const sendBtn = document.querySelector("#send-btn");
    let sending = false; // флаг: идёт отправка, повторный submit игнорируем
    const FORCE_RESULT = null; // для проверки: true — всегда успех, false — всегда ошибка

    function updateMessageCounter() {
        messageCount.textContent = messageInput.value.length;
    }

    // Лаба №14, задание 05: восстановление черновика
    messageInput.value = localStorage.getItem("draft") ?? "";
    updateMessageCounter();

    function clearValidation() {
        form.querySelectorAll("input, select, textarea").forEach(field => {
            field.classList.remove("valid", "invalid");
            field.removeAttribute("aria-invalid");
        });
        form.querySelectorAll(".field-error").forEach(el => { el.textContent = ""; });
    }

    // Лаба №14, задание 14: состояния интерфейса loading / success / error
    function setState(type, message = "") {
        statusBox.classList.remove("loading", "success", "error");
        statusBox.classList.add(type);
        statusBox.hidden = false;
        spinner.hidden = type !== "loading";
        statusText.textContent = message;
        sendBtn.disabled = type === "loading";
    }

    // Лаба №14, задание 12: имитация отправки через Promise
    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) resolve("Заявка принята! Мы свяжемся с вами.");
                else reject(new Error("Не удалось отправить заявку. Попробуйте ещё раз."));
            }, 2000);
        });
    }
    // проверка обоих сценариев в консоли
    sendForm(true).then(r => console.log("Л14-12 успех:", r))
        .catch(e => console.log("Л14-12 ошибка:", e.message))
        .finally(() => console.log("Л14-12: finally (true)"));
    sendForm(false).then(r => console.log("Л14-12 успех:", r))
        .catch(e => console.log("Л14-12 ошибка:", e.message))
        .finally(() => console.log("Л14-12: finally (false)"));

    serviceSelect.addEventListener("change", () => {
        const selectedService = developer.services.find((service, index) =>
            serviceSelect.value === `service-${index + 1}`
        );
        if (!selectedService) return;
        messageInput.value = `Здравствуйте, хочу заказать услугу «${selectedService.title}».`;
        messageCount.textContent = messageInput.value.length;
        validateMessage();
    });

    const nameRe = /^\p{L}+(?:[ -]\p{L}+)*$/u;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^\+996\d{9}$/;

    // Показывает или убирает ошибку, возвращает true, если ошибки нет
    function showResult(input, key, message) {
        document.querySelector("#" + key + "-error").textContent = message;
        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");
        input.setAttribute("aria-invalid", String(message !== ""));
        return message === "";
    }

    function validateName() {
        const value = nameInput.value.trim();
        const ok = value.length >= 2 && value.length <= 50 && nameRe.test(value);
        return showResult(nameInput, "name", ok ? "" : "Имя: 2–50 букв, можно пробел и дефис");
    }
    function validateEmail() {
        const ok = emailRe.test(emailInput.value.trim());
        return showResult(emailInput, "email", ok ? "" : "Введите корректный email");
    }
    function validatePhone() {
        const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
        return showResult(phoneInput, "phone", phoneRe.test(phone) ? "" : "Нужен номер +996 и 9 цифр");
    }
    function validateService() {
        return showResult(serviceSelect, "service", serviceSelect.value ? "" : "Выберите услугу");
    }
    function validateMessage() {
        const length = messageInput.value.trim().length;
        const ok = length >= 10 && length <= 500;
        return showResult(messageInput, "message", ok ? "" : "Сообщение: от 10 до 500 символов");
    }
    function validateAgreement() {
        return showResult(agreement, "agreement", agreement.checked ? "" : "Нужно согласие");
    }


    
    // Маска: +996 (700) 123-456
    phoneInput.addEventListener("input", () => {
        const raw = phoneInput.value;
        if ("+996".startsWith(raw)) return; // пользователь сам печатает код или очистил поле
        let digits = raw.replace(/\D/g, "");
        if (raw.startsWith("+996") || (digits.length > 9 && digits.startsWith("996"))) {
            digits = digits.slice(3);
        }
        digits = digits.slice(0, 9);
        let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
        if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
        if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
        phoneInput.value = result;
    });

    messageInput.addEventListener("input", () => {
        updateMessageCounter();
        localStorage.setItem("draft", messageInput.value); // сохраняем только текст сообщения
    });

    // Лаба №14, задание 13: асинхронная отправка (заменяет прежний submit)
    form.addEventListener("submit", async event => {
        event.preventDefault();
        if (sending) return;

        // все шесть проверок из лабы №13 — показываем все ошибки сразу
        const checks = [validateName(), validateEmail(), validatePhone(),
            validateService(), validateMessage(), validateAgreement()];
        if (!checks.every(Boolean)) return;

        const data = Object.fromEntries(new FormData(form)); // собираем до блокировки полей
        sending = true;
        form.querySelectorAll("input, select, textarea").forEach(f => { f.disabled = true; });
        setState("loading", "Отправляем...");

        try {
            const result = await sendForm(FORCE_RESULT ?? Math.random() > 0.3);
            console.log("Данные формы:", data);
            form.reset();
            clearValidation();
            updateMessageCounter();
            localStorage.removeItem("draft"); // при успехе черновик удаляем
            setState("success", result);
        } catch (err) {
            setState("error", err.message); // при ошибке данные и черновик остаются
        } finally {
            sending = false;
            form.querySelectorAll("input, select, textarea").forEach(f => { f.disabled = false; });
            sendBtn.disabled = false;
        }
    });
})();

/* ===== Лаба №14, задание 06: SessionStorage — счётчик загрузок в этой вкладке ===== */
(function () {
    const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
    sessionStorage.setItem("visits", String(visits));
    const el = document.querySelector("#visit-counter");
    if (el) el.textContent = "Загрузок в этой вкладке: " + visits;
    console.log("Л14-06: visits =", visits);
})();