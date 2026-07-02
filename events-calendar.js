const EVENT_THEME_IMAGES = {
  fireworks:
    "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80",
  music:
    "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
  food:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
  festival:
    "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80",
  outdoor:
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
  holiday:
    "https://images.unsplash.com/photo-1512389142860-9c449e58a814?auto=format&fit=crop&w=800&q=80",
  default:
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
};

function parseEventDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatEventDateParts(dateString) {
  const date = parseEventDate(dateString);

  return {
    short: date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    month: date.toLocaleDateString("en-US", { month: "short" }),
    day: date.getDate(),
    full: date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
  };
}

function getEventThemeImage(title) {
  const text = title.toLowerCase();

  if (/firework|independence|fourth|july 4|stars|stripes|boom|midnight parade/i.test(text)) {
    return EVENT_THEME_IMAGES.fireworks;
  }

  if (/music|concert|fest|dj|bluegrass|jazz|residenc/i.test(text)) {
    return EVENT_THEME_IMAGES.music;
  }

  if (/food|wine|bbq|restaurant|culinary|uncorked|auction|tasting|oktoberfest/i.test(text)) {
    return EVENT_THEME_IMAGES.food;
  }

  if (/halloween|christmas|holiday|tree lighting|thanksgiving|new year|oogie|fantasy of lights/i.test(text)) {
    return EVENT_THEME_IMAGES.holiday;
  }

  if (/trail|harvest|fair|parade|market|airshow|run|cruise|pool/i.test(text)) {
    return EVENT_THEME_IMAGES.outdoor;
  }

  if (/festival|celebration|weekend|bash|party|expo/i.test(text)) {
    return EVENT_THEME_IMAGES.festival;
  }

  return EVENT_THEME_IMAGES.default;
}

function getEventImageKey(locationName, event) {
  const slug = `${locationName}-${event.title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `event-${slug}`;
}

function renderEventCard(event, index) {
  const dateParts = formatEventDateParts(event.date);

  return `
    <article class="events-grid-card" data-event-index="${index}">
      <div class="events-grid-card-image-wrap">
        <div class="events-grid-card-image-skeleton" aria-hidden="true"></div>
        <span class="events-grid-card-date" aria-label="${dateParts.full}">${dateParts.short}</span>
      </div>
      <div class="events-grid-card-body">
        <h3>${event.title}</h3>
        <p class="events-grid-card-meta">${event.time} · ${event.venue}</p>
        <p class="events-grid-card-description">${event.description}</p>
      </div>
    </article>
  `;
}

function updateEventCardImage(container, index, imageUrl, altText) {
  const card = container.querySelector(`[data-event-index="${index}"]`);
  if (!card || !imageUrl) {
    return;
  }

  const wrap = card.querySelector(".events-grid-card-image-wrap");
  const skeleton = wrap?.querySelector(".events-grid-card-image-skeleton");
  if (skeleton) {
    skeleton.remove();
  }

  if (!wrap.querySelector(".events-grid-card-image")) {
    const img = document.createElement("img");
    img.className = "events-grid-card-image";
    img.src = imageUrl;
    img.alt = altText;
    img.loading = "lazy";
    wrap.prepend(img);
  }
}

async function loadEventImages(container, events, locationName) {
  await Promise.all(
    events.map(async (event, index) => {
      const imageKey = getEventImageKey(locationName, event);
      let imageUrl = null;

      if (typeof resolvePlaceImage === "function") {
        imageUrl = await resolvePlaceImage(imageKey, event.title, locationName);
      }

      if (!imageUrl) {
        imageUrl = event.image || getEventThemeImage(event.title);
      }

      updateEventCardImage(container, index, imageUrl, event.title);
    })
  );
}

function mountEventsPage(container, locationName) {
  const events = getYearEvents(locationName, EVENTS_CALENDAR_YEAR);

  if (!events.length) {
    container.innerHTML = `
      <div class="events-page">
        <div class="events-grid-wrap">
          <p class="events-list-empty">No events scheduled for ${EVENTS_CALENDAR_YEAR}.</p>
        </div>
      </div>
    `;
    return 0;
  }

  container.innerHTML = `
    <div class="events-page">
      <div class="events-grid-wrap">
        <section class="events-grid" aria-label="${EVENTS_CALENDAR_YEAR} event schedule">
          ${events.map((event, index) => renderEventCard(event, index)).join("")}
        </section>
      </div>
    </div>
  `;

  loadEventImages(container, events, locationName);

  return events.length;
}
