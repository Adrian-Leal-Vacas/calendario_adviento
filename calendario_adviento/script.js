/* ==========================================================
   CALENDARIO DE ADVIENTO · Fase 3
   Desbloqueo temporal + localStorage + contenido dinámico.

   La configuración de los 25 regalos está en content.js.
   Las fechas de desbloqueo siguen aquí, en DAY_SCHEDULE.
   ========================================================== */

"use strict";

const STORAGE_KEY = "calendario-adviento-2026-opened-days-test-v1";
const RESET_QUERY_PARAMETER = "reset-progress";

/* Horario de pruebas: sustituye estas 25 fechas para diciembre. */
const DAY_SCHEDULE = [
  { day: 1, unlockAt: "2026-12-01T01:00:00" },
  { day: 2, unlockAt: "2026-12-02T01:00:00" },
  { day: 3, unlockAt: "2026-12-03T01:00:00" },
  { day: 4, unlockAt: "2026-12-04T01:00:00" },
  { day: 5, unlockAt: "2026-12-05T01:00:00" },
  { day: 6, unlockAt: "2026-12-06T01:00:00" },
  { day: 7, unlockAt: "2026-12-07T01:00:00" },
  { day: 8, unlockAt: "2026-12-08T01:00:00" },
  { day: 9, unlockAt: "2026-12-09T01:00:00" },
  { day: 10, unlockAt: "2026-12-10T01:00:00" },
  { day: 11, unlockAt: "2026-12-11T01:00:00" },
  { day: 12, unlockAt: "2026-12-12T01:00:00" },
  { day: 13, unlockAt: "2026-12-13T01:00:00" },
  { day: 14, unlockAt: "2026-12-14T01:00:00" },
  { day: 15, unlockAt: "2026-12-15T01:00:00" },
  { day: 16, unlockAt: "2026-12-16T01:00:00" },
  { day: 17, unlockAt: "2026-12-17T01:00:00" },
  { day: 18, unlockAt: "2026-12-18T01:00:00" },
  { day: 19, unlockAt: "2026-12-19T01:00:00" },
  { day: 20, unlockAt: "2026-12-20T01:00:00" },
  { day: 21, unlockAt: "2026-12-21T01:00:00" },
  { day: 22, unlockAt: "2026-12-22T01:00:00" },
  { day: 23, unlockAt: "2026-12-23T01:00:00" },
  { day: 24, unlockAt: "2026-12-24T01:00:00" },
  { day: 25, unlockAt: "2026-12-25T01:00:00" }
];

const scheduleByDay = new Map(DAY_SCHEDULE.map((item) => [item.day, item]));
const contentByDay = new Map(
  (Array.isArray(window.ADVENT_CONTENT) ? window.ADVENT_CONTENT : [])
    .filter((item) => item && Number.isInteger(Number(item.day)))
    .map((item) => [Number(item.day), item])
);

const cards = Array.from(document.querySelectorAll(".day-card[data-day]"));
const calendarProgressLabel = document.getElementById("calendar-progress-label");
const calendarProgressFill = document.getElementById("calendar-progress-fill");
const calendarProgressTrack = document.getElementById("calendar-progress-track");
const feedback = document.getElementById("calendar-feedback");
const feedbackMessage = document.getElementById("calendar-feedback-message");
const feedbackCountdown = document.getElementById("calendar-feedback-countdown");
const modal = document.getElementById("day-modal");
const modalContentRoot = document.getElementById("modal-content");
const modalDynamic = document.getElementById("modal-dynamic");
const modalDay = document.getElementById("modal-day");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalCloseButton = document.querySelector("[data-modal-close]");

let openedDays = loadOpenedDays();
let feedbackDay = null;
let lastFocusedCard = null;

const unlockDateFormatter = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit"
});

