var main = document.getElementById("main");
var toggelBtn = document.getElementById("sidebar-toggle");
var asideBar = document.getElementById("sidebar");
var currentsection = document.getElementById("today-in-space");
var currentancher = document.getElementById("today-in-space-ancher");
var dateSpan = document.getElementById("dateSpan");
var loadBtn = document.getElementById("load-date-btn");
var todayBtn = document.getElementById("today-apod-btn");
var viewFullResolution = document.getElementById("view-full-resolution");
var loadingSpinner = document.getElementById("apod-loading");
//today-in-space section elements
var apodDate = document.getElementById("apod-date");
var apodDateInput = document.getElementById("apod-date-input");
var apodImage = document.getElementById("apod-image");
var apodTitle = document.getElementById("apod-title");
var apodDateDetail = document.getElementById("apod-date-detail");
var apodExplanation = document.getElementById("apod-explanation");
var apodDataInfo = document.getElementById("apod-date-info");
var apodMediaType = document.getElementById("apod-media-type");

//launches section elements
var fl = document.getElementById("featured-launch");
var flStatus = document.getElementById("featured-launch-status");
var flTitle = document.getElementById("featured-launch-title");
var flserviceProvider = document.getElementById(
  "featured-launch-service-provider",
);
var flRocket = document.getElementById("featured-launch-rocket");
var flDayesRemaining = document.getElementById(
  "featured-launch-dayes-remaining",
);
var flDate = document.getElementById("featured-launch-date");
var flTime = document.getElementById("featured-launch-time");
var flLocation = document.getElementById("featured-launch-location");
var flCountry = document.getElementById("featured-launch-country");
var flDetails = document.getElementById("featured-launch-details");
var flImage = document.getElementById("featured-launch-image");
var launchesGrid = document.getElementById("launches-grid");
//planets section elements
var PlanetDetailImage = document.getElementById("planet-detail-image");
var PlanetDetailName = document.getElementById("planet-detail-name");
var PlanetDetailDescription = document.getElementById(
  "planet-detail-description",
);
var PlanetDistance = document.getElementById("planet-distance");
var PlanetRadius = document.getElementById("planet-radius");
var PlanetMass = document.getElementById("planet-mass");
var PlanetDensity = document.getElementById("planet-density");
var PlanetOrbitalPeriod = document.getElementById("planet-orbital-period");
var PlanetRotation = document.getElementById("planet-rotation");
var PlanetMoons = document.getElementById("planet-moons");
var PlanetGravity = document.getElementById("planet-gravity");
var PlanetDiscoverer = document.getElementById("planet-discoverer");
var PlanetDiscoveryDate = document.getElementById("planet-discovery-date");
var PlanetBodyType = document.getElementById("planet-body-type");
var PlanetVolume = document.getElementById("planet-volume");
var PlanetMassFact = document.getElementById("massFact");
var PlanetGravityFact = document.getElementById("gravityFact");
var PlanetDeinisityFact = document.getElementById("denisityFact");
var PlanetAxialTilitFact = document.getElementById("axialTilitFact");
var PlanetPerihelion = document.getElementById("planet-perihelion");
var PlanetAphelion = document.getElementById("planet-aphelion");
var PlanetEccentricity = document.getElementById("planet-eccentricity");
var PlanetInclination = document.getElementById("planet-inclination");
var PlanetAxialTilt = document.getElementById("planet-axial-tilt");
var PlanetTemp = document.getElementById("planet-temp");
var PlanetEscape = document.getElementById("planet-escape");

var planetsCards = document.querySelectorAll(".planet-card");
var navLinks = document.querySelectorAll(".nav-link");
var allLaunches = [];
var allPlanets = [];

function formatDate(dateString, format = "date-only") {
  var date = new Date(
    dateString + (dateString.includes("T") ? "" : "T00:00:00Z"),
  );

  if (format === "date-only") {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  } else if (format === "date-with-weekday") {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  }
}
function formatTime(isoDateString) {
  var date = new Date(isoDateString);
  var hours = date.getUTCHours();
  var minutes = date.getUTCMinutes();
  var ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12;
  return (
    (hours < 10 ? "0" : "") +
    hours +
    ":" +
    (minutes < 10 ? "0" : "") +
    minutes +
    " " +
    ampm +
    " UTC"
  );
}
function formatAPODDate(dateString) {
  return formatDate(dateString, "date-only");
}
function formatLaunchDateTime(isoDateString) {
  var launchDateTime = new Date(isoDateString);
  return {
    date: formatDate(isoDateString, "date-only"),
    time: formatTime(isoDateString),
    daysRemaining: Math.ceil(
      (launchDateTime - new Date()) / (1000 * 60 * 60 * 24),
    ),
  };
}

