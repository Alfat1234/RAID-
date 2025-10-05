 HEAD
// Animasi sederhana untuk fade-in
document.addEventListener("DOMContentLoaded", () => {
  document.body.style.opacity = 0;
  setTimeout(() => {
    document.body.style.transition = "opacity 1s ease";
    document.body.style.opacity = 1;
  }, 100);
});
// Efek background dengan cahaya bergerak
const light = document.createElement("div");
light.style.position = "fixed";
light.style.top = 0;
light.style.left = 0;
light.style.width = "100vw";
light.style.height = "100vh";
light.style.pointerEvents = "none";
light.style.zIndex = 0;
light.style.background = "radial-gradient(circle at 0% 50%, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 60%)";
document.body.prepend(light);

let t = 0;
function animateLight() {
    t += 0.01;
    const x = 50 + 40 * Math.sin(t); // bergerak dari 10% ke 90%
    const y = 50 + 30 * Math.cos(t / 2); // bergerak dari 20% ke 80%
    light.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 60%)`;
    requestAnimationFrame(animateLight);
}

animateLight();