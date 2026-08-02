import Quagga from "@ericblade/quagga2";

const STORAGE_KEY = "shelfscan.inventory.v1";
const METADATA_CACHE_KEY = "shelfscan.metadata.v1";
const LANGUAGE_KEY = "shelfscan.language";
const LOCATION_KEY = "shelfscan.location";
const REGIONAL_CATALOG_URL = new URL("./regional-books.json", document.baseURI);

const translations = {
  en: {
    savedLocally: "Saved locally",
    languageLabel: "Language",
    eyebrow: "BOOK INVENTORY",
    title: "Know exactly where every book lives.",
    subtitle: "Scan an ISBN, let Shelfscan find the details, and keep moving. No account required.",
    locationHeading: "Choose a location",
    locationLabel: "Box, shelf, or cabinet",
    locationPlaceholder: "e.g. BOX-001",
    setLocation: "Set location",
    scanHeading: "Scan a book",
    cameraPrompt: "Camera is ready when you are",
    cameraHint: "Keep the barcode horizontal and 20–30 cm from the camera.",
    startCamera: "Start camera",
    stopCamera: "Stop camera",
    or: "or enter manually",
    isbnLabel: "ISBN",
    addBook: "Add book",
    isbnHelp: "ISBN-10 or ISBN-13",
    noIsbnButton: "Book without an ISBN",
    manualTitleLabel: "Title",
    manualTitlePlaceholder: "Book title",
    manualAuthorLabel: "Author (optional)",
    manualAuthorPlaceholder: "Author name",
    addWithoutIsbn: "Add without ISBN",
    noIsbnDisplay: "No ISBN",
    statusChooseLocation: "Set a location to begin scanning.",
    statusReady: "Ready to scan books into {location}.",
    statusCameraStarting: "Requesting camera access…",
    statusCameraActive: "Camera active. Hold the barcode horizontally, 20–30 cm away, inside the frame.",
    scanCaptured: "ISBN read",
    scanAdded: "Added: {title}",
    recentSearching: "ISBN READ — FINDING THE BOOK",
    recentAdded: "BOOK ADDED",
    recentDuplicate: "ALREADY IN THIS LOCATION",
    recentLocation: "Location: {location}",
    recentTotal: "Total in inventory: {count}",
    statusCameraStopped: "Camera stopped. You can still enter an ISBN manually.",
    statusLookingUp: "Looking up ISBN {isbn}…",
    statusAdded: "Added “{title}” to {location}.",
    statusDuplicate: "ISBN {isbn} is already in {location}.",
    statusInvalid: "That does not look like a valid ISBN-10 or ISBN-13.",
    statusCameraError: "Camera could not start. Check browser permissions or enter the ISBN manually.",
    statusLibraryError: "The scanner library did not load. Check your connection or enter the ISBN manually.",
    summaryHeading: "Inventory summary",
    books: "Books",
    locations: "Locations",
    localNote: "Your inventory stays in this browser until you clear its data.",
    exportEyebrow: "WHEN YOU'RE DONE",
    exportHeading: "Take your catalog anywhere.",
    exportCopy: "Download a CSV file or paste a clean table straight into Google Sheets.",
    copySheets: "Copy for Google Sheets",
    downloadCsv: "Download CSV",
    collectionEyebrow: "YOUR COLLECTION",
    inventoryHeading: "Scanned books",
    clearAll: "Clear all",
    emptyTitle: "Your shelves are waiting.",
    emptyCopy: "Set a location and scan your first ISBN to begin the inventory.",
    footerPrivacy: "Private by design — inventory data is stored only on this device.",
    unknownTitle: "Title not found — tap to edit",
    unknownAuthor: "Author not found — tap to edit",
    lookingUpTitle: "Looking up title…",
    lookingUpAuthor: "Searching authors…",
    titleAria: "Book title",
    authorAria: "Author",
    removeAria: "Remove {title}",
    copied: "Table copied — paste it into Google Sheets.",
    copyFailed: "Could not access the clipboard. Try downloading CSV instead.",
    csvReady: "CSV download started.",
    confirmClear: "Remove all books from this browser? This cannot be undone.",
    allCleared: "Inventory cleared.",
    locationSet: "Location set to {location}.",
    catalogHeader: "Location",
    isbnHeader: "ISBN",
    titleHeader: "Title",
    authorsHeader: "Authors",
    addedHeader: "Added",
  },
  ru: {
    savedLocally: "Сохранено локально",
    languageLabel: "Язык",
    eyebrow: "ИНВЕНТАРИЗАЦИЯ КНИГ",
    title: "Всегда знайте, где находится каждая книга.",
    subtitle: "Сканируйте ISBN — Shelfscan найдёт название и автора. Регистрация не нужна.",
    locationHeading: "Выберите место",
    locationLabel: "Коробка, полка или шкаф",
    locationPlaceholder: "например, BOX-001",
    setLocation: "Выбрать",
    scanHeading: "Сканируйте книгу",
    cameraPrompt: "Камера готова к работе",
    cameraHint: "Держите штрихкод горизонтально на расстоянии 20–30 см от камеры.",
    startCamera: "Включить камеру",
    stopCamera: "Остановить камеру",
    or: "или введите вручную",
    isbnLabel: "ISBN",
    addBook: "Добавить книгу",
    isbnHelp: "ISBN-10 или ISBN-13",
    noIsbnButton: "Книга без ISBN",
    manualTitleLabel: "Название",
    manualTitlePlaceholder: "Название книги",
    manualAuthorLabel: "Автор (необязательно)",
    manualAuthorPlaceholder: "Имя автора",
    addWithoutIsbn: "Добавить без ISBN",
    noIsbnDisplay: "Без ISBN",
    statusChooseLocation: "Сначала укажите коробку, полку или шкаф.",
    statusReady: "Можно сканировать книги в {location}.",
    statusCameraStarting: "Запрашиваем доступ к камере…",
    statusCameraActive: "Камера включена. Держите штрихкод горизонтально в рамке на расстоянии 20–30 см.",
    scanCaptured: "ISBN считан",
    scanAdded: "Добавлено: {title}",
    recentSearching: "ISBN СЧИТАН — ИЩЕМ КНИГУ",
    recentAdded: "КНИГА ДОБАВЛЕНА",
    recentDuplicate: "УЖЕ ЕСТЬ В ЭТОМ МЕСТЕ",
    recentLocation: "Место: {location}",
    recentTotal: "Всего в каталоге: {count}",
    statusCameraStopped: "Камера остановлена. ISBN можно ввести вручную.",
    statusLookingUp: "Ищем данные для ISBN {isbn}…",
    statusAdded: "«{title}» добавлена в {location}.",
    statusDuplicate: "ISBN {isbn} уже есть в {location}.",
    statusInvalid: "Похоже, это некорректный ISBN-10 или ISBN-13.",
    statusCameraError: "Не удалось включить камеру. Проверьте разрешения браузера или введите ISBN вручную.",
    statusLibraryError: "Библиотека сканирования не загрузилась. Проверьте интернет или введите ISBN вручную.",
    summaryHeading: "Сводка",
    books: "Книг",
    locations: "Мест",
    localNote: "Каталог хранится в этом браузере, пока вы не очистите его данные.",
    exportEyebrow: "ПОСЛЕ СКАНИРОВАНИЯ",
    exportHeading: "Заберите каталог с собой.",
    exportCopy: "Скачайте CSV или вставьте готовую таблицу прямо в Google Sheets.",
    copySheets: "Копировать для Google Sheets",
    downloadCsv: "Скачать CSV",
    collectionEyebrow: "ВАША КОЛЛЕКЦИЯ",
    inventoryHeading: "Отсканированные книги",
    clearAll: "Очистить всё",
    emptyTitle: "Ваши полки ждут.",
    emptyCopy: "Выберите место и отсканируйте первый ISBN, чтобы начать инвентаризацию.",
    footerPrivacy: "Конфиденциально — данные хранятся только на этом устройстве.",
    unknownTitle: "Название не найдено — нажмите, чтобы изменить",
    unknownAuthor: "Автор не найден — нажмите, чтобы изменить",
    lookingUpTitle: "Ищем название…",
    lookingUpAuthor: "Ищем авторов…",
    titleAria: "Название книги",
    authorAria: "Автор",
    removeAria: "Удалить {title}",
    copied: "Таблица скопирована — вставьте её в Google Sheets.",
    copyFailed: "Нет доступа к буферу обмена. Попробуйте скачать CSV.",
    csvReady: "Загрузка CSV началась.",
    confirmClear: "Удалить все книги из этого браузера? Это действие нельзя отменить.",
    allCleared: "Каталог очищен.",
    locationSet: "Выбрано место: {location}.",
    catalogHeader: "Место",
    isbnHeader: "ISBN",
    titleHeader: "Название",
    authorsHeader: "Авторы",
    addedHeader: "Добавлено",
  },
  uk: {
    savedLocally: "Збережено локально",
    languageLabel: "Мова",
    eyebrow: "ІНВЕНТАРИЗАЦІЯ КНИГ",
    title: "Завжди знайте, де знаходиться кожна книга.",
    subtitle: "Скануйте ISBN — Shelfscan знайде назву та автора. Реєстрація не потрібна.",
    locationHeading: "Оберіть місце",
    locationLabel: "Коробка, полиця або шафа",
    locationPlaceholder: "наприклад, BOX-001",
    setLocation: "Обрати",
    scanHeading: "Скануйте книгу",
    cameraPrompt: "Камера готова до роботи",
    cameraHint: "Тримайте штрихкод горизонтально на відстані 20–30 см від камери.",
    startCamera: "Увімкнути камеру",
    stopCamera: "Зупинити камеру",
    or: "або введіть вручну",
    isbnLabel: "ISBN",
    addBook: "Додати книгу",
    isbnHelp: "ISBN-10 або ISBN-13",
    noIsbnButton: "Книга без ISBN",
    manualTitleLabel: "Назва",
    manualTitlePlaceholder: "Назва книги",
    manualAuthorLabel: "Автор (необов’язково)",
    manualAuthorPlaceholder: "Ім’я автора",
    addWithoutIsbn: "Додати без ISBN",
    noIsbnDisplay: "Без ISBN",
    statusChooseLocation: "Спочатку вкажіть коробку, полицю або шафу.",
    statusReady: "Можна сканувати книги в {location}.",
    statusCameraStarting: "Запитуємо доступ до камери…",
    statusCameraActive: "Камера увімкнена. Тримайте штрихкод горизонтально в рамці на відстані 20–30 см.",
    scanCaptured: "ISBN зчитано",
    scanAdded: "Додано: {title}",
    recentSearching: "ISBN ЗЧИТАНО — ШУКАЄМО КНИГУ",
    recentAdded: "КНИГУ ДОДАНО",
    recentDuplicate: "ВЖЕ Є В ЦЬОМУ МІСЦІ",
    recentLocation: "Місце: {location}",
    recentTotal: "Усього в каталозі: {count}",
    statusCameraStopped: "Камеру зупинено. ISBN можна ввести вручну.",
    statusLookingUp: "Шукаємо дані для ISBN {isbn}…",
    statusAdded: "«{title}» додано до {location}.",
    statusDuplicate: "ISBN {isbn} уже є в {location}.",
    statusInvalid: "Схоже, це некоректний ISBN-10 або ISBN-13.",
    statusCameraError: "Не вдалося ввімкнути камеру. Перевірте дозволи браузера або введіть ISBN вручну.",
    statusLibraryError: "Бібліотека сканування не завантажилась. Перевірте інтернет або введіть ISBN вручну.",
    summaryHeading: "Підсумок",
    books: "Книг",
    locations: "Місць",
    localNote: "Каталог зберігається в цьому браузері, доки ви не очистите його дані.",
    exportEyebrow: "ПІСЛЯ СКАНУВАННЯ",
    exportHeading: "Візьміть каталог із собою.",
    exportCopy: "Завантажте CSV або вставте готову таблицю прямо в Google Sheets.",
    copySheets: "Копіювати для Google Sheets",
    downloadCsv: "Завантажити CSV",
    collectionEyebrow: "ВАША КОЛЕКЦІЯ",
    inventoryHeading: "Відскановані книги",
    clearAll: "Очистити все",
    emptyTitle: "Ваші полиці чекають.",
    emptyCopy: "Оберіть місце та відскануйте перший ISBN, щоб почати інвентаризацію.",
    footerPrivacy: "Конфіденційно — дані зберігаються лише на цьому пристрої.",
    unknownTitle: "Назву не знайдено — натисніть, щоб змінити",
    unknownAuthor: "Автора не знайдено — натисніть, щоб змінити",
    lookingUpTitle: "Шукаємо назву…",
    lookingUpAuthor: "Шукаємо авторів…",
    titleAria: "Назва книги",
    authorAria: "Автор",
    removeAria: "Видалити {title}",
    copied: "Таблицю скопійовано — вставте її в Google Sheets.",
    copyFailed: "Немає доступу до буфера обміну. Спробуйте завантажити CSV.",
    csvReady: "Завантаження CSV розпочато.",
    confirmClear: "Видалити всі книги з цього браузера? Цю дію не можна скасувати.",
    allCleared: "Каталог очищено.",
    locationSet: "Обрано місце: {location}.",
    catalogHeader: "Місце",
    isbnHeader: "ISBN",
    titleHeader: "Назва",
    authorsHeader: "Автори",
    addedHeader: "Додано",
  },
};

