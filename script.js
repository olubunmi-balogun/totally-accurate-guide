/* ============================================================
   DG8002 - Activity 8: TAG-Me Interactive Edition
   Author: Olubunmi Balogun
   Adds a theme toggle, a random fact generator and a
   personalised greeting to the Totally Accurate Guide website.
   ============================================================ */


/* ---------- 1. LIGHT / DARK MODE TOGGLE ---------- */
/* Adds or removes the .dark-mode class on the <body> element.
   Because classList.toggle flips the class each time, the visitor
   can switch back and forth as many times as they like. */

const themeButton = document.getElementById("theme-button");

if (themeButton) {
  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      themeButton.textContent = "Switch to light mode";
    } else {
      themeButton.textContent = "Switch to dark mode";
    }
  });
}


/* ---------- 2. RANDOM FACT GENERATOR ---------- */
/* An array of facts. A random index is chosen each time the
   button is clicked, and the paragraph text is replaced.
   The page is never reloaded. */

const facts = [
  "She wrote her first line of Python in September 2026. It did not run.",
  "She has built a marketing department from nothing three separate times.",
  "Two years of hosting a podcast have made her permanently aware of the word 'um'.",
  "She holds an MBA and two marketing fellowships, and was once defeated by a single missing quotation mark.",
  "She will spend forty minutes working out why a figure is off by one cent, long after everyone else has stopped caring.",
  "She is immune to the psychological damage of an unanswered email."
];

const factButton = document.getElementById("fact-button");
const factDisplay = document.getElementById("fact-display");

if (factButton && factDisplay) {
  factButton.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * facts.length);
    factDisplay.textContent = facts[randomIndex];
  });
}


/* ---------- 3. PERSONALISED GREETING ---------- */
/* Reads the visitor's name from the text input, checks that it is
   not empty, and writes a greeting into the page. */

const nameInput = document.querySelector("#name-input");
const greetButton = document.querySelector("#greet-button");
const greetingOutput = document.querySelector("#greeting-output");

if (nameInput && greetButton && greetingOutput) {
  greetButton.addEventListener("click", function () {
    const visitorName = nameInput.value.trim();

    if (visitorName === "") {
      greetingOutput.textContent = "You have to type a name first. That is the whole mechanism.";
      greetingOutput.classList.add("error-text");
    } else {
      greetingOutput.textContent =
        "Welcome, " + visitorName + ". Your clearance has been granted. Try not to abuse it.";
      greetingOutput.classList.remove("error-text");
      nameInput.value = "";
    }
  });
}


/* ============================================================
   DG8002 - Activity 9: JavaScript Application Development
   The Specimen Log on logbook.html.
   Event types used: change, input, keydown, click.
   ============================================================ */

/* ---------- 4. SPECIMEN LOG ---------- */

const categorySelect  = document.getElementById("trait-category");
const categoryHint    = document.getElementById("category-hint");
const traitInput      = document.getElementById("trait-input");
const addTraitButton  = document.getElementById("add-trait-button");
const charCounter     = document.getElementById("char-counter");
const entryCounter    = document.getElementById("entry-counter");
const logMessage      = document.getElementById("log-message");
const logList         = document.getElementById("log-list");

/* Application state: every entry the visitor has added this visit. */
const specimenLog = [];
const MAX_ENTRIES = 6;
const MAX_LENGTH  = 60;

/* Descriptions shown when the category changes. */
const categoryHints = {
  "Ability": "Abilities are things the subject can do on purpose.",
  "Hazard":  "Hazards are things that happen near the subject whether anyone intended them or not.",
  "Habit":   "Habits are repeated, documented, and usually denied."
};

