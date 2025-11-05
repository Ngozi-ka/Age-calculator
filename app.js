const form = document.getElementById("form");
const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const birthyear = year.value;
  const birthMonth = month.value;
  const birthDay = day.value;

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const currentDay = new Date().getDate();

  const ageyear = currentYear - birthyear;
  const agemonth = currentMonth - birthMonth;
  const ageday = Math.abs(currentDay - birthDay);

  console.log(ageyear);
  console.log(agemonth);
  console.log(ageday);

  if (birthDay > 31 || birthDay < 0) {
    dayErrorMsg1.style.display = "block";
    dayErrorMsg2.style.display = "none";
    day.style.border = " 1px solid red";
  } else if (birthDay === "" || birthDay == 0) {
    dayErrorMsg2.style.display = "block";
    dayErrorMsg1.style.display = "none";
    day.style.border = "1px solid red";
  } else {
    dayErrorMsg1.style.display = "none";
    dayErrorMsg2.style.display = "none";
    day.style.border = "1px solid hsla(0, 1%, 44%, 0.233)";
  }

  if (birthMonth > 12 || birthMonth < 0) {
    monthErrorMsg1.style.display = "block";
    monthErrorMsg2.style.display = "none";
    month.style.border = " 1px solid red";
  } else if (birthMonth === "" || birthMonth == 0) {
    monthErrorMsg2.style.display = "block";
    monthErrorMsg1.style.display = "none";
    month.style.border = " 1px solid red";
  } else {
    monthErrorMsg1.style.display = "none";
    monthErrorMsg2.style.display = "none";
    month.style.border = "1px solid hsla(0, 1%, 44%, 0.233)";
  }

  if (birthyear > currentYear || birthyear < 1900) {
    yearErrorMsg1.style.display = "block";
    yearErrorMsg2.style.display = "none";
    year.style.border = " 1px solid red";
  } else if (birthyear === "" || birthyear == 0) {
    yearErrorMsg2.style.display = "block";
    yearErrorMsg1.style.display = "none";
    year.style.border = " 1px solid red";
  } else {
    yearErrorMsg1.style.display = "none";
    yearErrorMsg2.style.display = "none";
    year.style.border = "1px solid hsla(0, 1%, 44%, 0.233)";
  }
});
