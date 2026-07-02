requireAuth();

const logoutBtn = document.getElementById("logout-btn");
const menuEmpty = document.getElementById("menu-empty");
const menuContent = document.getElementById("menu-content");
const menuCategoriesView = document.getElementById("menu-categories-view");
const menuLocationHeader = document.getElementById("menu-location-header");
const menuLocationBanner = document.getElementById("menu-location-banner");
const menuLocationName = document.getElementById("menu-location-name");
const menuLocationCampaign = document.getElementById("menu-location-campaign");
const locationPrevBtn = document.getElementById("location-prev");
const locationNextBtn = document.getElementById("location-next");
const menuCategoriesEl = document.getElementById("menu-categories");
const menuValueBuildScript = document.getElementById("menu-value-build-script");
const categoryFullscreen = document.getElementById("category-fullscreen");
const categoryCover = document.getElementById("category-cover");
const categoryBackBtn = document.getElementById("category-back");
const fullscreenLocation = document.getElementById("fullscreen-location");
const fullscreenCategory = document.getElementById("fullscreen-category");
const fullscreenCategoryIcon = document.getElementById("fullscreen-category-icon");
const categoryCount = document.getElementById("category-count");
const itemGrid = document.getElementById("item-grid");
const itemGridEmpty = document.getElementById("item-grid-empty");
const eventsCalendar = document.getElementById("events-calendar");
const pivotOrderBtn = document.getElementById("pivot-order-btn");
const pivotOrderMenu = document.getElementById("pivot-order-menu");
const mapPivotOrder = document.getElementById("map-pivot-order");
const guestLocationBtn = document.getElementById("guest-location-btn");
const guestLocationPanel = document.getElementById("guest-location-panel");
const mapGuestLocation = document.getElementById("map-guest-location");
const guestLocationForm = document.getElementById("guest-location-form");
const guestLocationSearch = document.getElementById("guest-location-search");
const guestAutocompleteResults = document.getElementById("guest-autocomplete-results");
const guestLocationError = document.getElementById("guest-location-error");
const guestLocationStatus = document.getElementById("guest-location-status");
const guestLocationClearBtn = document.getElementById("guest-location-clear");
const cheapFlightsBtn = document.getElementById("cheap-flights-btn");
const guestNotesBtn = document.getElementById("guest-notes-btn");
const guestNotesPanel = document.getElementById("guest-notes-panel");
const mapGuestNotes = document.getElementById("map-guest-notes");
const guestNotesInput = document.getElementById("guest-notes-input");
const guestNotesIndicator = document.getElementById("guest-notes-indicator");
const guestNotesSaved = document.getElementById("guest-notes-saved");
const guestNotesClearBtn = document.getElementById("guest-notes-clear");
const mapTools = document.getElementById("map-tools");
const mapToolsBtn = document.getElementById("map-tools-btn");
const mapToolsMenu = document.getElementById("map-tools-menu");
const objectionsBtn = document.getElementById("objections-btn");
const objectionsOverlay = document.getElementById("objections-overlay");
const objectionsGridScreen = document.getElementById("objections-grid-screen");
const objectionsRebuttalScreen = document.getElementById("objections-rebuttal-screen");
const objectionsGrid = document.getElementById("objections-grid");
const objectionsOverlayClose = document.getElementById("objections-overlay-close");
const objectionsRebuttalClose = document.getElementById("objections-rebuttal-close");
const objectionsBackBtn = document.getElementById("objections-back-btn");
const objectionsViewerCategory = document.getElementById("objections-viewer-category");
const objectionsViewerTitle = document.getElementById("objections-viewer-title");
const objectionsViewerCounter = document.getElementById("objections-viewer-counter");
const objectionsViewerText = document.getElementById("objections-viewer-text");
const objectionsViewerCard = document.getElementById("objections-viewer-card");
const objectionsPrevBtn = document.getElementById("objections-prev");
const objectionsNextBtn = document.getElementById("objections-next");
const headerUser = document.getElementById("header-user");
const globalSearchInput = document.getElementById("global-search");
const searchResults = document.getElementById("search-results");
const headerSearch = document.getElementById("header-search");
const menuPanel = document.querySelector(".menu-panel");

const PIVOT_CAMPAIGN_ORDER = ["NE", "SE", "MW", "West"];

logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem(GUEST_NOTES_KEY);
  logout();
  window.location.href = "index.html";
});

const categoryIconAttrs =
  'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';

