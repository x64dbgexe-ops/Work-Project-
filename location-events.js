function eventEntry(date, title, time, venue, description) {
  return { date, title, time, venue, description };
}

function emptyLocationEvents() {
  return [];
}

const locationEvents = {
  "Atlantic City, NJ": emptyLocationEvents(),
  "Massanutten, VA": emptyLocationEvents(),
  "Orlando, FL": emptyLocationEvents(),
  "Myrtle Beach, SC": emptyLocationEvents(),
  "Branson, MO": emptyLocationEvents(),
  "Gatlinburg, TN": emptyLocationEvents(),
  "Las Vegas, NV": emptyLocationEvents(),
  "Anaheim, CA": emptyLocationEvents(),
  "Napa Valley, CA": emptyLocationEvents(),
  "Oceanside, CA": emptyLocationEvents(),
};

const locationEventCovers = {};

const EVENTS_CALENDAR_YEAR = 2026;

function getEventCoverDescription(locationName) {
  return (
    locationEventCovers[locationName] ||
    `Local events and seasonal happenings scheduled for ${EVENTS_CALENDAR_YEAR}.`
  );
}

function getLocationEvents(locationName) {
  return locationEvents[locationName] || [];
}

function getYearEvents(locationName, year = EVENTS_CALENDAR_YEAR) {
  return getLocationEvents(locationName)
    .filter((entry) => entry.date.startsWith(`${year}-`))
    .sort((left, right) => left.date.localeCompare(right.date));
}

function getUpcomingEvents(locationName, referenceDate = new Date()) {
  const today = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());

  return getYearEvents(locationName, EVENTS_CALENDAR_YEAR).filter((entry) => {
    const [year, month, day] = entry.date.split("-").map(Number);
    const eventDate = new Date(year, month - 1, day);
    return eventDate >= today;
  });
}
