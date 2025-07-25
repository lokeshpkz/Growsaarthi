const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ✅ 2. Update ScrollTrigger on Lenis scroll
lenis.on('scroll', ScrollTrigger.update);

// ✅ 3. Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

// ✅ 4. Animate each .row with scroll speed effect
gsap.utils.toArray('.reviews .row').forEach((row, i) => {
    gsap.fromTo(row,
        { y: 100, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: row,
                start: "top 90%",
                end: "top 50%",
                scrub: 1.5, // ⬅️ Slow scroll speed effect
            }
        }
    );
});