const categories = [
  {
    id: "rooms",
    label: "Rooms",
    accent: "rooms",
    section: "property",
    comingSoon: true,
    description: "Room types and accommodation options for this destination.",
    icon: `<svg ${categoryIconAttrs}><path d="M3 7v12"/><path d="M21 7v12"/><path d="M3 11h18"/><path d="M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>`,
  },
  {
    id: "upcoming-events",
    label: "Upcoming Events",
    accent: "events",
    section: "property",
    comingSoon: true,
    description: "Scheduled events and happenings at this destination.",
    icon: `<svg ${categoryIconAttrs}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/></svg>`,
  },
  {
    id: "food-drink",
    label: "Food & Drink",
    accent: "food",
    section: "explore",
    comingSoon: true,
    description: "Local restaurants, cafes, and dining favorites worth visiting.",
    icon: `<svg ${categoryIconAttrs}><path d="M3 2v7c0 1.7 1.3 3 3 3h0c1.7 0 3-1.3 3-3V2"/><path d="M7 2v20"/><path d="M21 15V2"/><path d="M18 15v7"/><path d="M21 8a3 3 0 0 0-3-3h0a3 3 0 0 0-3 3v7h6V8Z"/></svg>`,
  },
  {
    id: "attractions",
    label: "Attractions",
    accent: "attractions",
    section: "explore",
    comingSoon: true,
    description: "Shows, landmarks, tours, and experiences worth planning around.",
    icon: `<svg ${categoryIconAttrs}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  },
  {
    id: "outdoors",
    label: "Outdoors",
    accent: "outdoors",
    section: "explore",
    comingSoon: true,
    description: "Beaches, trails, parks, and scenic outdoor spots.",
    icon: `<svg ${categoryIconAttrs}><path d="M2 20h20"/><path d="m12 5 8 15H4l8-10Z"/><circle cx="17.5" cy="6.5" r="2.5"/></svg>`,
  },
];

const locations = [
  {
    name: "Atlantic City, NJ",
    lat: 39.3643,
    lng: -74.4229,
    campaign: "NE",
    banner: "atlantic city nJ banner.jpg",
  },
  {
    name: "Massanutten, VA",
    lat: 38.4287,
    lng: -78.7086,
    campaign: "NE",
    banner: "massanutten virginia banner.png",
  },
  {
    name: "Orlando, FL",
    lat: 28.5383,
    lng: -81.3792,
    campaign: "SE",
    banner: "Orlando Flordia Banner.jpg",
  },
  {
    name: "Myrtle Beach, SC",
    lat: 33.6891,
    lng: -78.8867,
    campaign: "SE",
    banner: "myrtle beach banner.png",
  },
  {
    name: "Branson, MO",
    lat: 36.6437,
    lng: -93.2185,
    campaign: "MW",
    banner: "branson MO banner.avif",
  },
  {
    name: "Gatlinburg, TN",
    lat: 35.7143,
    lng: -83.5102,
    campaign: "SE",
    banner: "gatlinburg tn banner.png",
  },
  {
    name: "Las Vegas, NV",
    lat: 36.1699,
    lng: -115.1398,
    campaign: "West",
    banner: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Las_Vegas_Strip_panorama.jpg/1280px-Las_Vegas_Strip_panorama.jpg",
  },
  {
    name: "Anaheim, CA",
    lat: 33.8366,
    lng: -117.9143,
    campaign: "West",
    banner: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Disneyland_Castle_Sleeping_Beauty_at_night.jpg/1280px-Disneyland_Castle_Sleeping_Beauty_at_night.jpg",
  },
  {
    name: "Napa Valley, CA",
    lat: 38.5025,
    lng: -122.2654,
    campaign: "West",
    banner: "napa valley banner.jpg",
  },
  {
    name: "Oceanside, CA",
    lat: 33.1959,
    lng: -117.3795,
    campaign: "West",
    banner: "oceanside ca banner.jpg",
  },
];

let selectedLocation = null;
let activeCategory = null;
let activeMarker = null;
let guestMarker = null;
let guestLocationData = null;
let guestOriginAirport = null;
let guestSuggestions = [];
let guestSearchTimer = null;
let travelTimesLoading = false;
let notesSaveTimer = null;
let guestNotesSavedTimer = null;
let searchIndex = [];
const GUEST_NOTES_KEY = "mrg_guest_notes";
const locationDistances = {};
const locationRoutes = {};
const markerByLocation = {};
let selectedGroupId = null;
let activeRebuttalIndex = 0;
let objectionsTouchStartX = 0;
let guestRouteLayer = null;
let activeRouteLine = null;

function formatDistanceTooltip(distances) {
  if (!distances) {
    return "";
  }

  const flyValue = formatTravelTime(distances.fly);
  const driveValue =
    distances.drive == null ? "Unavailable" : formatTravelTime(distances.drive);

  const originAirport = distances.originAirport;
  const destinationAirport = distances.airport;
  const flyRouteNote =
    originAirport && destinationAirport
      ? `${originAirport.code} → ${destinationAirport.code}`
      : "";
  const flyAirportNote = destinationAirport ? destinationAirport.name : "";

  return `
    <div class="location-distance-tooltip" role="tooltip">
      <div class="location-distances">
        <div class="location-distance-row location-distance-row--fly">
          <span class="location-distance-label">Fly${
            flyRouteNote
              ? `<span class="location-distance-note">${flyRouteNote}</span>`
              : ""
          }${
            flyAirportNote
              ? `<span class="location-distance-note location-distance-note--airport">${flyAirportNote}</span>`
              : ""
          }</span>
          <span class="location-distance-value">${flyValue}</span>
        </div>
        <div class="location-distance-row location-distance-row--drive">
          <span class="location-distance-label">Drive<span class="location-distance-note">fastest route</span></span>
          <span class="location-distance-value">${driveValue}</span>
        </div>
      </div>
    </div>
  `;
}

function formatDistanceTrigger(locationName, distances) {
  if (travelTimesLoading) {
    return `
      <span class="location-distance-trigger location-distance-trigger--loading" aria-label="Calculating travel times">
        <span class="loading-spinner loading-spinner--sm" aria-hidden="true"></span>
      </span>
    `;
  }

  if (!distances) {
    return "";
  }

  return `
    <span class="location-distance-trigger" data-location-name="${locationName}" tabindex="0" aria-label="View travel times">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="6" cy="19" r="2.5"/>
        <circle cx="18" cy="5" r="2.5"/>
        <path d="M8.5 17.5V10a4 4 0 0 1 4-4h3"/>
      </svg>
      ${formatDistanceTooltip(distances)}
    </span>
  `;
}

function getFirstPivotLocationName() {
  for (const campaign of PIVOT_CAMPAIGN_ORDER) {
    const match = locations.find((location) => location.campaign === campaign);
    if (match) {
      return match.name;
    }
  }

  return locations[0]?.name ?? null;
}

function createLocationIcon(name, isActive = false) {
  const activeClass = isActive ? " location-marker-pin--active" : "";
  const distances = locationDistances[name];
  const travelClass = distances ? " location-label--has-travel" : "";

  return L.divIcon({
    className: "location-marker",
    html: `
      <div class="location-marker-pin${activeClass}">
        <div class="location-label${travelClass}">
          <span class="location-label-name">${name}</span>
          ${formatDistanceTrigger(name, distances)}
        </div>
        <div class="location-dot"></div>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

function formatGuestAirportTrigger(airport) {
  if (!airport) {
    return "";
  }

  return `
    <span class="guest-airport-trigger" tabindex="0" aria-label="View nearest departure airport">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>
      </svg>
      <div class="location-distance-tooltip guest-airport-tooltip" role="tooltip">
        <div class="location-distances">
          <div class="location-distance-row location-distance-row--fly">
            <span class="location-distance-label">Fly from<span class="location-distance-note">${airport.code}</span><span class="location-distance-note location-distance-note--airport">${airport.name}</span></span>
          </div>
        </div>
      </div>
    </span>
  `;
}

function createGuestMarkerIcon(label, airport) {
  return L.divIcon({
    className: "guest-marker",
    html: `
      <div class="guest-marker-pin">
        <div class="guest-marker-label${airport ? " guest-marker-label--has-airport" : ""}">
          <span class="guest-marker-label-text">Guest · ${label}</span>
          ${formatGuestAirportTrigger(airport)}
        </div>
        <div class="guest-marker-dot"></div>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

function refreshLocationMarker(locationName) {
  const marker = markerByLocation[locationName];
  if (!marker) {
    return;
  }

  marker.setIcon(createLocationIcon(locationName, activeMarker === marker));
}

function refreshAllLocationMarkers() {
  locations.forEach((location) => {
    refreshLocationMarker(location.name);
  });
}

function clearActiveRoute() {
  if (activeRouteLine && guestRouteLayer) {
    guestRouteLayer.removeLayer(activeRouteLine);
    activeRouteLine = null;
  }
}

function showFastestRoute(locationName) {
  const geometry = locationRoutes[locationName];
  if (!geometry?.coordinates?.length || !guestRouteLayer) {
    return;
  }

  clearActiveRoute();
  activeRouteLine = L.polyline(
    geometry.coordinates.map(([lng, lat]) => [lat, lng]),
    { color: "#1e6fd9", weight: 4, opacity: 0.85 }
  ).addTo(guestRouteLayer);
}

function bindTravelRouteHovers() {
  const mapContainer = map.getContainer();
  if (mapContainer.dataset.travelRouteBound === "true") {
    return;
  }

  mapContainer.dataset.travelRouteBound = "true";

  mapContainer.addEventListener("mouseover", (event) => {
    const trigger = event.target.closest(".location-distance-trigger[data-location-name]");
    if (trigger) {
      showFastestRoute(trigger.dataset.locationName);
    }
  });

  mapContainer.addEventListener("mouseout", (event) => {
    const trigger = event.target.closest(".location-distance-trigger[data-location-name]");
    if (!trigger) {
      return;
    }

    const related = event.relatedTarget;
    if (related && trigger.contains(related)) {
      return;
    }

    clearActiveRoute();
  });

  mapContainer.addEventListener("focusin", (event) => {
    const trigger = event.target.closest(".location-distance-trigger[data-location-name]");
    if (trigger) {
      showFastestRoute(trigger.dataset.locationName);
    }
  });

  mapContainer.addEventListener("focusout", (event) => {
    const trigger = event.target.closest(".location-distance-trigger[data-location-name]");
    if (!trigger) {
      return;
    }

    const related = event.relatedTarget;
    if (related && trigger.contains(related)) {
      return;
    }

    clearActiveRoute();
  });
}

function setActiveMarker(marker, locationName) {
  if (activeMarker && activeMarker !== marker) {
    const prevName = activeMarker.options.locationName;
    activeMarker.setIcon(createLocationIcon(prevName, false));
  }

  activeMarker = marker;
  marker.setIcon(createLocationIcon(locationName, true));
}

function getLocationIndex(locationName) {
  return locations.findIndex((location) => location.name === locationName);
}

function getCategoryCoverDescription(locationName, category) {
  return category.description || "";
}

function renderCategoryCover(locationName, category, coverImage) {
  if (!categoryCover) {
    return;
  }

  const description = getCategoryCoverDescription(locationName, category);
  const coverClass = coverImage ? "" : " category-cover--fallback";
  const coverStyle = coverImage ? ` style="background-image: url('${coverImage}')"` : "";

  categoryCover.innerHTML = `
    <header class="category-cover-banner${coverClass}"${coverStyle}>
      <div class="category-cover-toolbar">
        <button type="button" class="category-back category-cover-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
          Categories
        </button>
      </div>
      <div class="category-cover-overlay">
        <div class="category-cover-copy">
          <p class="category-cover-location">${locationName}</p>
          <h2 class="category-cover-title">${category.label}</h2>
          ${description ? `<p class="category-cover-description">${description}</p>` : ""}
        </div>
      </div>
    </header>
  `;

  categoryCover.classList.remove("hidden");
  categoryCover.setAttribute("aria-hidden", "false");

  categoryCover.querySelector(".category-cover-back")?.addEventListener("click", () => {
    categoryBackBtn?.click();
  });
}

function clearCategoryCover() {
  if (!categoryCover) {
    return;
  }

  categoryCover.innerHTML = "";
  categoryCover.classList.add("hidden");
  categoryCover.setAttribute("aria-hidden", "true");
}

function getBannerUrl(bannerPath) {
  if (!bannerPath) {
    return "";
  }

  if (/^https?:\/\//i.test(bannerPath)) {
    return bannerPath;
  }

  return encodeURI(bannerPath);
}

function updateLocationBanner(location) {
  if (!location?.banner) {
    return;
  }

  const bannerUrl = getBannerUrl(location.banner);

  menuLocationBanner.classList.remove("menu-location-banner--loaded");

  const image = new Image();
  image.onload = () => {
    menuLocationBanner.style.backgroundImage = `url("${bannerUrl}")`;
    requestAnimationFrame(() => {
      menuLocationBanner.classList.add("menu-location-banner--loaded");
    });
  };
  image.onerror = () => {
    menuLocationBanner.style.backgroundImage = "";
    menuLocationBanner.classList.remove("menu-location-banner--loaded");
  };
  image.src = bannerUrl;
}

function renderLocationBriefs(locationName) {
  if (!menuValueBuildScript) {
    return;
  }

  menuValueBuildScript.textContent =
    locationBriefs[locationName]?.valueBuildScript || "Adding soon";
}

function loadGuestNotes() {
  if (!guestNotesInput) {
    return;
  }

  guestNotesInput.value = sessionStorage.getItem(GUEST_NOTES_KEY) || "";
  updateGuestNotesIndicator();
}

function saveGuestNotes(value) {
  const trimmed = value.trim();

  if (trimmed) {
    sessionStorage.setItem(GUEST_NOTES_KEY, trimmed);
  } else {
    sessionStorage.removeItem(GUEST_NOTES_KEY);
  }

  updateGuestNotesIndicator();
  showGuestNotesSaved();
}

function clearGuestNotes() {
  if (!guestNotesInput) {
    return;
  }

  guestNotesInput.value = "";
  sessionStorage.removeItem(GUEST_NOTES_KEY);
  updateGuestNotesIndicator();
  guestNotesSaved?.classList.add("hidden");
}

function updateGuestNotesIndicator() {
  if (!guestNotesIndicator || !guestNotesInput) {
    return;
  }

  const hasNotes = guestNotesInput.value.trim().length > 0;
  guestNotesIndicator.classList.toggle("hidden", !hasNotes);
}

function showGuestNotesSaved() {
  if (!guestNotesSaved) {
    return;
  }

  guestNotesSaved.classList.remove("hidden");
  clearTimeout(guestNotesSavedTimer);
  guestNotesSavedTimer = setTimeout(() => {
    guestNotesSaved.classList.add("hidden");
  }, 1600);
}

function getActiveObjectionGroup() {
  return OBJECTION_GROUPS.find((item) => item.id === selectedGroupId) || null;
}

function renderObjectionsViewer() {
  const group = getActiveObjectionGroup();
  if (!group || !objectionsViewerText) {
    return;
  }

  const rebuttals = group.rebuttals;
  const safeIndex = Math.max(0, Math.min(activeRebuttalIndex, rebuttals.length - 1));
  activeRebuttalIndex = safeIndex;

  const rebuttal = rebuttals[safeIndex];
  objectionsViewerCategory.textContent = "Objections";
  objectionsViewerTitle.textContent = group.label;
  objectionsViewerCounter.textContent = `Rebuttal ${rebuttal.number} of ${rebuttals.length}`;
  objectionsViewerText.textContent = rebuttal.text;

  if (objectionsPrevBtn) {
    objectionsPrevBtn.disabled = safeIndex === 0;
  }

  if (objectionsNextBtn) {
    objectionsNextBtn.disabled = safeIndex === rebuttals.length - 1;
  }
}

function showObjectionsGrid() {
  objectionsGridScreen?.classList.remove("hidden");
  objectionsRebuttalScreen?.classList.add("hidden");
  selectedGroupId = null;
  activeRebuttalIndex = 0;
}

function showObjectionsRebuttal() {
  objectionsGridScreen?.classList.add("hidden");
  objectionsRebuttalScreen?.classList.remove("hidden");
}

function openObjectionsHub() {
  closeGuestLocationPanel();
  closeGuestNotesPanel();
  closeMapToolsMenu();
  renderObjectionsGrid();
  showObjectionsGrid();
  objectionsOverlay?.classList.remove("hidden");
  objectionsOverlay?.setAttribute("aria-hidden", "false");
  document.body.classList.add("objections-open");
}

function closeObjectionsHub() {
  objectionsOverlay?.classList.add("hidden");
  objectionsOverlay?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("objections-open");
  showObjectionsGrid();
}

function isObjectionsHubOpen() {
  return objectionsOverlay && !objectionsOverlay.classList.contains("hidden");
}

function isObjectionsRebuttalOpen() {
  return isObjectionsHubOpen() && objectionsRebuttalScreen && !objectionsRebuttalScreen.classList.contains("hidden");
}

function openObjectionsViewer(groupId, rebuttalIndex = 0) {
  const group = OBJECTION_GROUPS.find((item) => item.id === groupId);
  if (!group || !objectionsOverlay) {
    return;
  }

  selectedGroupId = groupId;
  activeRebuttalIndex = rebuttalIndex;
  showObjectionsRebuttal();
  renderObjectionsViewer();
}

function backToObjectionsGrid() {
  showObjectionsGrid();
}

function stepRebuttal(direction) {
  const group = getActiveObjectionGroup();
  if (!group) {
    return;
  }

  const nextIndex = activeRebuttalIndex + direction;
  if (nextIndex < 0 || nextIndex >= group.rebuttals.length) {
    return;
  }

  activeRebuttalIndex = nextIndex;
  renderObjectionsViewer();
}

function renderObjectionsGrid() {
  if (!objectionsGrid || !Array.isArray(OBJECTION_GROUPS)) {
    return;
  }

  objectionsGrid.innerHTML = OBJECTION_GROUPS.map(
    (group) => `
      <button
        type="button"
        class="objections-grid-card"
        data-group-id="${group.id}"
        role="option"
        aria-label="Open ${group.label}"
      >
        <span class="objections-grid-card-top">
          <span class="objections-grid-card-title">${group.label}</span>
          <span class="objections-grid-card-count">${group.rebuttals.length}</span>
        </span>
        <span class="objections-grid-card-scenarios">${group.scenarios.map((scenario) => scenario.label).join(" · ")}</span>
      </button>
    `
  ).join("");

  objectionsGrid.querySelectorAll(".objections-grid-card").forEach((button) => {
    button.addEventListener("click", () => {
      openObjectionsViewer(button.dataset.groupId, 0);
    });
  });
}

function bindObjectionsViewerGestures() {
  if (!objectionsViewerCard || objectionsViewerCard.dataset.bound === "true") {
    return;
  }

  objectionsViewerCard.dataset.bound = "true";

  objectionsViewerCard.addEventListener(
    "touchstart",
    (event) => {
      objectionsTouchStartX = event.changedTouches[0]?.clientX || 0;
    },
    { passive: true }
  );

  objectionsViewerCard.addEventListener(
    "touchend",
    (event) => {
      const touchEndX = event.changedTouches[0]?.clientX || 0;
      const deltaX = touchEndX - objectionsTouchStartX;

      if (Math.abs(deltaX) < 48) {
        return;
      }

      if (deltaX < 0) {
        stepRebuttal(1);
      } else {
        stepRebuttal(-1);
      }
    },
    { passive: true }
  );
}

function closeMapToolsMenu() {
  if (!mapToolsMenu) {
    return;
  }

  mapToolsMenu.classList.add("hidden");
  mapToolsBtn?.setAttribute("aria-expanded", "false");
  mapTools?.classList.remove("map-tools--open");
}

function openMapToolsMenu() {
  closePivotOrderMenu();
  mapToolsMenu?.classList.remove("hidden");
  mapToolsBtn?.setAttribute("aria-expanded", "true");
  mapTools?.classList.add("map-tools--open");
}

function toggleMapToolsMenu() {
  if (mapToolsMenu?.classList.contains("hidden")) {
    openMapToolsMenu();
  } else {
    closeMapToolsMenu();
  }
}

function openGuestNotesPanel() {
  closeGuestLocationPanel();
  closeObjectionsHub();
  closeMapToolsMenu();
  guestNotesPanel.classList.remove("hidden");
  mapGuestNotes.classList.add("map-guest-notes--open");
  guestNotesInput?.focus();
}

function closeGuestNotesPanel() {
  guestNotesPanel.classList.add("hidden");
  mapGuestNotes.classList.remove("map-guest-notes--open");
}

function toggleGuestNotesPanel() {
  if (guestNotesPanel.classList.contains("hidden")) {
    openGuestNotesPanel();
  } else {
    closeGuestNotesPanel();
  }
}

function initBriefCards() {
  document.querySelectorAll(".menu-brief-card").forEach((card) => {
    const header = card.querySelector(".menu-brief-header");
    if (!header || header.dataset.bound === "true") {
      return;
    }

    header.dataset.bound = "true";
    header.addEventListener("click", () => {
      const isCollapsed = card.classList.toggle("menu-brief-card--collapsed");
      header.setAttribute("aria-expanded", isCollapsed ? "false" : "true");
    });
  });
}

function initHeaderUser() {
  if (!headerUser) {
    return;
  }

  const displayName = typeof getUserDisplayName === "function" ? getUserDisplayName() : "Agent";
  const email = typeof getUserEmail === "function" ? getUserEmail() : "";

  headerUser.textContent = displayName;
  headerUser.title = email || displayName;
}

function buildSearchIndex() {
  const index = [];

  locations.forEach((location) => {
    index.push({
      type: "destination",
      title: location.name,
      meta: `${location.campaign} campaign`,
      locationName: location.name,
      categoryId: null,
      itemName: null,
    });
  });

  Object.entries(locationOptions).forEach(([locationName, categoryMap]) => {
    Object.entries(categoryMap).forEach(([categoryKey, items]) => {
      const categoryLabel = categoryKey.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

      items.forEach((item) => {
        index.push({
          type: "place",
          title: item.name,
          meta: `${locationName} · ${categoryLabel}`,
          locationName,
          categoryId: mapLegacyCategoryId(categoryKey),
          itemName: item.name,
        });
      });
    });
  });

  locations.forEach((location) => {
    getYearEvents(location.name).forEach((event) => {
      index.push({
        type: "event",
        title: event.title,
        meta: `${location.name} · ${event.date}`,
        locationName: location.name,
        categoryId: "upcoming-events",
        itemName: event.title,
      });
    });
  });

  return index;
}

function mapLegacyCategoryId(categoryKey) {
  if (categoryKey === "food-drink") {
    return "food-drink";
  }

  if (["attractions", "entertainment", "activities"].includes(categoryKey)) {
    return "attractions";
  }

  if (categoryKey === "nature-outdoors") {
    return "outdoors";
  }

  return categoryKey;
}

function hideSearchResults() {
  searchResults.classList.add("hidden");
  searchResults.innerHTML = "";
  globalSearchInput?.setAttribute("aria-expanded", "false");
}

function renderSearchResults(matches) {
  if (!matches.length) {
    searchResults.innerHTML = '<p class="header-search-empty">No results found</p>';
    searchResults.classList.remove("hidden");
    globalSearchInput.setAttribute("aria-expanded", "true");
    return;
  }

  const grouped = {
    destination: [],
    place: [],
    event: [],
  };

  matches.forEach((item) => {
    grouped[item.type].push(item);
  });

  const groupLabels = {
    destination: "Destinations",
    place: "Places",
    event: "Events",
  };

  searchResults.innerHTML = Object.entries(grouped)
    .filter(([, items]) => items.length > 0)
    .map(
      ([type, items]) => `
        <p class="header-search-group-label">${groupLabels[type]}</p>
        ${items
          .map(
            (item, index) => `
              <button
                type="button"
                class="header-search-item"
                data-result-type="${item.type}"
                data-location="${item.locationName}"
                data-category="${item.categoryId || ""}"
                data-item-name="${item.itemName || ""}"
                role="option"
                data-index="${index}"
              >
                <span class="header-search-item-title">${item.title}</span>
                <span class="header-search-item-meta">${item.meta}</span>
              </button>
            `
          )
          .join("")}
      `
    )
    .join("");

  searchResults.querySelectorAll(".header-search-item").forEach((button) => {
    button.addEventListener("click", () => {
      handleSearchSelection(button);
    });
  });

  searchResults.classList.remove("hidden");
  globalSearchInput.setAttribute("aria-expanded", "true");
}

function handleSearchSelection(button) {
  const locationName = button.dataset.location;
  const categoryId = button.dataset.category;
  const resultType = button.dataset.resultType;

  hideSearchResults();
  globalSearchInput.value = "";

  selectLocation(locationName);

  if (resultType === "destination" || !categoryId) {
    return;
  }

  const category = categories.find((item) => item.id === categoryId);
  if (category) {
    openCategoryFullscreen(locationName, category);
  }
}

function handleGlobalSearch() {
  const query = globalSearchInput.value.trim().toLowerCase();

  if (query.length < 2) {
    hideSearchResults();
    return;
  }

  const matches = searchIndex
    .filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.meta.toLowerCase().includes(query) ||
        item.locationName.toLowerCase().includes(query)
    )
    .slice(0, 12);

  renderSearchResults(matches);
}

function scrollMenuIntoViewOnMobile() {
  if (!menuPanel || !window.matchMedia("(max-width: 960px)").matches) {
    return;
  }

  menuPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function selectLocation(locationName) {
  const location = locations.find((item) => item.name === locationName);
  if (!location) {
    return;
  }

  const marker = markerByLocation[locationName];
  if (marker) {
    setActiveMarker(marker, locationName);
  }

  closeCategoryFullscreen();
  menuContent.classList.add("menu-content--fading");

  requestAnimationFrame(() => {
    selectedLocation = locationName;
    menuEmpty.classList.add("hidden");
    menuContent.classList.remove("hidden");
    menuCategoriesView.classList.remove("hidden");
    menuLocationName.textContent = locationName;
    menuLocationCampaign.textContent = location.campaign;
    menuLocationCampaign.className = `menu-campaign-badge menu-campaign-badge--${location.campaign.toLowerCase()}`;
    updateLocationBanner(location);
    renderLocationBriefs(locationName);
    renderCategories(locationName);
    updatePivotOrderSelection(locationName);
    updateCheapFlightsLink();
    map.panTo([location.lat, location.lng], { animate: true });
    scrollMenuIntoViewOnMobile();

    requestAnimationFrame(() => {
      menuContent.classList.remove("menu-content--fading");
    });
  });
}

function renderPivotOrderMenu() {
  pivotOrderMenu.innerHTML = `<p class="map-pivot-order-placeholder">Adding soon</p>`;
}

function updatePivotOrderSelection() {}

function openPivotOrderMenu() {
  pivotOrderMenu.classList.remove("hidden");
  pivotOrderBtn.setAttribute("aria-expanded", "true");
  mapPivotOrder.classList.add("map-pivot-order--open");
}

function closePivotOrderMenu() {
  pivotOrderMenu.classList.add("hidden");
  pivotOrderBtn.setAttribute("aria-expanded", "false");
  mapPivotOrder.classList.remove("map-pivot-order--open");
}

function toggleGuestLocationPanel() {
  if (guestLocationPanel.classList.contains("hidden")) {
    openGuestLocationPanel();
  } else {
    closeGuestLocationPanel();
  }
}

function getSkiplaggedUrl() {
  const origin = guestOriginAirport?.code;
  const destination = selectedLocation ? getDestinationAirport(selectedLocation)?.code : null;
  const params = "utm_source=mrg-dashboard&utm_medium=web";

  if (origin && destination) {
    return `https://skiplagged.com/flights/${origin}/${destination}?${params}`;
  }

  if (origin) {
    return `https://skiplagged.com/flights/${origin}?${params}`;
  }

  return `https://skiplagged.com/?${params}`;
}

function updateCheapFlightsLink() {
  cheapFlightsBtn.href = getSkiplaggedUrl();
}

function openGuestLocationPanel() {
  closeGuestNotesPanel();
  closeObjectionsHub();
  closeMapToolsMenu();
  guestLocationPanel.classList.remove("hidden");
  mapGuestLocation.classList.add("map-guest-location--open");
}

function closeGuestLocationPanel() {
  guestLocationPanel.classList.add("hidden");
  mapGuestLocation.classList.remove("map-guest-location--open");
  hideGuestSuggestions();
  setGuestLocationError("");
}

function hideGuestSuggestions() {
  guestAutocompleteResults.classList.add("hidden");
  guestAutocompleteResults.innerHTML = "";
  guestLocationSearch.setAttribute("aria-expanded", "false");
}

function showGuestSuggestions() {
  guestAutocompleteResults.classList.remove("hidden");
  guestLocationSearch.setAttribute("aria-expanded", "true");
}

function setGuestLocationError(message) {
  if (!message) {
    guestLocationError.classList.add("hidden");
    guestLocationError.textContent = "";
    return;
  }

  guestLocationError.textContent = message;
  guestLocationError.classList.remove("hidden");
}

function setGuestLocationStatus(message) {
  if (!guestLocationStatus) {
    return;
  }

  if (!message) {
    guestLocationStatus.classList.add("hidden");
    guestLocationStatus.innerHTML = "";
    return;
  }

  guestLocationStatus.innerHTML = `
    <span class="loading-spinner loading-spinner--sm" aria-hidden="true"></span>
    <span>${message}</span>
  `;
  guestLocationStatus.classList.remove("hidden");
}

function renderGuestSuggestions(suggestions) {
  guestSuggestions = suggestions;

  if (!suggestions.length) {
    guestAutocompleteResults.innerHTML =
      '<div class="guest-autocomplete-status">ZIP code not found</div>';
    showGuestSuggestions();
    return;
  }

  guestAutocompleteResults.innerHTML = suggestions
    .map(
      (place, index) => `
        <button
          type="button"
          class="guest-autocomplete-item"
          data-index="${index}"
          role="option"
        >
          <span class="guest-autocomplete-item-primary">${place.zip}</span>
          <span class="guest-autocomplete-item-secondary">${place.city}, ${place.stateAbbr}</span>
        </button>
      `
    )
    .join("");

  guestAutocompleteResults.querySelectorAll(".guest-autocomplete-item").forEach((button) => {
    button.addEventListener("click", () => {
      const place = guestSuggestions[Number(button.dataset.index)];
      if (place) {
        applyGuestFromSelection(place);
      }
    });
  });

  showGuestSuggestions();
}

async function handleGuestZipInput() {
  const zip = normalizeZipCode(guestLocationSearch.value);

  if (guestLocationSearch.value !== zip) {
    guestLocationSearch.value = zip;
  }

  clearTimeout(guestSearchTimer);
  setGuestLocationError("");
  setGuestLocationStatus("");

  if (zip.length < 5) {
    hideGuestSuggestions();
    guestSuggestions = [];
    return;
  }

  guestAutocompleteResults.innerHTML =
    '<div class="guest-autocomplete-status"><span class="loading-spinner loading-spinner--sm" aria-hidden="true"></span> Looking up location…</div>';
  showGuestSuggestions();

  guestSearchTimer = setTimeout(async () => {
    const suggestions = await lookupGuestZip(zip);
    renderGuestSuggestions(suggestions);
  }, 250);
}

async function applyGuestFromSelection(guest) {
  setGuestLocationError("");
  setGuestLocationStatus("Calculating travel times…");
  guestLocationSearch.disabled = true;
  travelTimesLoading = true;
  refreshAllLocationMarkers();

  try {
    const { distances, routes } = await buildGuestDistanceMap(guest, locations);

    guestLocationData = guest;
    guestOriginAirport = findNearestAirport(guest.lat, guest.lng);
    Object.keys(locationDistances).forEach((key) => delete locationDistances[key]);
    Object.keys(locationRoutes).forEach((key) => delete locationRoutes[key]);
    Object.assign(locationDistances, distances);
    Object.assign(locationRoutes, routes);
    clearActiveRoute();

    guestLocationSearch.value = guest.zip;
    placeGuestMarker(guest);
    refreshAllLocationMarkers();
    fitMapToGuestAndResorts();
    hideGuestSuggestions();
    closeGuestLocationPanel();
    updateCheapFlightsLink();
  } catch (error) {
    setGuestLocationError(error.message || "Could not calculate distances.");
  } finally {
    travelTimesLoading = false;
    refreshAllLocationMarkers();
    setGuestLocationStatus("");
    guestLocationSearch.disabled = false;
  }
}

function placeGuestMarker(guest) {
  if (guestMarker) {
    map.removeLayer(guestMarker);
  }

  guestMarker = L.marker([guest.lat, guest.lng], {
    icon: createGuestMarkerIcon(guest.label, guestOriginAirport),
    zIndexOffset: 1000,
  }).addTo(map);
}

function fitMapToGuestAndResorts() {
  const points = locations.map((location) => [location.lat, location.lng]);

  if (guestLocationData) {
    points.push([guestLocationData.lat, guestLocationData.lng]);
  }

  map.fitBounds(points, { padding: [70, 70] });
}

function clearGuestLocation() {
  guestLocationData = null;
  guestOriginAirport = null;
  Object.keys(locationDistances).forEach((key) => delete locationDistances[key]);
  Object.keys(locationRoutes).forEach((key) => delete locationRoutes[key]);
  clearActiveRoute();
  guestLocationSearch.value = "";
  guestSuggestions = [];
  clearTimeout(guestSearchTimer);
  hideGuestSuggestions();
  setGuestLocationError("");

  if (guestMarker) {
    map.removeLayer(guestMarker);
    guestMarker = null;
  }

  refreshAllLocationMarkers();
  updateCheapFlightsLink();
  map.fitBounds(
    locations.map((location) => [location.lat, location.lng]),
    { padding: [60, 60] }
  );
  closeGuestLocationPanel();
}

function togglePivotOrderMenu() {
  if (pivotOrderMenu.classList.contains("hidden")) {
    openPivotOrderMenu();
  } else {
    closePivotOrderMenu();
  }
}

function switchLocation(direction) {
  if (!selectedLocation) {
    return;
  }

  const currentIndex = getLocationIndex(selectedLocation);
  const nextIndex = (currentIndex + direction + locations.length) % locations.length;
  selectLocation(locations[nextIndex].name);
}

const menuSections = [
  { id: "property", label: "Property" },
  { id: "explore", label: "Explore" },
];

const LEGACY_EXPLORE_GROUPS = {
  attractions: ["attractions", "entertainment", "activities"],
  outdoors: ["nature-outdoors"],
};

function getCategoryItems(locationName, categoryId) {
  const locationData = locationOptions[locationName];
  if (!locationData) {
    return [];
  }

  const legacyKeys = LEGACY_EXPLORE_GROUPS[categoryId];
  if (legacyKeys) {
    return legacyKeys.flatMap((key) => locationData[key] || []);
  }

  return locationData[categoryId] || [];
}

function renderCategoryCard(category, locationName) {
  const count = getCategoryItems(locationName, category.id).length;
  const meta = category.comingSoon
    ? "Adding soon"
    : `${count} listing${count === 1 ? "" : "s"}`;

  return `
    <button
      type="button"
      class="category-card"
      data-category-id="${category.id}"
      aria-label="${category.label}"
    >
      <span class="category-card-icon category-card-icon--${category.accent}">${category.icon}</span>
      <span class="category-card-content">
        <span class="category-card-label">${category.label}</span>
        <span class="category-card-meta">${meta}</span>
      </span>
      <span class="category-card-arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </span>
    </button>
  `;
}

function renderCategories(locationName) {
  menuCategoriesEl.innerHTML = menuSections
    .map((section) => {
      const sectionCategories = categories.filter((category) => category.section === section.id);
      if (sectionCategories.length === 0) {
        return "";
      }

      return `
        <div class="menu-section">
          <p class="menu-section-label">${section.label}</p>
          <div class="menu-section-items">
            ${sectionCategories.map((category) => renderCategoryCard(category, locationName)).join("")}
          </div>
        </div>
      `;
    })
    .join("");

  menuCategoriesEl.querySelectorAll(".category-card").forEach((button) => {
    button.addEventListener("click", () => {
      const categoryId = button.dataset.categoryId;
      const category = categories.find((item) => item.id === categoryId);
      openCategoryFullscreen(locationName, category);
    });
  });
}

function renderItemCard(item, index) {
  const imageContent = item.image
    ? `<img class="item-card-image" src="${item.image}" alt="${item.name}" loading="lazy" />`
    : `<div class="item-card-image-skeleton" aria-hidden="true"></div>`;

  return `
    <article class="item-card" data-item-index="${index}">
      <div class="item-card-image-wrap">
        ${imageContent}
        <span class="item-card-tag">${item.tag}</span>
      </div>
      <div class="item-card-body">
        <div class="item-card-top">
          <h3>${item.name}</h3>
        </div>
        <p class="item-card-description">${item.description}</p>
      </div>
    </article>
  `;
}

function renderItemGrid(items, category) {
  if (items.length === 0) {
    categoryCount.textContent = "";
    itemGridEmpty.textContent = category?.comingSoon
      ? "Adding soon"
      : "No listings available yet.";
    itemGrid.innerHTML = "";
    itemGridEmpty.classList.remove("hidden");
    return;
  }

  categoryCount.textContent = `${items.length} listing${items.length === 1 ? "" : "s"}`;

  itemGridEmpty.classList.add("hidden");
  itemGrid.innerHTML = items.map((item, index) => renderItemCard(item, index)).join("");
}

function updateItemImage(index, imageUrl) {
  const card = itemGrid.querySelector(`[data-item-index="${index}"]`);
  if (!card || !imageUrl) {
    return;
  }

  const wrap = card.querySelector(".item-card-image-wrap");
  const skeleton = wrap?.querySelector(".item-card-image-skeleton");
  if (skeleton) {
    skeleton.remove();
  }

  if (!wrap.querySelector(".item-card-image")) {
    const img = document.createElement("img");
    img.className = "item-card-image";
    img.src = imageUrl;
    img.alt = card.querySelector("h3")?.textContent || "";
    img.loading = "lazy";
    wrap.prepend(img);
  }
}

async function loadItemImages(items, locationName) {
  items.forEach((item, index) => {
    if (typeof VERIFIED_IMAGES !== "undefined" && VERIFIED_IMAGES[item.imageKey]) {
      item.image = VERIFIED_IMAGES[item.imageKey];
      updateItemImage(index, item.image);
    }
  });

  await Promise.all(
    items
      .filter((item) => !item.image)
      .map(async (item) => {
        const index = items.indexOf(item);
        const imageUrl = await resolvePlaceImage(item.imageKey, item.name, locationName);
        if (imageUrl) {
          item.image = imageUrl;
          updateItemImage(index, imageUrl);
        }
      })
  );
}

async function openCategoryFullscreen(locationName, category) {
  const items = getCategoryItems(locationName, category.id).map((item) => ({ ...item }));
  const location = locations.find((item) => item.name === locationName);

  selectedLocation = locationName;
  activeCategory = category;

  fullscreenLocation.textContent = locationName;
  fullscreenCategory.textContent = category.label;
  fullscreenCategoryIcon.innerHTML = category.icon;
  fullscreenCategoryIcon.className = `category-fullscreen-icon category-fullscreen-icon--${category.accent}`;

  document.body.classList.add("category-open");
  categoryFullscreen.classList.remove("hidden");
  categoryFullscreen.classList.add("category-fullscreen--banner");
  categoryFullscreen.setAttribute("aria-hidden", "false");

  renderCategoryCover(locationName, category, getBannerUrl(location?.banner));

  categoryFullscreen.classList.remove("category-fullscreen--events");
  categoryCount.classList.remove("hidden");
  eventsCalendar.classList.add("hidden");
  eventsCalendar.innerHTML = "";
  itemGrid.classList.remove("hidden");

  renderItemGrid(items, category);
  if (!category.comingSoon) {
    loadItemImages(items, locationName);
  }
}

function closeCategoryFullscreen() {
  document.body.classList.remove("category-open");
  categoryFullscreen.classList.add("hidden");
  categoryFullscreen.classList.remove("category-fullscreen--events", "category-fullscreen--banner");
  categoryCount.classList.remove("hidden");
  categoryFullscreen.setAttribute("aria-hidden", "true");
  clearCategoryCover();
  eventsCalendar.classList.add("hidden");
  eventsCalendar.innerHTML = "";
  itemGrid.classList.remove("hidden");
  activeCategory = null;

  requestAnimationFrame(() => {
    map.invalidateSize({ animate: false });
  });
}

categoryBackBtn.addEventListener("click", () => {
  closeCategoryFullscreen();
});

locationPrevBtn.addEventListener("click", () => {
  switchLocation(-1);
});

locationNextBtn.addEventListener("click", () => {
  switchLocation(1);
});

pivotOrderBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  togglePivotOrderMenu();
});

document.addEventListener("click", (event) => {
  if (!mapPivotOrder.contains(event.target)) {
    closePivotOrderMenu();
  }

  if (mapTools && !mapTools.contains(event.target)) {
    closeMapToolsMenu();
  }

  if (!mapGuestLocation.contains(event.target)) {
    closeGuestLocationPanel();
  }

  if (mapGuestNotes && !mapGuestNotes.contains(event.target)) {
    closeGuestNotesPanel();
  }

  if (headerSearch && !headerSearch.contains(event.target)) {
    hideSearchResults();
  }
});

mapToolsBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleMapToolsMenu();
});

guestLocationBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  closeMapToolsMenu();
  toggleGuestLocationPanel();
});

guestLocationForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (guestSuggestions.length > 0) {
    applyGuestFromSelection(guestSuggestions[0]);
    return;
  }

  const zip = normalizeZipCode(guestLocationSearch.value);
  if (zip.length !== 5) {
    setGuestLocationError("Enter a 5-digit ZIP code.");
    return;
  }

  setGuestLocationStatus("Looking up location…");
  const suggestions = await lookupGuestZip(zip);
  setGuestLocationStatus("");

  if (suggestions.length > 0) {
    applyGuestFromSelection(suggestions[0]);
  } else {
    setGuestLocationError("ZIP code not found.");
  }
});

guestLocationSearch.addEventListener("input", () => {
  handleGuestZipInput();
});

guestLocationSearch.addEventListener("focus", () => {
  if (guestSuggestions.length > 0) {
    showGuestSuggestions();
  }
});

guestLocationClearBtn.addEventListener("click", () => {
  clearGuestLocation();
});

guestNotesBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  closeMapToolsMenu();
  toggleGuestNotesPanel();
});

guestNotesInput?.addEventListener("input", () => {
  clearTimeout(notesSaveTimer);
  notesSaveTimer = setTimeout(() => {
    saveGuestNotes(guestNotesInput.value);
  }, 300);
});

