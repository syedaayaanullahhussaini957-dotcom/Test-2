// --- CONFIGURATION ---
const BIRTH_DATE = new Date(2007, 5, 4, 0, 0, 0); // ✅ June = 5

const startBtn = document.getElementById('startBtn');
const gardenCanvas = document.getElementById('garden');
const ctx = gardenCanvas.getContext('2d');

startBtn.onclick = function () {
    document.getElementById('clickMe').style.display = 'none';
    document.getElementById('content').style.display = 'block';

    gardenCanvas.width = 670;
    gardenCanvas.height = 625;

    startHeartAnimation();
    updateTimer(); // run immediately
    setInterval(updateTimer, 1000); // live update
};

function updateTimer() {
    const now = new Date();
    let diff = now - BIRTH_DATE;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff %= (1000 * 60 * 60 * 24);

    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff %= (1000 * 60 * 60);

    const minutes = Math.floor(diff / (1000 * 60));

    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours;
    document.getElementById('minutes').innerText = minutes;
}

// ❤️ HEART ANIMATION
function startHeartAnimation() {
    let petals = [];
    const heartPoints = [];

    for (let i = 10; i < 30; i += 0.2) {
        let t = i / Math.PI;
        let x = 16 * Math.pow(Math.sin(t), 3);
        let y =
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t);

        heartPoints.push([x * 15 + 335, -y * 15 + 280]);
    }

    function draw() {
        if (petals.length < 300) {
            const point = heartPoints[Math.floor(Math.random() * heartPoints.length)];
            petals.push({
                x: point[0],
                y: point[1],
                r: Math.random() * 2 + 1,
                c: `rgb(255, ${Math.floor(Math.random() * 100 + 50)}, ${Math.floor(Math.random() * 120 + 100)})`,
                grow: 0
            });
        }

        ctx.clearRect(0, 0, gardenCanvas.width, gardenCanvas.height);
        petals.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = p.c;
            if (p.grow < 5) p.grow += 0.1;
            ctx.arc(p.x, p.y, p.grow, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(draw);
    }

    draw();
}
    