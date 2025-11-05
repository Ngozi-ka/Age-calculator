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

  if(birthDay > 31 || birthDay < 0 ) {
    dayErrorMsg1.style.display = "block";
    dayErrorMsg2.style.display = "none";
  }else if(birthDay === '' || birthDay == 0 ){
    dayErrorMsg2.style.display = "block";
    dayErrorMsg1.style.display = "none";
  }else{
    dayErrorMsg1.style.display = "none";
    dayErrorMsg2.style.display = "none";
  }

  if(birthMonth > 12 || birthMonth < 0 ) {
    monthErrorMsg1.style.display = "block";
    monthErrorMsg2.style.display = "none";
  }else if(birthMonth === '' || birthMonth == 0 ){
    monthErrorMsg2.style.display = "block";
    monthErrorMsg1.style.display = "none";
  }else{
    monthErrorMsg1.style.display = "none";
    monthErrorMsg2.style.display = "none";
  }
});