const elements = {
  languageSelect: document.querySelector("#languageSelect"),
  locationInput: document.querySelector("#locationInput"),
  setLocationButton: document.querySelector("#setLocationButton"),
  activeLocationPill: document.querySelector("#activeLocationPill"),
  scanButton: document.querySelector("#scanButton"),
  scannerStage: document.querySelector("#scannerStage"),
  scanFeedback: document.querySelector("#scanFeedback"),
  scanFeedbackText: document.querySelector("#scanFeedbackText"),
  recentScanCard: document.querySelector("#recentScanCard"),
  recentScanIcon: document.querySelector("#recentScanIcon"),
  recentScanLabel: document.querySelector("#recentScanLabel"),
  recentScanTitle: document.querySelector("#recentScanTitle"),
  recentScanMeta: document.querySelector("#recentScanMeta"),
  recentScanCount: document.querySelector("#recentScanCount"),
  manualForm: document.querySelector("#manualForm"),
  isbnInput: document.querySelector("#isbnInput"),
  noIsbnToggle: document.querySelector("#noIsbnToggle"),
  manualBookForm: document.querySelector("#manualBookForm"),
  manualTitleInput: document.querySelector("#manualTitleInput"),
  manualAuthorInput: document.querySelector("#manualAuthorInput"),
  statusBanner: document.querySelector("#statusBanner"),
  statusText: document.querySelector("#statusText"),
  bookCount: document.querySelector("#bookCount"),
  locationCount: document.querySelector("#locationCount"),
  copyButton: document.querySelector("#copyButton"),
  csvButton: document.querySelector("#csvButton"),
  clearButton: document.querySelector("#clearButton"),
  inventoryList: document.querySelector("#inventoryList"),
  emptyState: document.querySelector("#emptyState"),
  rowTemplate: document.querySelector("#bookRowTemplate"),
  toast: document.querySelector("#toast"),
};