/* Only wire the log up on the page that contains it. */
if (categorySelect && traitInput && addTraitButton && logList) {

  /* --- Helper: show a message to the visitor --- */
  function showMessage(text, isError) {
    logMessage.textContent = text;
    if (isError) {
      logMessage.classList.add("error-text");
    } else {
      logMessage.classList.remove("error-text");
    }
  }

  /* --- Helper: redraw the list and the counters from state --- */
  function renderLog() {
    /* Clear whatever is currently on screen before rebuilding it. */
    logList.textContent = "";

    if (specimenLog.length === 0) {
      const empty = document.createElement("li");
      empty.className = "log-empty";
      empty.textContent = "The log is empty. The guide awaits your contribution.";
      logList.appendChild(empty);
    } else {
      /* Build one list item per entry held in state. */
      for (let i = 0; i < specimenLog.length; i++) {
        const entry = specimenLog[i];

        const item = document.createElement("li");
        item.className = "log-item";

        const tag = document.createElement("span");
        tag.className = "log-tag";
        tag.textContent = entry.category;

        const text = document.createElement("span");
        text.className = "log-text";
        text.textContent = entry.text;

        const removeButton = document.createElement("button");
        removeButton.className = "btn btn-small";
        removeButton.textContent = "Remove";

        /* Each generated button gets its own click handler. */
        removeButton.addEventListener("click", function () {
          const position = specimenLog.indexOf(entry);
          if (position !== -1) {
            specimenLog.splice(position, 1);
          }
          showMessage("Entry removed.", false);
          renderLog();
          updateControls();
        });

        item.appendChild(tag);
        item.appendChild(text);
        item.appendChild(removeButton);
        logList.appendChild(item);
      }
    }

    entryCounter.textContent = specimenLog.length + " of " + MAX_ENTRIES + " entries recorded";
  }

  /* --- Helper: enable or disable the button based on current state --- */
  function updateControls() {
    const typed = traitInput.value.trim();
    charCounter.textContent = traitInput.value.length + " of " + MAX_LENGTH + " characters";

    if (typed === "" || specimenLog.length >= MAX_ENTRIES) {
      addTraitButton.disabled = true;
    } else {
      addTraitButton.disabled = false;
    }
  }

  /* --- The add operation, with validation --- */
  function addEntry() {
    const typed = traitInput.value.trim();

    if (typed === "") {
      showMessage("Type an observation before adding it.", true);
      return;
    }

    if (specimenLog.length >= MAX_ENTRIES) {
      showMessage("The log holds six entries at most. Remove one to add another.", true);
      return;
    }

    /* Reject a repeat of something already logged, ignoring case. */
    let alreadyLogged = false;
    for (let i = 0; i < specimenLog.length; i++) {
      if (specimenLog[i].text.toLowerCase() === typed.toLowerCase()) {
        alreadyLogged = true;
      }
    }
    if (alreadyLogged) {
      showMessage("That observation is already in the log.", true);
      return;
    }

    specimenLog.push({ text: typed, category: categorySelect.value });
    traitInput.value = "";
    showMessage("Logged as " + categorySelect.value + ".", false);
    renderLog();
    updateControls();
  }

  /* --- EVENT 1: change, on the category menu --- */
  categorySelect.addEventListener("change", function () {
    categoryHint.textContent = categoryHints[categorySelect.value];
  });

  /* --- EVENT 2: input, fires on every keystroke in the text field --- */
  traitInput.addEventListener("input", function () {
    updateControls();
  });

  /* --- EVENT 3: keydown, so Enter adds the entry --- */
  traitInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addEntry();
    }
  });

  /* --- EVENT 4: click, on the add button --- */
  addTraitButton.addEventListener("click", function () {
    addEntry();
  });

  /* Draw the starting state. */
  renderLog();
  updateControls();
}


/* ============================================================
   DG8002 - Activity 10: Connecting to the World
   Requests current conditions from the Open-Meteo public API.
   No API key is required. Data licensed CC BY 4.0.
   Endpoint: https://api.open-meteo.com/v1/forecast
   ============================================================ */

/* ---------- 5. FIELD CONDITIONS ---------- */

const stationSelect    = document.getElementById("station-select");
const conditionsButton = document.getElementById("conditions-button");
const conditionsOutput = document.getElementById("conditions-output");

/* The four stations, matching the countries named elsewhere in the guide. */
const stations = {
  lagos:   { label: "Lagos, Nigeria",   latitude:  6.5244, longitude:   3.3792 },
  accra:   { label: "Accra, Ghana",     latitude:  5.6037, longitude:  -0.1870 },
  nairobi: { label: "Nairobi, Kenya",   latitude: -1.2864, longitude:  36.8172 },
  toronto: { label: "Toronto, Canada",  latitude: 43.6532, longitude: -79.3832 }
};

