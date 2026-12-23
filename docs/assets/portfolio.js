/* The site, including its native disclosures, works without JavaScript. */
const flipButton = document.querySelector("[data-flip]");
const postcard = document.getElementById("portrait-card");

if (flipButton && postcard) {
  const front = postcard.querySelector("[data-front]");
  const back = postcard.querySelector("[data-back]");
  const label = flipButton.querySelector("[data-flip-label]");
  flipButton.hidden = false;

  flipButton.addEventListener("click", () => {
    const showBack = postcard.dataset.side === "front";
    postcard.dataset.side = showBack ? "back" : "front";
    front.setAttribute("aria-hidden", String(showBack));
    back.setAttribute("aria-hidden", String(!showBack));
    flipButton.setAttribute("aria-expanded", String(showBack));
    label.textContent = showBack ? "Show portrait" : "Flip postcard";
  });
}

const mapControls = document.querySelector("[data-map-controls]");
const studyMap = document.getElementById("study-map");

if (mapControls && studyMap) {
  const maps = {
    both: ["study-area.webp", "Map of the study area, with Los Angeles County and Orange County highlighted."],
    la: ["study-area-la.webp", "Map highlighting Los Angeles County within the study area."],
    orange: ["study-area-orange.webp", "Map highlighting Orange County within the study area."]
  };

  function showSelectedCounty() {
    const selection = mapControls.querySelector("input:checked");
    const [filename, description] = maps[selection.value];
    studyMap.src = "assets/" + filename;
    studyMap.alt = description;
  }

  mapControls.hidden = false;
  showSelectedCounty();
  mapControls.addEventListener("change", showSelectedCounty);
  window.addEventListener("pageshow", showSelectedCounty);
}