function loadOpenedDays() {
  try {
    const currentUrl = new URL(window.location.href);
    const shouldReset = currentUrl.searchParams.get(RESET_QUERY_PARAMETER) === "1";

    if (shouldReset) {
      window.localStorage.removeItem(STORAGE_KEY);
      currentUrl.searchParams.delete(RESET_QUERY_PARAMETER);
      window.history.replaceState({}, document.title, currentUrl.pathname + currentUrl.search + currentUrl.hash);
      return new Set();
    }

    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    if (!storedValue) return new Set();

    const parsedValue = JSON.parse(storedValue);
    if (!Array.isArray(parsedValue)) return new Set();

    return new Set(
      parsedValue
        .map(Number)
        .filter((day) => Number.isInteger(day) && day >= 1 && day <= 25)
    );
  } catch (error) {
    console.warn("No se pudo leer el progreso guardado del calendario.", error);
    return new Set();
  }
}

function saveOpenedDays() {
  try {
    const daysToSave = Array.from(openedDays).sort((a, b) => a - b);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(daysToSave));
  } catch (error) {
    console.warn("No se pudo guardar el progreso del calendario.", error);
  }
}

function getUnlockDate(day) {
  const dayConfig = scheduleByDay.get(day);
  if (!dayConfig) return null;

  const unlockDate = new Date(dayConfig.unlockAt);
  return Number.isNaN(unlockDate.getTime()) ? null : unlockDate;
}

function padNumber(value) {
  return String(value).padStart(2, "0");
}

