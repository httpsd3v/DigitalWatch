let hrs = document.getElementById('hrs');
let min = document.getElementById('min');
let sec = document.getElementById('sec');

setInterval(() => {
    let currentTIME = new Date();

    hrs.innerHTML = (currentTIME.getHours() < 10 ? "0" : "") + currentTIME.getHours();
    min.innerHTML = (currentTIME.getMinutes() < 10 ? "0" : "") + currentTIME.getMinutes();
    sec.innerHTML = (currentTIME.getSeconds() < 10 ? "0" : "") + currentTIME.getSeconds();

}, 1000);
const lop = true;
while (lop = true) {

}