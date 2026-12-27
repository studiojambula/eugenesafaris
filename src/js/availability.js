import { availability } from "./availability-data.js";

const calendar = document.querySelector("#calendar");
const monthLabel = document.querySelector("#monthLabel");
const previousButton = document.querySelector("#previousMonth");
const nextButton = document.querySelector("#nextMonth");

let currentMonth = 0;
const currentYear = 2027;

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const statusNames = {
  available: "Available",
  booked: "Booked",
  rest: "Rest day",
};

function renderCalendar() {
  calendar.innerHTML = "";

  monthLabel.textContent = `${monthNames[currentMonth]} ${currentYear}`;

  const firstDay = new Date(currentYear, currentMonth, 1);
  const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Monday-first calendar
  const startingDay = (firstDay.getDay() + 6) % 7;

  // Empty spaces before the first day
  for (let i = 0; i < startingDay; i++) {
    const empty = document.createElement("div");
    empty.className = "calendar-empty";
    calendar.appendChild(empty);
  }

  // Create each day
  for (let day = 1; day <= totalDays; day++) {
    const date = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    const status = availability[date] || "unconfirmed";

    const dayElement = document.createElement("div");
    dayElement.className = `calendar-day status-${status}`;

    const number = document.createElement("span");
    number.className = "day-number";
    number.textContent = day;

    const label = document.createElement("span");
    label.className = "day-status";
    label.textContent = statusNames[status] || "Unconfirmed";

    dayElement.append(number, label);
    calendar.appendChild(dayElement);
  }

  previousButton.disabled = currentMonth === 0;
  nextButton.disabled = currentMonth === 11;
}

previousButton.addEventListener("click", () => {
  if (currentMonth > 0) {
    currentMonth--;
    renderCalendar();
  }
});

nextButton.addEventListener("click", () => {
  if (currentMonth < 11) {
    currentMonth++;
    renderCalendar();
  }
});

renderCalendar();
