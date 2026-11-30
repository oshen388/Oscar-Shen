// Ten illustrative laps per driver. Times are in seconds.
const demo = document.getElementById("lap-demo");
if (demo) {
  const panel = demo.querySelector("[data-lap-panel]");
  const slider = demo.querySelector("#wet-laps");
  const wetTotal = demo.querySelector("#wet-total");
  const result = demo.querySelector("#lap-result");
  const laps = 10;
  const drivers = [
    { row: demo.querySelector('[data-driver="a"]'), dryTime: 80, wetTime: 90 },
    { row: demo.querySelector('[data-driver="b"]'), dryTime: 81, wetTime: 91 }
  ];

  for (const driver of drivers) {
    const track = driver.row.querySelector(".lap-marks");
    for (let lap = 0; lap < laps; lap++) {
      track.appendChild(document.createElement("i"));
    }
  }

  function drawDriver(driver, wet, condition) {
    const dry = laps - wet;
    const marks = driver.row.querySelector(".lap-marks").children;
    for (let lap = 0; lap < laps; lap++) {
      const weather = lap < dry ? "dry" : "wet";
      const dimmed = condition !== "all" && condition !== weather;
      marks[lap].className = "lap-mark " + weather + (dimmed ? " muted-lap" : "");
    }

    const means = {
      all: (dry * driver.dryTime + wet * driver.wetTime) / laps,
      dry: driver.dryTime,
      wet: driver.wetTime
    };
    driver.row.querySelector(".lap-count").textContent = dry + " dry · " + wet + " wet";
    driver.row.querySelector(".lap-time").textContent = means[condition] + " s";
    return means[condition];
  }

  function updateDemo() {
    const condition = demo.querySelector('input[name="condition"]:checked').value;
    const wetA = Number(slider.value);
    const wetB = laps - wetA;
    const a = drawDriver(drivers[0], wetA, condition);
    const b = drawDriver(drivers[1], wetB, condition);

    wetTotal.value = wetA + " of 10";
    let explanation;
    if (condition !== "all") {
      const track = condition === "dry" ? "a dry track" : "a wet track";
      explanation = "On " + track + ", A is 1 second quicker per lap (" + a + " s vs. " + b + " s).";
    } else if (a > b) {
      const gap = a - b;
      explanation = "B looks " + gap + (gap === 1 ? " second" : " seconds") +
        " quicker on average. A got more wet laps, so the overall result flips. That’s Simpson’s paradox.";
    } else if (wetA === wetB) {
      explanation = "With five wet laps each, A is 1 second quicker overall. The drivers faced the same mix of conditions.";
    } else {
      const gap = b - a;
      explanation = "A is " + gap + " seconds quicker on average. B had more wet laps, which makes the gap look bigger.";
    }
    if (result.textContent !== explanation) result.textContent = explanation;
  }

  slider.addEventListener("input", updateDemo);
  demo.querySelector(".lap-filter").addEventListener("change", updateDemo);
  window.addEventListener("pageshow", updateDemo);
  updateDemo();
  panel.hidden = false;
}
