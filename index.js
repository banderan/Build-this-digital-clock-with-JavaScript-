setInterval(updateClock, 1000);

function updateClock() {
    const now = new Date();
    const godziny = now.getHours().toString().padStart(2, '0');
    const minuty = now.getMinutes().toString().padStart(2, '0');
    const sekundy = now.getSeconds().toString().padStart(2, '0');
    document.getElementById('clock').textContent = `${godziny}:${minuty}:${sekundy}`;
}