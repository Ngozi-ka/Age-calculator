const form = document.getElementById("form");
const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");
const years = document.querySelector(".years");
const months = document.querySelector(".months");
const days = document.querySelector(".days");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const birthyear = Number(year.value);
  const birthMonth = Number(month.value);
  const birthDay = Number(day.value);

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const currentDay = new Date().getDate();

  let valid = true;

  if (birthDay > 31 || birthDay < 1) {
    dayErrorMsg1.style.display = "block";
    dayErrorMsg2.style.display = "none";
    day.style.border = " 1px solid red";
    valid = false;
  } else if (birthDay === "") {
    dayErrorMsg2.style.display = "block";
    dayErrorMsg1.style.display = "none";
    day.style.border = "1px solid red";
    valid = false;
  } else {
    dayErrorMsg1.style.display = "none";
    dayErrorMsg2.style.display = "none";
    day.style.border = "1px solid hsla(0, 1%, 44%, 0.233)";
    valid = true;
  }

  if (birthMonth > 12 || birthMonth < 1) {
    monthErrorMsg1.style.display = "block";
    monthErrorMsg2.style.display = "none";
    month.style.border = " 1px solid red";
    valid = false;
  } else if (birthMonth === "") {
    monthErrorMsg2.style.display = "block";
    monthErrorMsg1.style.display = "none";
    month.style.border = " 1px solid red";
    valid = false;
  } else {
    monthErrorMsg1.style.display = "none";
    monthErrorMsg2.style.display = "none";
    month.style.border = "1px solid hsla(0, 1%, 44%, 0.233)";
    valid = true;
  }

  if (birthyear > currentYear || birthyear < 1900) {
    yearErrorMsg1.style.display = "block";
    yearErrorMsg2.style.display = "none";
    year.style.border = " 1px solid red";
    valid = false;
  } else if (birthyear === "") {
    yearErrorMsg2.style.display = "block";
    yearErrorMsg1.style.display = "none";
    year.style.border = " 1px solid red";
    valid = false;
  } else {
    yearErrorMsg1.style.display = "none";
    yearErrorMsg2.style.display = "none";
    year.style.border = "1px solid hsla(0, 1%, 44%, 0.233)";
    valid = true;
  }

  if (!valid) {
    return;
  }

  let ageyear = currentYear - birthyear;
  let agemonth = currentMonth - birthMonth;
  let ageday = currentDay - birthDay;

  
    if (ageday < 0) {
    agemonth--;
    ageday += 30;
  }

  if (agemonth < 0) {
    ageyear--;
    agemonth += 12;
  }

  

  years.textContent = ` ${ageyear}`;
  months.textContent = agemonth.toString().padStart(2, 0);
  days.textContent = ageday.toString().padStart(2, 0);
});
