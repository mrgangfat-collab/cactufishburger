const pet = document.getElementById("pet");
const accessory = document.getElementById("accessory");
const mood = document.getElementById("mood");
const hunger = document.getElementById("hunger");
const energy = document.getElementById("energy");
const accessorySelect = document.getElementById("accessorySelect");
const moodSelect = document.getElementById("moodSelect");
const randomizeButton = document.getElementById("randomize");

const stats = {
  hunger: 80,
  energy: 65,
};

const accessoryClasses = {
  none: "",
  hat: "is-hat",
  glasses: "is-glasses",
  bow: "is-bow",
};

const colors = ["#ffb703", "#90e0ef", "#f77f00", "#d6ccc2", "#b8f2e6"];

const updateStats = () => {
  hunger.textContent = `${stats.hunger}%`;
  energy.textContent = `${stats.energy}%`;
};

const applyAccessory = (value) => {
  accessory.className = "pet__accessory";
  if (accessoryClasses[value]) {
    accessory.classList.add(accessoryClasses[value]);
  }
};

const applyColor = (color) => {
  pet.style.setProperty("--pet-color", color);
};

const randomize = () => {
  const color = colors[Math.floor(Math.random() * colors.length)];
  const accessories = Object.keys(accessoryClasses);
  const accessoryValue = accessories[Math.floor(Math.random() * accessories.length)];
  const moodOptions = Array.from(moodSelect.options).map((option) => option.value);
  const moodValue = moodOptions[Math.floor(Math.random() * moodOptions.length)];

  applyColor(color);
  applyAccessory(accessoryValue);
  mood.textContent = moodValue;
  moodSelect.value = moodValue;
};

const swatches = document.querySelectorAll(".swatch");

swatches.forEach((swatch) => {
  const color = swatch.dataset.color;
  swatch.style.setProperty("--swatch-color", color);
  swatch.addEventListener("click", () => applyColor(color));
});

accessorySelect.addEventListener("change", (event) => {
  applyAccessory(event.target.value);
});

moodSelect.addEventListener("change", (event) => {
  mood.textContent = event.target.value;
});

randomizeButton.addEventListener("click", randomize);

setInterval(() => {
  stats.hunger = Math.max(0, stats.hunger - 1);
  stats.energy = Math.max(0, stats.energy - 1);
  updateStats();
}, 6000);

updateStats();
applyAccessory(accessorySelect.value);