let books = loadBooks();
let metadataCache = loadMetadataCache();
let activeLocation = localStorage.getItem(LOCATION_KEY) || "";
let language = getInitialLanguage();
let scanner = null;
let scanning = false;
let scannerStarting = false;
let scanLock = false;
let lastDetectedValue = "";
let lastDetectedAt = 0;
let toastTimer = null;
let scanFeedbackTimer = null;
let recentScanTimer = null;
let recentScanState = null;
let regionalCatalogPromise = null;

function getInitialLanguage() {
  const saved = localStorage.getItem(LANGUAGE_KEY);
  if (translations[saved]) return saved;
  const browserLanguage = navigator.language.toLowerCase();
  if (browserLanguage.startsWith("ru")) return "ru";
  if (browserLanguage.startsWith("uk")) return "uk";
  return "en";
}

function loadBooks() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data)
      ? data.filter((item) => item && item.location && (item.isbn || item.manual))
      : [];
  } catch {
    return [];
  }
}

function loadMetadataCache() {
  try {
    const data = JSON.parse(localStorage.getItem(METADATA_CACHE_KEY) || "{}");
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

function saveBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function t(key, values = {}) {
  let text = translations[language][key] ?? translations.en[key] ?? key;
  for (const [name, value] of Object.entries(values)) {
    text = text.replaceAll(`{${name}}`, value);
  }
  return text;
}

function applyLanguage() {
  document.documentElement.lang = language === "uk" ? "uk" : language;
  elements.languageSelect.value = language;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  renderBooks();
  renderRecentScan();
  updateScannerButton();
  if (activeLocation) {
    setStatus(scanning ? "statusCameraActive" : "statusReady", "neutral", { location: activeLocation });
  } else {
    setStatus("statusChooseLocation");
  }
}

function setStatus(key, type = "neutral", values = {}) {
  elements.statusText.textContent = t(key, values);
  elements.statusBanner.classList.remove("success", "error", "loading");
  if (type !== "neutral") elements.statusBanner.classList.add(type);
  const icons = { neutral: "→", success: "✓", error: "!", loading: "•••" };
  elements.statusBanner.querySelector(".status-icon").textContent = icons[type];
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("show"), 2800);
}

function setLocation() {
  const value = elements.locationInput.value.trim().replace(/\s+/g, " ");
  if (!value) {
    elements.locationInput.focus();
    return;
  }
  activeLocation = value;
  localStorage.setItem(LOCATION_KEY, activeLocation);
  elements.locationInput.value = "";
  elements.activeLocationPill.textContent = activeLocation;
  elements.activeLocationPill.hidden = false;
  updateScannerButton();
  setStatus("statusReady", "success", { location: activeLocation });
  showToast(t("locationSet", { location: activeLocation }));
}

function normalizeIsbn(value) {
  return String(value).toUpperCase().replace(/[^0-9X]/g, "");
}

function isbn13To10(isbn) {
  if (!/^978\d{10}$/.test(isbn)) return "";
  const body = isbn.slice(3, 12);
  const sum = body.split("").reduce((total, digit, index) => total + Number(digit) * (10 - index), 0);
  const checkValue = (11 - (sum % 11)) % 11;
  return `${body}${checkValue === 10 ? "X" : checkValue}`;
}

function isbn10To13(isbn) {
  if (!/^\d{9}[\dX]$/.test(isbn)) return "";
  const body = `978${isbn.slice(0, 9)}`;
  const sum = body.split("").reduce((total, digit, index) => {
    return total + Number(digit) * (index % 2 === 0 ? 1 : 3);
  }, 0);
  return `${body}${(10 - (sum % 10)) % 10}`;
}

function equivalentIsbns(isbn) {
  const normalized = normalizeIsbn(isbn);
  const equivalent = normalized.length === 13 ? isbn13To10(normalized) : isbn10To13(normalized);
  return [...new Set([normalized, equivalent].filter(Boolean))];
}

function isValidIsbn(isbn) {
  if (/^\d{13}$/.test(isbn)) {
    if (!isbn.startsWith("978") && !isbn.startsWith("979")) return false;
    const sum = isbn.slice(0, 12).split("").reduce((total, digit, index) => {
      return total + Number(digit) * (index % 2 === 0 ? 1 : 3);
    }, 0);
    return (10 - (sum % 10)) % 10 === Number(isbn[12]);
  }
  if (/^\d{9}[\dX]$/.test(isbn)) {
    const sum = isbn.split("").reduce((total, digit, index) => {
      const value = digit === "X" ? 10 : Number(digit);
      return total + value * (10 - index);
    }, 0);
    return sum % 11 === 0;
  }
  return false;
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function fetchJson(url, timeout = 7000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      const error = new Error(`HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return await response.json();
  } finally {
    window.clearTimeout(timer);
  }
}

function cleanMetadata(metadata) {
  return {
    title: typeof metadata?.title === "string" ? metadata.title.trim() : "",
    authors: typeof metadata?.authors === "string" ? metadata.authors.trim() : "",
  };
}

function isPlaceholderMetadata(metadata) {
  const placeholderTitles = Object.values(translations).flatMap((copy) => [copy.unknownTitle, copy.lookingUpTitle]);
  const placeholderAuthors = Object.values(translations).flatMap((copy) => [copy.unknownAuthor, copy.lookingUpAuthor]);
  return placeholderTitles.includes(metadata.title) || placeholderAuthors.includes(metadata.authors);
}

function rememberMetadata(isbn, metadata) {
  const clean = cleanMetadata(metadata);
  if (!clean.title || !clean.authors || isPlaceholderMetadata(clean)) return;
  const keys = equivalentIsbns(isbn);
  keys.forEach((key) => {
    metadataCache[key] = clean;
  });
  localStorage.setItem(METADATA_CACHE_KEY, JSON.stringify(metadataCache));
}

function findCachedMetadata(isbn) {
  for (const candidate of equivalentIsbns(isbn)) {
    const cached = cleanMetadata(metadataCache[candidate]);
    if (cached.title || cached.authors) return cached;
  }
  return null;
}

async function loadRegionalCatalog() {
  if (!regionalCatalogPromise) {
    regionalCatalogPromise = fetchJson(REGIONAL_CATALOG_URL, 4000).catch((error) => {
      regionalCatalogPromise = null;
      throw error;
    });
  }
  return regionalCatalogPromise;
}

async function findInRegionalCatalog(isbn) {
  try {
    const catalog = await loadRegionalCatalog();
    for (const candidate of equivalentIsbns(isbn)) {
      const metadata = cleanMetadata(catalog[candidate]);
      if (metadata.title || metadata.authors) return metadata;
    }
  } catch (error) {
    console.warn("Regional catalog lookup failed", error);
  }
  return null;
}

async function findInOpenLibrary(isbn) {
  try {
    const keys = equivalentIsbns(isbn).map((candidate) => `ISBN:${candidate}`);
    const data = await fetchJson(
      `https://openlibrary.org/api/books?bibkeys=${encodeURIComponent(keys.join(","))}&format=json&jscmd=data`,
    );
    for (const key of keys) {
      if (!data[key]) continue;
      const book = data[key];
      return cleanMetadata({
        title: book.title || "",
        authors: Array.isArray(book.authors) ? book.authors.map((author) => author.name).filter(Boolean).join(", ") : "",
      });
    }
  } catch (error) {
    console.warn("Open Library lookup failed", error);
  }
  return null;
}

function googleVolumeMatches(info, isbnCandidates) {
  const identifiers = Array.isArray(info?.industryIdentifiers)
    ? info.industryIdentifiers.map((identifier) => normalizeIsbn(identifier.identifier)).filter(Boolean)
    : [];
  return identifiers.some((identifier) => isbnCandidates.includes(identifier));
}

async function findInGoogleBooks(isbn) {
  const candidates = equivalentIsbns(isbn);
  for (const candidate of candidates) {
    try {
      const data = await fetchJson(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(`isbn:${candidate}`)}&maxResults=5`,
      );
      const info = data.items?.map((item) => item.volumeInfo).find((item) => googleVolumeMatches(item, candidates));
      if (!info) continue;
      return cleanMetadata({
        title: info.title || "",
        authors: Array.isArray(info.authors) ? info.authors.join(", ") : "",
      });
    } catch (error) {
      console.warn("Google Books lookup failed", error);
      if (error.status === 403 || error.status === 429) break;
    }
  }
  return null;
}

async function findBook(isbn) {
  const cached = findCachedMetadata(isbn);
  if (cached) return cached;

  const regional = await findInRegionalCatalog(isbn);
  if (regional) return regional;

  const openLibrary = await findInOpenLibrary(isbn);
  if (openLibrary) return openLibrary;

  const googleBooks = await findInGoogleBooks(isbn);
  if (googleBooks) return googleBooks;

  return { title: "", authors: "" };
}

async function processIsbn(rawValue) {
  if (!activeLocation) {
    setStatus("statusChooseLocation", "error");
    elements.locationInput.focus();
    return;
  }
  const isbn = normalizeIsbn(rawValue);
  if (!isValidIsbn(isbn)) {
    setStatus("statusInvalid", "error");
    return;
  }
  const duplicate = books.find(
    (book) => book.isbn === isbn && book.location.toLowerCase() === activeLocation.toLowerCase(),
  );
  if (duplicate) {
    setStatus("statusDuplicate", "error", { isbn, location: activeLocation });
    showRecentScan({
      type: "duplicate",
      title: duplicate.title || isbn,
      meta: duplicate.authors || t("recentLocation", { location: activeLocation }),
    }, true);
    return;
  }
  if (scanLock) return;

  scanLock = true;
  showScanFeedback(t("scanCaptured"));
  showRecentScan({
    type: "searching",
    title: `ISBN ${isbn}`,
    meta: t("recentLocation", { location: activeLocation }),
  });
  if (navigator.vibrate) navigator.vibrate([70, 35, 70]);
  setStatus("statusLookingUp", "loading", { isbn });

  const record = {
    id: makeId(),
    location: activeLocation,
    isbn,
    title: t("lookingUpTitle"),
    authors: t("lookingUpAuthor"),
    addedAt: new Date().toISOString(),
    loading: true,
  };
  books.unshift(record);
  saveBooks();
  renderBooks();
  elements.isbnInput.value = "";

  const info = await findBook(isbn);
  record.title = info.title || t("unknownTitle");
  record.authors = info.authors || t("unknownAuthor");
  record.loading = false;
  rememberMetadata(isbn, record);
  saveBooks();
  renderBooks();
  setStatus("statusAdded", "success", { title: record.title, location: record.location });
  showScanFeedback(t("scanAdded", { title: record.title }), 3200);
  showRecentScan({
    type: "added",
    title: record.title,
    meta: record.authors,
  }, true);

  window.setTimeout(() => {
    scanLock = false;
  }, 1200);
}

function renderRecentScan() {
  if (!recentScanState) return;
  const labels = {
    searching: "recentSearching",
    added: "recentAdded",
    duplicate: "recentDuplicate",
  };
  const icons = { searching: "…", added: "✓", duplicate: "!" };
  elements.recentScanCard.hidden = false;
  elements.recentScanCard.dataset.state = recentScanState.type;
  elements.recentScanIcon.textContent = icons[recentScanState.type] || "✓";
  elements.recentScanLabel.textContent = t(labels[recentScanState.type] || "recentAdded");
  elements.recentScanTitle.textContent = recentScanState.title;
  elements.recentScanMeta.textContent = recentScanState.meta;
  elements.recentScanCount.textContent = t("recentTotal", { count: books.length });
}

function showRecentScan(state, floatOnMobile = false) {
  window.clearTimeout(recentScanTimer);
  recentScanState = state;
  renderRecentScan();
  elements.recentScanCard.classList.remove("is-new", "is-floating");
  window.requestAnimationFrame(() => {
    elements.recentScanCard.classList.add("is-new");
    if (floatOnMobile) elements.recentScanCard.classList.add("is-floating");
  });
  if (floatOnMobile) {
    recentScanTimer = window.setTimeout(() => {
      elements.recentScanCard.classList.remove("is-floating");
    }, 5200);
  }
}

function toggleManualBookForm(forceOpen) {
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : elements.manualBookForm.hidden;
  elements.manualBookForm.hidden = !shouldOpen;
  elements.noIsbnToggle.setAttribute("aria-expanded", String(shouldOpen));
  elements.noIsbnToggle.classList.toggle("is-open", shouldOpen);
  if (shouldOpen) elements.manualTitleInput.focus();
}

function addBookWithoutIsbn() {
  if (!activeLocation) {
    setStatus("statusChooseLocation", "error");
    elements.locationInput.focus();
    return;
  }

  const title = elements.manualTitleInput.value.trim().replace(/\s+/g, " ");
  const authors = elements.manualAuthorInput.value.trim().replace(/\s+/g, " ");
  if (!title) {
    elements.manualTitleInput.focus();
    return;
  }

  const record = {
    id: makeId(),
    location: activeLocation,
    isbn: "",
    title,
    authors,
    addedAt: new Date().toISOString(),
    loading: false,
    manual: true,
  };
  books.unshift(record);
  saveBooks();
  renderBooks();
  setStatus("statusAdded", "success", { title: record.title, location: record.location });
  showRecentScan({
    type: "added",
    title: record.title,
    meta: record.authors || t("recentLocation", { location: record.location }),
  }, true);
  elements.manualBookForm.reset();
  elements.manualTitleInput.focus();
}

function showScanFeedback(message, duration = 1500) {
  window.clearTimeout(scanFeedbackTimer);
  elements.scanFeedbackText.textContent = message;
  elements.scanFeedback.classList.add("show");
  elements.scannerStage.classList.add("scan-success");
  scanFeedbackTimer = window.setTimeout(() => {
    elements.scanFeedback.classList.remove("show");
    elements.scannerStage.classList.remove("scan-success");
  }, duration);
}

async function getPreferredBackCameraId() {
  if (!navigator.mediaDevices?.getUserMedia) return null;

  const permissionStream = await navigator.mediaDevices.getUserMedia({
    audio: false,
    video: {
      facingMode: { ideal: "environment" },
      width: { ideal: 1920 },
      height: { ideal: 1080 },
    },
  });
  permissionStream.getTracks().forEach((track) => track.stop());

  const devices = await navigator.mediaDevices.enumerateDevices();
  const cameras = devices.filter((device) => device.kind === "videoinput");
  if (!cameras.length) return null;

  const scoreCamera = (camera) => {
    const label = camera.label.toLowerCase();
    let score = 0;
    if (/back|rear|environment|world/.test(label)) score += 50;
    if (/front|user|facetime/.test(label)) score -= 100;
    if (/ultra|0\.5/.test(label)) score -= 40;
    if (/wide/.test(label)) score += 15;
    return score;
  };

  return cameras.sort((left, right) => scoreCamera(right) - scoreCamera(left))[0]?.deviceId || null;
}

function handleBarcodeDetection(result) {
  const code = normalizeIsbn(result?.codeResult?.code || "");
  if (!code) return;

  const now = Date.now();
  if (code === lastDetectedValue && now - lastDetectedAt < 3500) return;
  lastDetectedValue = code;
  lastDetectedAt = now;
  processIsbn(code);
}

function initializeQuagga(deviceId) {
  const videoConstraints = {
    facingMode: { ideal: "environment" },
    width: { min: 1280, ideal: 1920 },
    height: { min: 720, ideal: 1080 },
    aspectRatio: { ideal: 16 / 9 },
  };
  if (deviceId) {
    delete videoConstraints.facingMode;
    videoConstraints.deviceId = { exact: deviceId };
  }

  return new Promise((resolve, reject) => {
    Quagga.init(
      {
        inputStream: {
          name: "Shelfscan camera",
          type: "LiveStream",
          target: document.querySelector("#reader"),
          size: 1280,
          constraints: videoConstraints,
          area: { top: "12%", right: "3%", left: "3%", bottom: "12%" },
          singleChannel: false,
        },
        frequency: 12,
        locate: true,
        locator: {
          halfSample: false,
          patchSize: "medium",
        },
        decoder: {
          readers: ["ean_reader", "ean_8_reader", "upc_reader", "upc_e_reader"],
          multiple: false,
        },
      },
      (error) => (error ? reject(error) : resolve()),
    );
  });
}

async function optimizeCameraTrack() {
  const track = Quagga.CameraAccess?.getActiveTrack?.();
  if (!track?.getCapabilities || !track.applyConstraints) return;

  try {
    const capabilities = track.getCapabilities();
    const advanced = {};
    if (Array.isArray(capabilities.focusMode) && capabilities.focusMode.includes("continuous")) {
      advanced.focusMode = "continuous";
    }
    if (capabilities.zoom && Number.isFinite(capabilities.zoom.min) && Number.isFinite(capabilities.zoom.max)) {
      advanced.zoom = Math.min(capabilities.zoom.max, Math.max(capabilities.zoom.min, 1.4));
    }
    if (Object.keys(advanced).length) {
      await track.applyConstraints({ advanced: [advanced] });
    }
  } catch (error) {
    console.info("Camera focus optimization is not supported on this device", error);
  }
}

async function startScanner() {
  if (!activeLocation || scannerStarting || scanning) return;
  if (!navigator.mediaDevices?.getUserMedia || !Quagga) {
    setStatus("statusLibraryError", "error");
    return;
  }

  scannerStarting = true;
  updateScannerButton();
  setStatus("statusCameraStarting", "loading");
  try {
    const preferredCameraId = await getPreferredBackCameraId();
    try {
      await initializeQuagga(preferredCameraId);
    } catch (cameraSelectionError) {
      if (!preferredCameraId) throw cameraSelectionError;
      try { Quagga.stop(); } catch { /* The first camera did not start. */ }
      await Quagga.CameraAccess?.release?.();
      document.querySelector("#reader").replaceChildren();
      await initializeQuagga(null);
    }
    Quagga.offDetected(handleBarcodeDetection);
    Quagga.onDetected(handleBarcodeDetection);
    Quagga.start();
    scanner = Quagga;
    scanning = true;
    elements.scannerStage.classList.add("is-active");
    await optimizeCameraTrack();
    setStatus("statusCameraActive", "success");
  } catch (error) {
    console.warn("Camera start failed", error);
    try { Quagga.stop(); } catch { /* Nothing to stop. */ }
    scanner = null;
    scanning = false;
    elements.scannerStage.classList.remove("is-active");
    setStatus("statusCameraError", "error");
  } finally {
    scannerStarting = false;
    updateScannerButton();
  }
}

async function stopScanner() {
  if (!scanner && !scanning) return;
  try {
    Quagga.offDetected(handleBarcodeDetection);
    Quagga.stop();
    await Quagga.CameraAccess?.release?.();
  } catch (error) {
    console.warn("Camera stop failed", error);
  }
  document.querySelector("#reader").replaceChildren();
  scanner = null;
  scanning = false;
  scanLock = false;
  lastDetectedValue = "";
  lastDetectedAt = 0;
  elements.scannerStage.classList.remove("is-active");
  updateScannerButton();
  setStatus("statusCameraStopped");
}

function updateScannerButton() {
  elements.scanButton.querySelector("[data-i18n]").textContent = t(scanning ? "stopCamera" : "startCamera");
  elements.scanButton.classList.toggle("is-stopping", scanning);
  elements.scanButton.disabled = !activeLocation || scannerStarting;
}

function renderBooks() {
  const hasBooks = books.length > 0;
  elements.bookCount.textContent = String(books.length);
  elements.locationCount.textContent = String(new Set(books.map((book) => book.location.toLowerCase())).size);
  elements.copyButton.disabled = !hasBooks;
  elements.csvButton.disabled = !hasBooks;
  elements.clearButton.hidden = !hasBooks;

  elements.inventoryList.replaceChildren();
  if (!hasBooks) {
    elements.inventoryList.append(elements.emptyState);
    return;
  }

  books.forEach((book, index) => {
    const row = elements.rowTemplate.content.firstElementChild.cloneNode(true);
    row.dataset.id = book.id;
    row.querySelector(".book-index").textContent = String(index + 1).padStart(2, "0");

    const titleInput = row.querySelector(".book-title");
    const authorInput = row.querySelector(".book-author");
    titleInput.value = book.title;
    authorInput.value = book.authors;
    titleInput.disabled = Boolean(book.loading);
    authorInput.disabled = Boolean(book.loading);
    titleInput.setAttribute("aria-label", t("titleAria"));
    authorInput.setAttribute("aria-label", t("authorAria"));

    titleInput.addEventListener("change", () => updateBook(book.id, "title", titleInput.value));
    authorInput.addEventListener("change", () => updateBook(book.id, "authors", authorInput.value));

    row.querySelector(".book-location").textContent = book.location;
    row.querySelector(".book-isbn").textContent = book.isbn || t("noIsbnDisplay");
    row.querySelector(".book-time").textContent = formatDate(book.addedAt);

    const removeButton = row.querySelector(".remove-button");
    removeButton.setAttribute("aria-label", t("removeAria", { title: book.title }));
    removeButton.addEventListener("click", () => removeBook(book.id));
    elements.inventoryList.append(row);
  });
}

function formatDate(value) {
  const locales = { en: "en-GB", ru: "ru-RU", uk: "uk-UA" };
  try {
    return new Intl.DateTimeFormat(locales[language], {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  } catch {
    return "";
  }
}

function updateBook(id, field, value) {
  const book = books.find((item) => item.id === id);
  if (!book) return;
  book[field] = value.trim() || (field === "title" ? t("unknownTitle") : t("unknownAuthor"));
  rememberMetadata(book.isbn, book);
  saveBooks();
  renderBooks();
}

function removeBook(id) {
  books = books.filter((book) => book.id !== id);
  saveBooks();
  renderBooks();
}

function exportRows() {
  const headers = [t("catalogHeader"), t("isbnHeader"), t("titleHeader"), t("authorsHeader"), t("addedHeader")];
  const rows = books.map((book) => [
    book.location,
    book.isbn,
    book.title,
    book.authors,
    new Date(book.addedAt).toISOString(),
  ]);
  return [headers, ...rows];
}

async function copyForSheets() {
  const tsv = exportRows()
    .map((row) => row.map((cell) => String(cell).replaceAll("\t", " ").replaceAll(/\r?\n/g, " ")).join("\t"))
    .join("\n");
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(tsv);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = tsv;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.append(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      textarea.remove();
      if (!copied) throw new Error("Copy command failed");
    }
    showToast(t("copied"));
  } catch {
    showToast(t("copyFailed"));
  }
}

function csvCell(value) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

function downloadCsv() {
  const csv = `\ufeff${exportRows().map((row) => row.map(csvCell).join(",")).join("\r\n")}`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `shelfscan-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(t("csvReady"));
}

elements.languageSelect.addEventListener("change", (event) => {
  language = event.target.value;
  localStorage.setItem(LANGUAGE_KEY, language);
  applyLanguage();
});

elements.setLocationButton.addEventListener("click", setLocation);
elements.locationInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") setLocation();
});

elements.scanButton.addEventListener("click", () => (scanning ? stopScanner() : startScanner()));
elements.manualForm.addEventListener("submit", (event) => {
  event.preventDefault();
  processIsbn(elements.isbnInput.value);
});
elements.noIsbnToggle.addEventListener("click", () => toggleManualBookForm());
elements.manualBookForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addBookWithoutIsbn();
});
elements.copyButton.addEventListener("click", copyForSheets);
elements.csvButton.addEventListener("click", downloadCsv);
elements.clearButton.addEventListener("click", () => {
  if (!window.confirm(t("confirmClear"))) return;
  books = [];
  saveBooks();
  renderBooks();
  showToast(t("allCleared"));
});

window.addEventListener("pagehide", () => {
  if (scanning && scanner) {
    try {
      Quagga.offDetected(handleBarcodeDetection);
      Quagga.stop();
    } catch { /* The camera is already closed. */ }
  }
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
if (activeLocation) {
  elements.activeLocationPill.textContent = activeLocation;
  elements.activeLocationPill.hidden = false;
}
applyLanguage();
