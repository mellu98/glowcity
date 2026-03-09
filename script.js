const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    },
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const artCard = document.querySelector("#art-card");
const lightToggle = document.querySelector("#light-toggle");

if (artCard && lightToggle) {
  lightToggle.addEventListener("click", () => {
    const lit = artCard.classList.toggle("is-lit");
    lightToggle.textContent = lit ? "Spegni la luce" : "Accendi la luce";
    lightToggle.setAttribute("aria-pressed", String(lit));
  });
}

const optionGroups = document.querySelectorAll(".option-group");
const heroCity = document.querySelector("#hero-city");
const summaryTitle = document.querySelector("#summary-title");
const summaryDescription = document.querySelector("#summary-description");
const summaryLight = document.querySelector("#summary-light");
const summaryOccasion = document.querySelector("#summary-occasion");
const summaryDedication = document.querySelector("#summary-dedication");

const state = {
  city: "Roma",
  light: "Calda soft",
  occasion: "Anniversario",
};

const copyByOccasion = {
  Anniversario: {
    description:
      "Una mappa luminosa, romantica e pulita, pensata per ricordare dove tutto e iniziato.",
    dedication: '"Dove tutto si e acceso"',
  },
  "Viaggio insieme": {
    description:
      "Un quadro che riporta a quel viaggio speciale, con una luce morbida che fa subito atmosfera.",
    dedication: '"Il posto dove torneremmo domani"',
  },
  "Casa nuova": {
    description:
      "Design minimale e presenza forte: il tipo di pezzo che rende piu personale il primo appartamento.",
    dedication: '"La nostra nuova luce"',
  },
  "Regalo unico": {
    description:
      "Un oggetto su misura che unisce memoria, arredo e impatto visivo in un solo gesto.",
    dedication: '"Un luogo. Una storia. Una luce."',
  },
};

const renderSummary = () => {
  const currentCopy = copyByOccasion[state.occasion];

  if (heroCity) {
    heroCity.textContent = state.city;
  }

  if (summaryTitle) {
    summaryTitle.textContent = `GlowCity ${state.city}`;
  }

  if (summaryDescription) {
    summaryDescription.textContent = currentCopy.description;
  }

  if (summaryLight) {
    summaryLight.textContent = state.light;
  }

  if (summaryOccasion) {
    summaryOccasion.textContent = state.occasion;
  }

  if (summaryDedication) {
    summaryDedication.textContent = currentCopy.dedication;
  }
};

optionGroups.forEach((group) => {
  const buttons = group.querySelectorAll(".option");
  const key = group.dataset.group;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state[key] = button.dataset.value;
      renderSummary();
    });
  });
});

renderSummary();