function formatRemaining(milliseconds) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours} h ${padNumber(minutes)} min ${padNumber(seconds)} s`;
  }

  return `${padNumber(minutes)} min ${padNumber(seconds)} s`;
}

function updateProgress() {
  const openedCount = openedDays.size;
  const percentage = (openedCount / 25) * 100;

  if (calendarProgressLabel) {
    calendarProgressLabel.textContent = `${openedCount} de 25 regalos abiertos`;
  }

  if (calendarProgressFill) {
    calendarProgressFill.style.width = `${percentage}%`;
  }

  if (calendarProgressTrack) {
    calendarProgressTrack.setAttribute("aria-valuenow", String(openedCount));
    calendarProgressTrack.setAttribute("aria-valuetext", `${openedCount} de 25 regalos abiertos`);
  }
}

function updateCardStates() {
  const now = new Date();

  cards.forEach((card) => {
    const day = Number(card.dataset.day);
    const unlockDate = getUnlockDate(day);
    const label = card.querySelector(".day-card__label");
    const icon = card.querySelector(".day-card__lock");
    const isOpened = openedDays.has(day);
    const isUnlocked = isOpened || (unlockDate !== null && now >= unlockDate);

    card.classList.toggle("day-card--locked", !isUnlocked);
    card.classList.toggle("day-card--available", isUnlocked && !isOpened);
    card.classList.toggle("day-card--opened", isOpened);
    card.setAttribute("aria-disabled", String(!isUnlocked));

    if (isOpened) {
      card.setAttribute("aria-label", `Día ${day}: ya abierto`);
      if (label) label.textContent = "YA ABIERTO";
      if (icon) icon.textContent = "♥";
    } else if (isUnlocked) {
      card.setAttribute("aria-label", `Día ${day}: disponible para abrir`);
      if (label) label.textContent = "ÁBREME";
      if (icon) icon.textContent = "✦";
    } else {
      card.setAttribute("aria-label", `Día ${day}: bloqueado hasta ${unlockDate ? unlockDateFormatter.format(unlockDate) : "una fecha pendiente"}`);
      if (label) label.textContent = "UNA SORPRESA";
      if (icon) icon.textContent = "✧";
    }
  });

  updateProgress();
}

function showLockedFeedback(day, unlockDate) {
  feedbackDay = day;
  feedback.hidden = false;
  feedbackMessage.textContent = `El regalo ${padNumber(day)} todavía está cerrado. Se desbloquea el ${unlockDateFormatter.format(unlockDate)}.`;
  updateCountdownFeedback();
}

function updateCountdownFeedback() {
  if (feedbackDay === null || feedback.hidden) return;

  const unlockDate = getUnlockDate(feedbackDay);
  if (!unlockDate) return;

  const remaining = unlockDate.getTime() - Date.now();

  if (remaining <= 0) {
    feedbackMessage.textContent = `¡El regalo ${padNumber(feedbackDay)} ya está disponible!`;
    feedbackCountdown.textContent = "Puedes abrirlo ahora.";
    feedback.classList.add("calendar-feedback--ready");
    feedbackDay = null;
    return;
  }

  feedbackCountdown.textContent = `Tiempo restante: ${formatRemaining(remaining)}`;
  feedback.classList.remove("calendar-feedback--ready");
}

function hideFeedback() {
  feedbackDay = null;
  feedback.hidden = true;
  feedbackMessage.textContent = "";
  feedbackCountdown.textContent = "";
  feedback.classList.remove("calendar-feedback--ready");
}

/* ---------- Utilidades para crear contenido sin insertar HTML arbitrario ---------- */

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = String(text);
  return element;
}

function setModalType(type) {
  modalContentRoot.classList.remove(
    "day-modal__content--foto",
    "day-modal__content--audio",
    "day-modal__content--cancion",
    "day-modal__content--vale"
  );
  modalContentRoot.classList.add(`day-modal__content--${type}`);
  modalDynamic.replaceChildren();
}


function safeMediaSource(source) {
  if (typeof source !== "string" || !source.trim()) return null;

  const trimmedSource = source.trim();

  // Evitar direcciones relativas al protocolo.
  if (trimmedSource.startsWith("//")) return null;

  try {
    const parsedUrl = new URL(trimmedSource, document.baseURI);

    // Permitir HTTP y HTTPS cuando la web esté publicada.
    if (
      parsedUrl.protocol === "http:" ||
      parsedUrl.protocol === "https:"
    ) {
      return parsedUrl.href;
    }

    // Permitir archivos locales al probar desde Windows.
    if (
      window.location.protocol === "file:" &&
      parsedUrl.protocol === "file:"
    ) {
      return parsedUrl.href;
    }

    return null;

  } catch (error) {
    console.warn("Ruta multimedia no válida:", source);
    return null;
  }
}


function appendPlaceholder(container, message, icon = "✧") {
  const placeholder = createElement("div", "modal-media-placeholder");
  placeholder.setAttribute("role", "note");
  placeholder.append(
    createElement("span", "modal-media-placeholder__icon", icon),
    createElement("span", "modal-media-placeholder__text", message)
  );
  container.append(placeholder);
}

function getAudioMimeType(source) {
  const extension = source.split(/[?#]/)[0].split(".").pop().toLowerCase();
  const mimeTypes = {
    mp3: "audio/mpeg",
    m4a: "audio/mp4",
    mp4: "audio/mp4",
    aac: "audio/aac",
    wav: "audio/wav",
    ogg: "audio/ogg",
    oga: "audio/ogg",
    opus: "audio/ogg",
    weba: "audio/webm",
    webm: "audio/webm"
  };
  return mimeTypes[extension] || "";
}

function createAudioPlayer(source, label) {
  const safeSource = safeMediaSource(source);
  if (!safeSource) return null;

  const wrapper = createElement("div", "modal-audio");
  wrapper.append(createElement("p", "modal-audio__label", label || "Reproduce este audio"));

  const audio = createElement("audio", "modal-audio__player");
  audio.controls = true;
  audio.preload = "metadata";
  audio.setAttribute("aria-label", label || "Reproductor de audio");

  const audioSource = createElement("source");
  audioSource.src = safeSource;
  const mimeType = getAudioMimeType(safeSource);
  if (mimeType) audioSource.type = mimeType;

  audio.append(audioSource);
  audio.append("Tu navegador no puede reproducir este archivo de audio.");
  wrapper.append(audio);
  return wrapper;
}

function createExternalLink(url, label) {
  const safeUrl = safeMediaSource(url);
  if (!safeUrl) return null;

  const link = createElement("a", "modal-external-link", label);
  link.href = safeUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function getSongEmbedUrl(songUrl) {
  if (typeof songUrl !== "string" || !songUrl.trim()) return null;

  try {
    const url = new URL(songUrl.trim());
    const host = url.hostname.toLowerCase().replace(/^www\./, "");

    if (host === "youtu.be") {
      const videoId = url.pathname.split("/").filter(Boolean)[0];
      return videoId && /^[a-zA-Z0-9_-]{6,}$/.test(videoId)
        ? `https://www.youtube-nocookie.com/embed/${videoId}`
        : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
      const pathParts = url.pathname.split("/").filter(Boolean);
      let videoId = "";

      if (url.pathname === "/watch") videoId = url.searchParams.get("v") || "";
      else if (["embed", "shorts", "live"].includes(pathParts[0])) videoId = pathParts[1] || "";

      return /^[a-zA-Z0-9_-]{6,}$/.test(videoId)
        ? `https://www.youtube-nocookie.com/embed/${videoId}`
        : null;
    }

    if (host === "open.spotify.com") {
      const pathParts = url.pathname.split("/").filter(Boolean);
      if (pathParts[0] && pathParts[0].startsWith("intl-")) pathParts.shift();
      const contentType = pathParts[0];
      const contentId = pathParts[1];
      const supportedTypes = ["track", "album", "playlist", "episode", "show"];

      if (supportedTypes.includes(contentType) && /^[a-zA-Z0-9]+$/.test(contentId || "")) {
        return `https://open.spotify.com/embed/${contentType}/${contentId}`;
      }
    }
  } catch (error) {
    return null;
  }

  return null;
}

