let time = document.getElementById('time');
let timeformat = document.getElementById('timeformat');


 let showTime = () => {
    let date = new Date;

    let hr = date.getHours();
    let min = date.getMinutes();
    let secs = date.getSeconds();
    
    if (hr > 12) {
        hr = hr - 12;
    }

    hr = hr<10? `0${hr}` : hr;
    min = min<10? `0${min}` : min;
    secs = secs<10? `0${secs}` : secs;

    time.innerHTML = `${hr} : ${min} : ${secs}`;
    timeformat.innerHTML = hr>12 ? "PM" : "AM";

 };


document.addEventListener('DOMContentLoaded', () => {
    setInterval(showTime, 1000);
});