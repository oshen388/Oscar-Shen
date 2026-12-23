const deck = document.querySelector(".fact-paper");
const slides = Array.from(deck.querySelectorAll("[data-fact]"));
const controls = deck.querySelector("[data-deck-controls]");
let current = 0;

function showFact(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.inert = i !== current;
    slide.classList.toggle("inactive", i !== current);
  });
  controls.querySelector("[data-count]").textContent = (current + 1) + " / " + slides.length;
  controls.querySelector("[data-topic]").textContent = " · " + slides[current].dataset.fact;
}

for (const button of controls.querySelectorAll("button")) {
  button.addEventListener("click", () => showFact(current + Number(button.dataset.step)));
}
controls.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showFact(current + (event.key === "ArrowLeft" ? -1 : 1));
  }
});

const lossSlider = deck.querySelector("#loss-pct");
const returnPanel = deck.querySelector("[data-return-panel]");
const formatNumber = new Intl.NumberFormat("en-US", {maximumFractionDigits: 2});
function updateReturn() {
  const loss = Number(lossSlider.value);
  const low = 100 - loss;
  const breakEven = returnPanel.querySelector('input[name="recovery"]:checked').value === "even";
  const requiredGain = 100 * loss / low;
  const end = breakEven ? 100 : low * (1 + loss / 100);
  deck.querySelector("#loss-readout").value = loss + "%";
  deck.querySelector("#loss-value").textContent = "$" + low;
  deck.querySelector("#gain-value").textContent = "$" + formatNumber.format(end);
  deck.querySelector("#loss-bar").style.width = low + "%";
  deck.querySelector("#gain-bar").style.width = end + "%";
  deck.querySelector("#return-result").textContent = breakEven
    ? "It takes a gain of " + formatNumber.format(requiredGain) + "% to climb from $" + low + " back to $100."
    : "A " + loss + "% gain on $" + low + " brings you to $" + formatNumber.format(end) +
      ". You’re still $" + formatNumber.format(100 - end) + " short of where you started.";
}
lossSlider.addEventListener("input", updateReturn);
returnPanel.querySelector("fieldset").addEventListener("change", updateReturn);

const passengerSlider = deck.querySelector("#passengers");
const seatMap = deck.querySelector("#seat-map");
const seats = [];
for (let row = 0; row < 10; row++) {
  const seatRow = document.createElement("div");
  seatRow.className = "seat-row";
  for (let seat = 0; seat < 6; seat++) {
    const marker = document.createElement("i");
    seatRow.appendChild(marker);
    seats.push(marker);
  }
  seatMap.appendChild(seatRow);
}

function updateBirthdays() {
  const count = Number(passengerSlider.value);
  let allDifferent = 1;
  for (let i = 1; i < count; i++) allDifferent *= (365 - i) / 365;
  const odds = ((1 - allDifferent) * 100).toFixed(1) + "%";
  const pairs = count * (count - 1) / 2;
  seats.forEach((seat, i) => seat.classList.toggle("occupied", i < count));
  deck.querySelector("#passenger-count").value = count;
  deck.querySelector("#birthday-odds").textContent = odds;
  deck.querySelector("#birthday-result").textContent = "With " + count + " passengers, there " +
    (pairs === 1 ? "is just one pair" : "are " + formatNumber.format(pairs) + " different pairs") +
    ". The chance of at least one shared birthday is " + odds + ".";
}
passengerSlider.addEventListener("input", updateBirthdays);

const spamSlider = deck.querySelector("#spam-share");
function updateSpam() {
  const share = Number(spamSlider.value);
  // For every percentage point there are 100 messages in this example inbox.
  const caught = 99 * share;
  const ordinary = 100 - share;
  const total = caught + ordinary;
  const percent = 100 * caught / total;
  deck.querySelector("#spam-readout").value = share + "%";
  deck.querySelector("#spam-count").textContent = formatNumber.format(caught);
  deck.querySelector("#mail-count").textContent = formatNumber.format(ordinary);
  deck.querySelector("#spam-strip").style.width = percent + "%";
  deck.querySelector("#spam-result").textContent = share === 1
    ? "Half the flagged messages are ordinary mail. When spam is rare, even a small false-alarm rate adds up."
    : "Of " + formatNumber.format(total) + " flagged messages, " + percent.toFixed(1) +
      "% are spam. The filter hasn’t changed. The mix of incoming mail has.";
}
spamSlider.addEventListener("input", updateSpam);

