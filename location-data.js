function place(name, description, imageKey, tag = "Local Favorite") {
  return {
    name,
    description,
    imageKey,
    image: null,
    tag,
  };
}

function emptyLocationCategories() {
  return {
    "food-drink": [],
    attractions: [],
    entertainment: [],
    "nature-outdoors": [],
    activities: [],
  };
}

const locationOptions = {
  "Atlantic City, NJ": emptyLocationCategories(),
  "Massanutten, VA": emptyLocationCategories(),
  "Orlando, FL": emptyLocationCategories(),
  "Myrtle Beach, SC": emptyLocationCategories(),
  "Branson, MO": emptyLocationCategories(),
  "Gatlinburg, TN": emptyLocationCategories(),
  "Las Vegas, NV": emptyLocationCategories(),
  "Anaheim, CA": emptyLocationCategories(),
  "Napa Valley, CA": emptyLocationCategories(),
  "Oceanside, CA": emptyLocationCategories(),
};
