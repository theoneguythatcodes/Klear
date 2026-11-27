// Placeholder - la lógica del editor se implementará después
console.log('Klear Animation Editor — Frontend listo');

// Dibujar curva de easing básica (placeholder visual)
const canvas = document.getElementById('easing-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    function drawEasingCurve() {
        ctx.clearRect(0, 0, w, h);

        // Grid
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
            const x = (w / 4) * i;
            const y = (h / 4) * i;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Curve (ease-in-out approx)
        ctx.beginPath();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.moveTo(0, h);

        for (let t = 0; t <= 1; t += 0.02) {
            // Simple ease-in-out
            const eased = t < 0.5
                ? 2 * t * t
                : 1 - Math.pow(-2 * t + 2, 2) / 2;
            const x = t * w;
            const y = h - (eased * h);
            ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Control points
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(w * 0.25, h * 0.75, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w * 0.75, h * 0.25, 5, 0, Math.PI * 2);
        ctx.fill();
    }

    drawEasingCurve();
}

// Tool selection
document.querySelectorAll('.tool').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tool').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Easing preset selection
document.querySelectorAll('.easing-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.easing-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});