/* ---------- Renderizado de los cuatro tipos de regalo ---------- */

function renderPhotoContent(content) {
  const figure = createElement("figure", "modal-photo");
  const safeSource = safeMediaSource(content.image);

  if (!safeSource) {
    appendPlaceholder(figure, "Añade la fotografía en content.js para este día.", "♡");
  } else {
    const image = createElement("img", "modal-photo__image");
    image.src = safeSource;
    image.alt = content.alt || content.title || "Fotografía del calendario";
    image.loading = "lazy";
    image.decoding = "async";

    image.addEventListener("error", () => {
      figure.replaceChildren();
      appendPlaceholder(figure, "No se ha encontrado la fotografía. Comprueba su ruta en content.js.", "♡");
    }, { once: true });

    figure.append(image);
  }

  if (content.caption) {
    figure.append(createElement("figcaption", "modal-photo__caption", content.caption));
  }

  modalDynamic.append(figure);
}

function renderAudioContent(content) {
  const player = createAudioPlayer(content.audioSrc, content.audioLabel);
  if (player) {
    modalDynamic.append(player);
  } else {
    appendPlaceholder(modalDynamic, "Añade el archivo de audio en content.js para escuchar la nota de voz.", "♫");
  }
}

function renderSongContent(content) {
  const embedUrl = getSongEmbedUrl(content.songUrl);
  const localAudio = content.audioSrc ? createAudioPlayer(content.audioSrc, "Reproducir la canción") : null;

  if (embedUrl) {
    const embedWrapper = createElement("div", "modal-song-embed");
    const iframe = createElement("iframe", "modal-song-embed__frame");
    iframe.src = embedUrl;
    iframe.title = `Reproductor de ${content.title || "la canción"}`;
    iframe.classList.add(embedUrl.includes("youtube-nocookie.com") ? "modal-song-embed__frame--video" : "modal-song-embed__frame--spotify");
    iframe.loading = "lazy";
    iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    embedWrapper.append(iframe);
    modalDynamic.append(embedWrapper);

    const externalLink = createExternalLink(content.songUrl, "Abrir canción en su plataforma");
    if (externalLink) modalDynamic.append(externalLink);
  } else if (localAudio) {
    modalDynamic.append(localAudio);
  } else {
    appendPlaceholder(modalDynamic, "Añade un enlace de Spotify/YouTube o un archivo de audio en content.js.", "♫");
    const externalLink = createExternalLink(content.songUrl, "Abrir canción");
    if (externalLink) modalDynamic.append(externalLink);
  }

  if (content.songReason) {
    modalDynamic.append(
      createElement("p", "modal-song-reason", content.songReason)
    );
  }
}

