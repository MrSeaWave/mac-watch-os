const dial = document.getElementById("dial");
const hourHand = document.getElementById("hourHand");
const minuteHand = document.getElementById("minuteHand");
const secondHand = document.getElementById("secondHand");
const day = document.getElementById("day");

function createDial() {
  for (let i = 0; i < 60; i += 1) {
    const angle = i * 6;
    const mark = document.createElement("div");
    mark.className = i % 5 === 0 ? "mark major" : "mark";
    placeOnDial(mark, angle, 44.7);
    dial.appendChild(mark);
  }

  for (let hour = 1; hour <= 12; hour += 1) {
    const angle = hour * 30;
    const number = document.createElement("div");
    number.className = "number";
    number.textContent = hour.toString();
    placeOnDial(number, angle, 35.6);
    dial.appendChild(number);
  }

  for (let minute = 5; minute <= 60; minute += 5) {
    const angle = minute * 6;
    const label = document.createElement("div");
    label.className = "minute-number";
    label.textContent = minute === 60 ? "60" : minute.toString().padStart(2, "0");
    placeOnDial(label, angle, 49.4);
    dial.appendChild(label);
  }
}

function placeOnDial(el, angle, radius) {
  const radians = (angle - 90) * Math.PI / 180;
  const x = 50 + Math.cos(radians) * radius;
  const y = 50 + Math.sin(radians) * radius;

  el.style.left = `${x}%`;
  el.style.top = `${y}%`;
  el.style.setProperty("--angle", `${angle}deg`);
}

function rotate(el, degrees) {
  el.style.transform = `translateX(-50%) rotate(${degrees}deg)`;
}

function updateClock() {
  const now = new Date();
  const milliseconds = now.getMilliseconds();
  const seconds = now.getSeconds() + milliseconds / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  rotate(secondHand, seconds * 6);
  rotate(minuteHand, minutes * 6);
  rotate(hourHand, hours * 30);
  day.textContent = now.getDate().toString();

  requestAnimationFrame(updateClock);
}

createDial();
updateClock();