async function getAPOD(date) {
  try {
    var res = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=yWS1Iop78MqcZllOiaYucif9V0la8mOjiuEQjUtW&date=${date}`,
    );
    var apod = await res.json();
    return apod;
  } catch (error) {
    console.log(error);
  }
}

async function displayAPOD(date) {
  try {
    loadingSpinner.classList.remove("hidden");
    apodImage.classList.add("hidden");
    var apod = await getAPOD(date);
    loadingSpinner.classList.add("hidden");
    apodImage.classList.remove("hidden");

    var formattedDate = formatAPODDate(apod.date);
    apodDate.innerText = formattedDate;
    apodDateInput.value = apod.date;
    apodDateInput.nextElementSibling.innerText = formattedDate;
    apodImage.setAttribute("src", apod.url);
    apodImage.setAttribute("alt", apod.title);
    apodTitle.innerText = apod.title;
    apodDateDetail.innerText = formattedDate;
    apodExplanation.innerText = apod.explanation;
    apodDataInfo.innerText = formattedDate;
    apodMediaType.innerText = apod.media_type;
  } catch (error) {
    console.log(error);
  }
}

async function getLaunches() {
  try {
    var response = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
    );
    var data = await response.json();
    allLaunches = data.results;
  } catch (error) {
    console.log(error);
  }
}

function displayLaunches(allLaunches) {
  var featuredLaunch = allLaunches[0];
  flStatus.innerText = featuredLaunch.status.abbrev;
  flTitle.innerText = featuredLaunch.name;
  flserviceProvider.innerText = featuredLaunch.launch_service_provider.name;
  flRocket.innerText = featuredLaunch.rocket.configuration.name;
  var launchInfo = formatLaunchDateTime(featuredLaunch.net);
  if (launchInfo.daysRemaining > 0) {
    flDayesRemaining.innerText = launchInfo.daysRemaining;
  } else {
    var ele = document.getElementById("days-left");
    ele.classList.replace("inline-flex", "hidden");
  }
  flDayesRemaining.innerText = launchInfo.daysRemaining;
  flDate.innerText = formatDate(featuredLaunch.net, "date-with-weekday");
  flTime.innerText = launchInfo.time;

  flLocation.innerText = featuredLaunch.pad.location.name;
  flCountry.innerText = featuredLaunch.pad.country.name;
  flDetails.innerText = featuredLaunch.mission.description;
  flImage.setAttribute("src", featuredLaunch.image.image_url);
  flImage.setAttribute("alt", featuredLaunch.name);

  //card creation
  for (var i = 1; i < allLaunches.length; i++) {
    var currentLaunch = allLaunches[i];
    var currentLaunchDateTimmeInfo = formatLaunchDateTime(currentLaunch.net);

    var launchCard = document.createElement("div");
    launchCard.className =
      "bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer";

    //header
    var launchHeader = document.createElement("div");
    launchHeader.className =
      "relative h-48 bg-slate-900/50 flex items-center justify-center";

    var launchImage = document.createElement("img");
    launchImage.className =
      "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500";
    launchImage.setAttribute("src", `${currentLaunch.image.image_url}`);
    launchImage.setAttribute("alt", currentLaunch.name);
    launchImage.onerror = function () {
      this.setAttribute("src", "./assets/images/launch-placeholder.png");
    };

    var launchIcon = document.createElement("div");
    launchIcon.className = "absolute top-3 right-3";
    var launchIconSpan = document.createElement("span");
    launchIconSpan.className =
      "px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold";
    launchIconSpan.textContent = currentLaunch.status.abbrev;
    launchIcon.append(launchIconSpan);

    launchHeader.append(launchImage, launchIcon);

    //content
    var launchCardContent = document.createElement("div");
    launchCardContent.classList.add("p-5");

    var launchCardHeader = document.createElement("div");
    launchCardHeader.classList.add("mb-3");

    var launchCardTitle = document.createElement("h4");
    launchCardTitle.classList.add(
      "font-bold",
      "text-lg",
      "mb-2",
      "line-clamp-2",
      "group-hover:text-blue-400",
      "transition-colors",
    );
    launchCardTitle.textContent = currentLaunch.name;

    var launchP = document.createElement("p");
    launchP.className = "text-sm text-slate-400 flex items-center gap-2";

    var launchPIcon = document.createElement("i");
    launchPIcon.className = "fas fa-building text-xs";

    var launchPText = document.createElement("span");
    launchPText.textContent = currentLaunch.launch_service_provider.name;

    launchP.append(launchPIcon, launchPText);

    launchCardHeader.append(launchCardTitle, launchP);
    //div2
    var cardDetails = document.createElement("div");
    cardDetails.className = "space-y-2 mb-4";

    //date
    var cardDate = document.createElement("div");
    cardDate.className = "flex items-center gap-2 text-sm";

    var cardDateIcon = document.createElement("i");
    cardDateIcon.className = "fas fa-calendar text-slate-500 w-4";
    var cardDateSpan = document.createElement("span");
    cardDateSpan.className = "text-slate-300";
    cardDateSpan.textContent = currentLaunchDateTimmeInfo.date;
    cardDate.append(cardDateIcon, cardDateSpan);
    //time
    var cardTime = document.createElement("div");
    cardTime.className = "flex items-center gap-2 text-sm";

    var cardTimeIcon = document.createElement("i");
    cardTimeIcon.className = "fas fa-clock text-slate-500 w-4";
    var cardTimeSpan = document.createElement("span");
    cardTimeSpan.className = "text-slate-300";
    cardTimeSpan.textContent = currentLaunchDateTimmeInfo.time;
    cardTime.append(cardTimeIcon, cardTimeSpan);

    //rocket
    var cardRocket = document.createElement("div");
    cardRocket.className = "flex items-center gap-2 text-sm";

    var cardRocketIcon = document.createElement("i");
    cardRocketIcon.className = "fas fa-rocket text-slate-500 w-4";
    var cardRocketSpan = document.createElement("span");
    cardRocketSpan.className = "text-slate-300";
    cardRocketSpan.textContent = currentLaunch.rocket.configuration.name;
    cardRocket.append(cardRocketIcon, cardRocketSpan);
    //location
    var cardLocation = document.createElement("div");
    cardLocation.className = "flex items-center gap-2 text-sm";

    var cardLocationIcon = document.createElement("i");
    cardLocationIcon.className = "fas fa-map-marker-alt text-slate-500 w-4";
    var cardLocationSpan = document.createElement("span");
    cardLocationSpan.className = "text-slate-300";
    cardLocationSpan.textContent = currentLaunch.pad.location.name;
    cardLocation.append(cardLocationIcon, cardLocationSpan);

    cardDetails.append(cardDate, cardTime, cardRocket, cardLocation);
    //div3
    var cardFooter = document.createElement("div");
    cardFooter.className =
      "flex items-center gap-2 pt-4 border-t border-slate-700";

    var detailsBtn = document.createElement("button");
    detailsBtn.className =
      "flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold";
    detailsBtn.textContent = "Details";

    var favBtn = document.createElement("button");
    favBtn.className =
      "px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors";
    var favBtnIcon = document.createElement("i");
    favBtnIcon.className = "far fa-heart";
    favBtn.append(favBtnIcon);
    cardFooter.append(detailsBtn, favBtn);

    launchCardContent.append(launchCardHeader, cardDetails, cardFooter);
    launchCard.append(launchHeader, launchCardContent);

    launchesGrid.append(launchCard);
  }
}

async function getAllPlanets() {
  try {
    var res = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    data = await res.json();
    allPlanets = data.bodies;
  } catch (error) {
    console.log(error);
  }
}
function getPlanet(planet) {
  for (let i = 0; i < allPlanets.length; i++) {
    if (planet == allPlanets[i].id) {
      return allPlanets[i];
    }
  }
  return undefined;
}
function displayPlanet(planet) {
  var planet = getPlanet(planet);
  PlanetDetailImage.setAttribute("src", planet.image);
  PlanetDetailName.innerText = planet.englishName;
  PlanetDetailDescription.innerText = planet.description;
  PlanetDistance.innerText = formatPlanetDistance(planet.semimajorAxis);
  PlanetRadius.innerText = formatPlanetRadius(planet.meanRadius);
  PlanetMass.innerText = formatPlanetMass(planet.mass.massValue);
  PlanetDensity.innerText = formatPlanetDensity(planet.density);
  PlanetOrbitalPeriod.innerText = formatOrbitalPeriod(planet.sideralOrbit);
  PlanetRotation.innerText = formatRotationPeriod(planet.sideralRotation);
  PlanetMoons.innerText = planet.moons ? planet.moons.length : 0;
  PlanetGravity.innerText = formatGravity(planet.gravity);
  PlanetDiscoverer.innerText =
    planet.discoveredBy == "" ? "Known since antiquity" : planet.discoveredBy;
  PlanetDiscoveryDate.innerText =
    planet.discoveryDate == "" ? "Ancient times" : planet.discoveryDate;
  PlanetBodyType.innerText = planet.bodyType;
  PlanetVolume.innerText = formatVolume(planet.vol.volValue);
  PlanetMassFact.innerHTML = "&nbsp;" + formatPlanetMass(planet.mass.massValue);
  PlanetGravityFact.innerHTML = "&nbsp;" + formatGravity(planet.gravity);
  PlanetDeinisityFact.innerHTML =
    "&nbsp;" + formatPlanetDensity(planet.density);
  PlanetAxialTilitFact.innerHTML = "&nbsp;" + formatAxialTilt(planet.axialTilt);
  PlanetPerihelion.innerText = formatPlanetDistance(planet.perihelion);
  PlanetAphelion.innerText = formatPlanetDistance(planet.aphelion);
  PlanetEccentricity.innerText = formatEccentricity(planet.eccentricity);
  PlanetInclination.innerText = formatInclination(planet.inclination);
  PlanetAxialTilt.innerText = formatAxialTilt(planet.axialTilt);
  PlanetTemp.innerText = formatTemperature(planet.avgTemp);
  PlanetEscape.innerText = formatEscapeVelocity(planet.escape);
}

function formatPlanetDistance(km) {
  if (!km) return "N/A";
  var millions = (km / 1000000).toFixed(1);
  return millions + "M km";
}

function formatPlanetRadius(km) {
  if (!km) return "N/A";
  return Math.round(km) + " km";
}

function formatPlanetMass(value) {
  if (!value) return "N/A";
  return value.toFixed(5) + " × 10^24 kg";
}

function formatPlanetDensity(value) {
  if (!value) return "N/A";
  return value.toFixed(2) + " g/cm³";
}

function formatOrbitalPeriod(days) {
  if (!days) return "N/A";
  return days.toFixed(2) + " days";
}

function formatRotationPeriod(hours) {
  if (!hours) return "N/A";
  return hours.toFixed(2) + " hours";
}

function formatGravity(value) {
  if (!value) return "N/A";
  return value.toFixed(2) + " m/s²";
}

function formatVolume(value) {
  if (!value) return "N/A";
  return value.toFixed(5) + " × 10^12 km³";
}

function formatEccentricity(value) {
  if (!value || value === 0) return "N/A";
  return value.toFixed(4);
}

function formatInclination(value) {
  if (!value || value === 0) return "N/A";
  return value.toFixed(2) + "°";
}

function formatAxialTilt(value) {
  if (!value) return "N/A";
  return value.toFixed(2) + "°";
}

function formatTemperature(value) {
  if (!value) return "N/A";
  return value + "°C";
}

function formatEscapeVelocity(value) {
  if (!value) return "N/A";
  var kmPerSec = value / 1000;
  return kmPerSec.toFixed(2) + " km/s";
}
// Event Listeners
document.addEventListener("click", function (e) {
  if (!asideBar.contains(e.target) && e.target !== toggelBtn) {
    asideBar.classList.remove("sidebar-open");
  }
});toggelBtn.addEventListener("click", function () {
  asideBar.classList.add("sidebar-open");
});
apodDateInput.addEventListener("change", function () {
  dateSpan.innerText = formatAPODDate(apodDateInput.value);
});
loadBtn.addEventListener("click", async function () {
  await displayAPOD(apodDateInput.value);
});
todayBtn.addEventListener("click", async function () {
  await displayAPOD(new Date().toISOString().split("T")[0]);
  dateSpan.innerText = formatAPODDate(new Date().toISOString().split("T")[0]);
  apodDateInput.value = new Date().toISOString().split("T")[0];
});
viewFullResolution.addEventListener("click", async function () {
  var imageUrl = apodImage.getAttribute("src");
  window.open(imageUrl, "_blank");
});
for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function (e) {
    currentancher.classList.remove("bg-blue-500/10", "text-blue-400");
    currentancher.classList.add("text-slate-300", "hover:bg-slate-800");
    currentancher = e.currentTarget;
    currentancher.classList.add("bg-blue-500/10", "text-blue-400");
    currentancher.classList.remove("text-slate-300", "hover:bg-slate-800");

    currentsection.classList.add("hidden");
    var sectionId = e.currentTarget.getAttribute("data-section");
    currentsection = document.getElementById(sectionId);
    currentsection.classList.remove("hidden");
  });
}
for (var i = 0; i < planetsCards.length; i++) {
  planetsCards[i].addEventListener("click", function (e) {
    var planetId = e.currentTarget.getAttribute("data-planet-id");
    displayPlanet(planetId);
  });
}

(async function () {
  await displayAPOD(new Date().toISOString().split("T")[0]);
  await getLaunches();
  displayLaunches(allLaunches);
  await getAllPlanets();
  displayPlanet("terre");
})();