/* Open-Meteo returns a numeric WMO weather code. This turns it into words. */
const weatherCodes = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snowfall",
  73: "Moderate snowfall",
  75: "Heavy snowfall",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail"
};

if (stationSelect && conditionsButton && conditionsOutput) {

  /* Replace whatever is in the output panel with a single paragraph. */
  function showConditionsMessage(text, isError) {
    conditionsOutput.textContent = "";
    const line = document.createElement("p");
    line.textContent = text;
    line.className = isError ? "error-text" : "hint-text";
    conditionsOutput.appendChild(line);
  }

  /* Open-Meteo returns a timestamp like 2026-11-23T17:30, already in the
     station's own local time. Turn it into something a person would read. */
  function formatObservedTime(isoTime) {
    if (!isoTime || isoTime.indexOf("T") === -1) {
      return "an unknown time";
    }
    const months = ["January", "February", "March", "April", "May", "June",
                    "July", "August", "September", "October", "November", "December"];
    const datePart = isoTime.split("T")[0];
    const timePart = isoTime.split("T")[1];
    const pieces = datePart.split("-");
    const monthName = months[Number(pieces[1]) - 1] || pieces[1];
    return timePart + " on " + Number(pieces[2]) + " " + monthName + " " + pieces[0];
  }

  /* Build the readings panel from the values returned by the API. */
  function showConditions(station, current, units) {
    conditionsOutput.textContent = "";

    const heading = document.createElement("h3");
    heading.textContent = station.label;
    conditionsOutput.appendChild(heading);

    const summary = document.createElement("p");
    summary.className = "conditions-summary";
    const code = current.weather_code;
    summary.textContent = weatherCodes[code] || "Condition code " + code + ", unrecognised";
    conditionsOutput.appendChild(summary);

    /* One reading card per value extracted from the JSON. */
    const readings = [
      { label: "Temperature", value: current.temperature_2m,       unit: units.temperature_2m,       space: "" },
      { label: "Humidity",    value: current.relative_humidity_2m, unit: units.relative_humidity_2m, space: "" },
      { label: "Wind speed",  value: current.wind_speed_10m,       unit: units.wind_speed_10m,       space: " " }
    ];

    const row = document.createElement("div");
    row.className = "card-row";

    for (let i = 0; i < readings.length; i++) {
      const reading = readings[i];

      const card = document.createElement("div");
      card.className = "card";

      const number = document.createElement("span");
      number.className = "card-number";
      number.textContent = reading.value + reading.space + (reading.unit || "");

      const label = document.createElement("span");
      label.className = "card-label";
      label.textContent = reading.label;

      card.appendChild(number);
      card.appendChild(label);
      row.appendChild(card);
    }

    conditionsOutput.appendChild(row);

    const observed = document.createElement("p");
    observed.className = "hint-text";
    observed.textContent = "Observed at " + formatObservedTime(current.time) + ", local time at the station.";
    conditionsOutput.appendChild(observed);
  }

  /* The request itself. async/await with try/catch and a response.ok check. */
  async function loadConditions() {
    const station = stations[stationSelect.value];

    conditionsButton.disabled = true;
    showConditionsMessage("Contacting " + station.label + "...", false);

    const url = "https://api.open-meteo.com/v1/forecast"
              + "?latitude=" + station.latitude
              + "&longitude=" + station.longitude
              + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code"
              + "&timezone=auto";

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("The weather service replied with status " + response.status);
      }

      const data = await response.json();

      if (!data.current) {
        throw new Error("The reply did not contain current readings");
      }

      showConditions(station, data.current, data.current_units || {});

    } catch (error) {
      showConditionsMessage(
        "Conditions for " + station.label + " are unavailable right now. " + error.message + ".",
        true
      );
    } finally {
      conditionsButton.disabled = false;
    }
  }

  /* Clear a stale reading as soon as a different station is chosen. */
  stationSelect.addEventListener("change", function () {
    showConditionsMessage("Station changed. Request conditions to see current readings.", false);
  });

  conditionsButton.addEventListener("click", function () {
    loadConditions();
  });
}