const delaySlider = deck.querySelector("#bus-delay");
function updateBus() {
  const delay = Number(delaySlider.value);
  const firstGap = 10 + delay;
  const secondGap = 10 - delay;
  // A random arrival lands in a gap in proportion to its length and waits half that gap on average.
  const wait = (firstGap ** 2 + secondGap ** 2) / 40;
  deck.querySelector("#bus-readout").value = delay + " min";
  deck.querySelector("#middle-bus").style.left = (firstGap * 5) + "%";
  deck.querySelector("#bus-gaps").textContent = "Time between buses: " + firstGap + " min, then " + secondGap + " min.";
  deck.querySelector("#bus-result").textContent = delay === 0
    ? "Both gaps are ten minutes. Arrive at random and you wait five minutes on average."
    : "Your average wait is " + formatNumber.format(wait) +
      " minutes, up from five. You’re more likely to arrive during the longer gap.";
}
delaySlider.addEventListener("input", updateBus);

const doors = Array.from(deck.querySelectorAll(".game-door"));
const choices = deck.querySelector("#door-choices");
const keep = deck.querySelector("#door-keep");
const switchDoor = deck.querySelector("#door-switch");
const again = deck.querySelector("#door-again");
const message = deck.querySelector("#door-result");
let car;
let pick;
let alternative;

function startRound() {
  car = Math.floor(Math.random() * doors.length);
  pick = null;
  alternative = null;
  for (const door of doors) {
    door.disabled = false;
    door.classList.remove("picked", "open");
    door.querySelector("strong").textContent = "?";
  }
  choices.hidden = true;
  again.hidden = true;
  message.textContent = "Pick the door you think hides the car.";
}

function pickDoor(index) {
  pick = index;
  const goats = [0, 1, 2].filter(i => i !== pick && i !== car);
  const revealed = goats[Math.floor(Math.random() * goats.length)];
  alternative = 3 - pick - revealed; // The three door indices sum to three.
  for (const door of doors) door.disabled = true;
  doors[pick].classList.add("picked");
  doors[pick].querySelector("strong").textContent = "Yours";
  doors[revealed].classList.add("open");
  doors[revealed].querySelector("strong").textContent = "Goat";
  message.textContent = "The host opens door " + (revealed + 1) + ". It’s a goat. Keep door " +
    (pick + 1) + " or switch to door " + (alternative + 1) + "?";
  choices.hidden = false;
  keep.focus({preventScroll: true});
}

function finishRound(finalPick) {
  doors.forEach((door, i) => {
    door.classList.toggle("picked", i === finalPick);
    door.classList.add("open");
    door.querySelector("strong").textContent = i === car ? "Car" : "Goat";
  });
  const won = finalPick === car;
  message.textContent = (won ? "You won the car" : "You got a goat") + " behind door " + (finalPick + 1) +
    ". Switching wins whenever your first pick is a goat. That happens two times in three.";
  choices.hidden = true;
  again.hidden = false;
  again.focus({preventScroll: true});
}

doors.forEach((door, index) => door.addEventListener("click", () => pickDoor(index)));
keep.addEventListener("click", () => finishRound(pick));
switchDoor.addEventListener("click", () => finishRound(alternative));
again.addEventListener("click", () => {
  startRound();
  doors[0].focus({preventScroll: true});
});
startRound();

function refreshExamples() {
  updateSpam();
  updateBus();
  updateReturn();
  updateBirthdays();
}
refreshExamples();
window.addEventListener("pageshow", refreshExamples);
returnPanel.hidden = false;
deck.querySelector("[data-birthday-panel]").hidden = false;
for (const id of ["spam-panel", "bus-panel", "door-panel"]) {
  deck.querySelector("#" + id).hidden = false;
}
showFact(0);
deck.classList.add("deck-ready");
controls.hidden = false;
