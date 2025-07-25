// create a new instance of Lenis
const nexx = new Lenis({
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    direction: "vertical",
    gestureDirection: "vertical",
    smoothTouch: true, // touch smooth for mobile
    touchMultiplier: 2,
});

function raf(time) {
    nexx.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);