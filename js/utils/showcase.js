gsap.registerPlugin(ScrollTrigger);

const selectAll = (e) => document.querySelectorAll(e);
const tracks = selectAll(".sticky-element");

tracks.forEach((track) => {
    const trackWrapper = track.querySelectorAll(".track");

    const getTrackWidth = () => {
        let width = 0;
        trackWrapper.forEach(el => width += el.offsetWidth);
        return width;
    };

    gsap.to(trackWrapper, {
        x: () => -getTrackWidth() + window.innerWidth,
        scrollTrigger: {
            trigger: track,
            pin: true,
            scrub: 2,
            start: "center center",
            end: () => "+=" + (track.scrollWidth - window.innerWidth),
            invalidateOnRefresh: true,
            //   markers: true
        }
    });
});

// Smooth Scroll (Lenis)
const lenis = new Lenis({
    duration: 2,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    end: "center center",
    smoothTouch: true, // touch smooth for mobile
    touchMultiplier: 2,
    //   markers: true
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