function renderVoucherContent(content, day) {
  const ticket = createElement("article", "voucher-ticket");
  ticket.setAttribute("aria-label", "Vale regalo canjeable");

  const ticketTop = createElement("div", "voucher-ticket__top");
  ticketTop.append(
    createElement("span", "voucher-ticket__eyebrow", "UN VALE PARA TI"),
    createElement("span", "voucher-ticket__star", "✦")
  );

  const ticketBody = createElement("div", "voucher-ticket__body");
  ticketBody.append(
    createElement("p", "voucher-ticket__pretitle", "ESTE VALE ES POR"),
    createElement("h3", "voucher-ticket__title", content.voucherTitle || content.title || "Un regalo especial"),
    createElement("p", "voucher-ticket__details", content.voucherDetails || content.description || "Un detalle preparado con cariño.")
  );

  const ticketBottom = createElement("div", "voucher-ticket__bottom");
  ticketBottom.append(
    createElement("span", "voucher-ticket__code", content.voucherCode || `REGALO-${padNumber(day)}`),
    createElement("span", "voucher-ticket__validity", content.validity || "Canjeable cuando quieras")
  );

  ticket.append(ticketTop, ticketBody, ticketBottom);
  modalDynamic.append(ticket);
}

function renderDayContent(day) {
  const content = contentByDay.get(day);
  const supportedTypes = ["foto", "audio", "cancion", "vale"];

  if (!content || !supportedTypes.includes(content.type)) {
    setModalType("vale");
    modalTitle.textContent = "Una sorpresa para ti";
    modalDescription.textContent = "Todavía no hay contenido configurado para este regalo. Añádelo en content.js.";
    appendPlaceholder(modalDynamic, `Configura el contenido del día ${padNumber(day)} en content.js.`);
    return;
  }

  setModalType(content.type);
  modalTitle.textContent = content.title || "Una sorpresa para ti";
  modalDescription.textContent = content.description || "Un pequeño detalle preparado para ti.";

  switch (content.type) {
    case "foto":
      renderPhotoContent(content);
      break;
    case "audio":
      renderAudioContent(content);
      break;
    case "cancion":
      renderSongContent(content);
      break;
    case "vale":
      renderVoucherContent(content, day);
      break;
    default:
      appendPlaceholder(modalDynamic, "No se reconoce el tipo de contenido.");
  }
}

function openDayModal(day) {
  if (!openedDays.has(day)) {
    openedDays.add(day);
    saveOpenedDays();
    updateCardStates();
  }

  modalDay.textContent = `DÍA ${padNumber(day)}`;
  renderDayContent(day);

  lastFocusedCard = cards.find((card) => Number(card.dataset.day) === day) || null;
  if (!modal.open) modal.showModal();
}

function handleCardClick(event) {
  const card = event.currentTarget;
  const day = Number(card.dataset.day);
  const unlockDate = getUnlockDate(day);

  if (!unlockDate) return;

  if (Date.now() < unlockDate.getTime()) {
    showLockedFeedback(day, unlockDate);
    return;
  }

  hideFeedback();
  openDayModal(day);
}

function closeModal() {
  if (modal.open) modal.close();
}

cards.forEach((card) => card.addEventListener("click", handleCardClick));

if (modalCloseButton) {
  modalCloseButton.addEventListener("click", closeModal);
}

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

modal.addEventListener("close", () => {
  if (lastFocusedCard) lastFocusedCard.focus();
});

updateCardStates();

window.setInterval(() => {
  updateCardStates();
  updateCountdownFeedback();
}, 1000);