guestNotesClearBtn?.addEventListener("click", () => {
  clearGuestNotes();
});

objectionsBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  closeMapToolsMenu();
  if (isObjectionsHubOpen()) {
    closeObjectionsHub();
  } else {
    openObjectionsHub();
  }
});

objectionsOverlayClose?.addEventListener("click", closeObjectionsHub);
objectionsRebuttalClose?.addEventListener("click", closeObjectionsHub);
objectionsBackBtn?.addEventListener("click", backToObjectionsGrid);
objectionsPrevBtn?.addEventListener("click", () => stepRebuttal(-1));
objectionsNextBtn?.addEventListener("click", () => stepRebuttal(1));

bindObjectionsViewerGestures();

updateCheapFlightsLink();

initHeaderUser();
initBriefCards();
loadGuestNotes();
searchIndex = buildSearchIndex();

if (globalSearchInput) {
  globalSearchInput.addEventListener("input", handleGlobalSearch);
  globalSearchInput.addEventListener("focus", () => {
    if (globalSearchInput.value.trim().length >= 2) {
      handleGlobalSearch();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (isObjectionsRebuttalOpen()) {
      backToObjectionsGrid();
      return;
    }

    if (isObjectionsHubOpen()) {
      closeObjectionsHub();
      return;
    }

    hideSearchResults();
    closeCategoryFullscreen();
    closePivotOrderMenu();
    closeGuestLocationPanel();
    closeGuestNotesPanel();
    closeMapToolsMenu();
    return;
  }

  if (!isObjectionsRebuttalOpen()) {
    return;
  }

  if (event.key === "ArrowLeft") {
    stepRebuttal(-1);
  }

  if (event.key === "ArrowRight") {
    stepRebuttal(1);
  }
});

renderPivotOrderMenu();

const map = L.map("map", {
  zoomControl: false,
}).setView([38.5, -95.0], 5);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

guestRouteLayer = L.layerGroup().addTo(map);
bindTravelRouteHovers();

const bounds = [];

locations.forEach((location) => {
  const latLng = [location.lat, location.lng];
  bounds.push(latLng);

  const marker = L.marker(latLng, {
    icon: createLocationIcon(location.name),
    locationName: location.name,
  });

  markerByLocation[location.name] = marker;

  marker.on("click", () => {
    selectLocation(location.name);
  });

  marker.addTo(map);
});

map.fitBounds(bounds, { padding: [60, 60] });

const firstPivotLocation = getFirstPivotLocationName();
if (firstPivotLocation) {
  selectLocation(firstPivotLocation);
}

setTimeout(() => {
  map.invalidateSize();
}, 100);
