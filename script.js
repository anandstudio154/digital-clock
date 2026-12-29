const clock = document.getElementById("clock");
function updateClock() {
    const now = new Date();
    let hrs = String(now.getHours()).padStart(2, "0");
    let mins = String(now.getMinutes()).padStart(2, "0");
    let secs = String(now.getSeconds()).padStart(2, "0");
    clock.textContent = `${hrs}:${mins}:${secs}`;
}
updateClock();
setInterval(updateClock, 1000);