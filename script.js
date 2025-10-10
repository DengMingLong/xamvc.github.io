const birthDate = new Date("2009-10-30");
const today = new Date();
let age = today.getFullYear() - birthDate.getFullYear();

const hasHadBirthday =
  today.getMonth() > birthDate.getMonth() ||
  (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

if (!hasHadBirthday) age--;

document.getElementById("age").textContent = age;
