// ===== COMBINED ANIMATIONS.JS - All in One =====
// All GSAP animations and smooth scroll in single file

// ✅ 1. Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

// ✅ 2. GSAP Defaults
gsap.defaults({ ease: "power3.out", duration: 0.6 });

// ✅ 3. Lenis Smooth Scroll Setup
const lenis = new Lenis({
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    direction: "vertical",
    gestureDirection: "vertical",
    smoothTouch: true,
    touchMultiplier: 2,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Update ScrollTrigger on Lenis scroll
lenis.on('scroll', ScrollTrigger.update);

// ✅ 4. Utility Functions
const selectAll = (e) => document.querySelectorAll(e);
const select = (e) => document.querySelector(e);

function hexToRgb(hex) {
    const bigint = parseInt(hex.replace("#", ""), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return [r, g, b];
}

function interpolateRgb(startRgb, endRgb, progress) {
    const r = gsap.utils.interpolate(startRgb[0], endRgb[0], progress);
    const g = gsap.utils.interpolate(startRgb[1], endRgb[1], progress);
    const b = gsap.utils.interpolate(startRgb[2], endRgb[2], progress);
    return `rgb(${r}, ${g}, ${b})`;
}

// ===== REVIEWS ANIMATION =====
function initReviewsAnimation() {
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
                    scrub: 1.5,
                }
            }
        );
    });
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
}

// ===== SHOWCASE ANIMATION =====
function initShowcaseAnimation() {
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
            }
        });
    });
}

// ===== TEAM ANIMATION =====
function initTeamAnimation() {
    const imageWrapper = select(".image-wrapper");
    const imageSlider = select(".image-slider");

    if (!imageWrapper || !imageSlider) return;

    let mouseSpeed = 0;
    let prevMouseX = 0;
    let currentBrightness = 1;
    let currentRotation = 0;

    gsap.utils.toArray(".projects").forEach(el => {
        el.addEventListener("mouseenter", (e) => {
            gsap.to(imageWrapper, {
                duration: 0.4,
                opacity: 1
            });
        });

        el.addEventListener("mouseleave", (e) => {
            gsap.to(imageWrapper, {
                opacity: 0,
                duration: 0.4
            });
            gsap.to(imageSlider, {
                filter: "brightness(1)",
                duration: 0.6,
                ease: "power2.out"
            });
            gsap.to(imageWrapper, {
                rotation: 0,
                duration: 0.6,
                ease: "power2.out"
            });
        });

        const projectNumber = imageSlider.children.length;
        const n = 100 / projectNumber;

        el.addEventListener("mousemove", (e) => {
            const indexNumber = e.srcElement.dataset.indexNumber;
            gsap.to(imageSlider, {
                y: -(n * indexNumber) + "%",
                duration: 0.5
            });
        });
    });

    gsap.utils.toArray(".projects > .project").forEach(el => {
        el.addEventListener("mouseenter", (e) => {
            gsap.to(el, { color: "#61605eee" });
            gsap.to(el.children[0], { x: -10 });
            gsap.to(el.children[1], { x: 10 });
        });

        el.addEventListener("mouseleave", (e) => {
            gsap.to(el, { color: "#4A4947" });
            gsap.to(el.children[0], { x: 0 });
            gsap.to(el.children[1], { x: 0 });
        });
    });

    document.addEventListener("mousemove", (e) => {
        gsap.to(imageWrapper, {
            left: e.clientX,
            top: e.clientY,
            duration: 0.1,
            ease: "none"
        });

        const deltaX = e.clientX - prevMouseX;
        mouseSpeed = Math.abs(deltaX);
        prevMouseX = e.clientX;
    });

    function updateEffects() {
        const targetBrightness = Math.min(1 + (mouseSpeed * 0.15), 2.5);
        const targetRotation = Math.max(-12, Math.min(12, (prevMouseX - window.innerWidth / 2) * 0.02));

        currentBrightness += (targetBrightness - currentBrightness) * 0.1;
        currentRotation += (targetRotation - currentRotation) * 0.08;

        gsap.set(imageSlider, {
            filter: `brightness(${currentBrightness})`
        });

        gsap.set(imageWrapper, {
            rotation: currentRotation
        });

        mouseSpeed *= 0.9;
        requestAnimationFrame(updateEffects);
    }

    updateEffects();
}

// ===== TEXT HIGHLIGHT ANIMATION =====
function initTextHighlightAnimation() {
    const splitTypes = selectAll(".reveal-type");

    splitTypes.forEach((charElem) => {
        const bg = "#D3D3D3";
        const fg = "#303030";

        const bgRgb = hexToRgb(bg);
        const fgRgb = hexToRgb(fg);

        // Check if SplitType exists
        if (typeof SplitType !== 'undefined') {
            const split = new SplitType(charElem, { types: "chars" });

            split.chars.forEach((char) => {
                ScrollTrigger.create({
                    trigger: char,
                    start: "top 90%",
                    end: "top 40%",
                    scrub: true,
                    markers: false,
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const color = interpolateRgb(bgRgb, fgRgb, progress);
                        char.style.color = color;
                    }
                });
            });
        }
    });
}

// ===== HEADER ANIMATION =====
function initHeaderAnimation() {
    const header = select("header");

    if (!header) return;

    let lastScroll = window.scrollY;
    let isHidden = false;

    window.addEventListener("scroll", () => {
        const currentScroll = window.scrollY;

        if (currentScroll > lastScroll && !isHidden && currentScroll > 100) {
            gsap.to(header, { y: "-100%" });
            isHidden = true;
        } else if (currentScroll < lastScroll && isHidden) {
            gsap.to(header, { y: "0%" });
            isHidden = false;
        }

        lastScroll = currentScroll;
    });
}

// ===== MARQUEE ANIMATION =====
function initMarqueeAnimation() {
    const marquees = selectAll(".marquee");

    marquees.forEach((marquee, index) => {
        const marqueeText = marquee.querySelector(".marquee-text");
        if (!marqueeText) return;

        const containerWidth = marquee.offsetWidth;
        const textWidth = marqueeText.scrollWidth;
        const moveDistance = (textWidth - containerWidth) * -0.5;
        const scrubValues = [1.05, 0.7, 0.5];
        const scrub = scrubValues[index] || 0.5;

        gsap.set(marqueeText, { x: "10%" });

        gsap.fromTo(
            marqueeText,
            { x: "0%" },
            {
                x: `${moveDistance}px`,
                ease: "none",
                scrollTrigger: {
                    trigger: marquee,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: scrub,
                    invalidateOnRefresh: true
                }
            }
        );
    });

    // Review card animations
    selectAll(".review-card").forEach((card, index) => {
        gsap.from(card, {
            opacity: 0,
            y: 100,
            rotateX: 10,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: card,
                start: "top 80%",
                toggleActions: "play none none reverse",
            }
        });
    });
}

// ===== PROCESS INDICATOR ANIMATION =====
function initProcessIndicatorAnimation() {
    const processSteps = selectAll('.process-step');

    processSteps.forEach((step) => {
        const activeBullet = step.querySelector('.process-bullet-active');
        const inactiveBullet = step.querySelector('.process-bullet-inactive');
        const progressBar = step.querySelector('.process-bar-filled');

        if (!activeBullet || !inactiveBullet || !progressBar) return;

        gsap.set(progressBar, { scaleY: 0, transformOrigin: "top" });
        gsap.set(activeBullet, { scale: 0, opacity: 0 });
        gsap.set(inactiveBullet, { scale: 1, opacity: 1 });

        ScrollTrigger.create({
            trigger: step,
            start: "top center",
            end: "bottom center",
            toggleActions: "play reverse play reverse",

            onEnter: () => {
                progressBar.style.transformOrigin = "top";
                gsap.to(activeBullet, {
                    scale: 1, opacity: 1, duration: 0.1,
                    ease: "elastic.out(1, 0.5)", overwrite: true
                });
                gsap.to(inactiveBullet, {
                    scale: 0, opacity: 0, duration: 0.2,
                    ease: "power3.in", overwrite: true
                });
                gsap.to(progressBar, {
                    scaleY: 1, duration: 1, ease: "power3.out",
                    delay: 0.3, overwrite: true
                });
            },

            onLeave: () => {
                progressBar.style.transformOrigin = "bottom";
                gsap.to(progressBar, {
                    scaleY: 0, duration: 0.6, ease: "power3.in",
                    delay: 0.1, overwrite: true
                });
                gsap.to(activeBullet, {
                    scale: 0, opacity: 0, duration: 0.1,
                    ease: "power3.in", overwrite: true
                });
                gsap.to(inactiveBullet, {
                    scale: 1, opacity: 1, duration: 0.6,
                    ease: "back.out(1.2)", overwrite: true
                });
            },

            onEnterBack: () => {
                progressBar.style.transformOrigin = "bottom";
                gsap.to(activeBullet, {
                    scale: 1, opacity: 1, duration: 0.1,
                    ease: "back.out(1.5)", overwrite: true
                });
                gsap.to(inactiveBullet, {
                    scale: 0, opacity: 0, duration: 0.4,
                    ease: "power3.in", overwrite: true
                });
                gsap.to(progressBar, {
                    scaleY: 1, duration: 1, ease: "power3.out",
                    delay: 0.2, overwrite: true
                });
            },

            onLeaveBack: () => {
                progressBar.style.transformOrigin = "top";
                gsap.to(progressBar, {
                    scaleY: 0, duration: 0.6,
                    ease: "power3.in", overwrite: true
                });
                gsap.to(activeBullet, {
                    scale: 0, opacity: 0, duration: 0.4,
                    ease: "power3.in", overwrite: true
                });
                gsap.to(inactiveBullet, {
                    scale: 1, opacity: 1, duration: 0.5,
                    ease: "back.out(1.2)", overwrite: true
                });
            }
        });
    });
}

// ===== INITIALIZE ALL ANIMATIONS =====
function initAllAnimations() {
    initReviewsAnimation();
    initShowcaseAnimation();
    initTeamAnimation();
    initTextHighlightAnimation();
    initHeaderAnimation();
    initMarqueeAnimation();
    initProcessIndicatorAnimation();

    // Refresh ScrollTrigger after all animations are set
    ScrollTrigger.refresh();
}

// ===== DOM READY & WINDOW LOAD =====
document.addEventListener('DOMContentLoaded', initAllAnimations);

window.addEventListener("load", () => {
    initMarqueeAnimation(); // Re-init marquee for proper sizing
    ScrollTrigger.refresh();
});

window.addEventListener("resize", () => {
    ScrollTrigger.refresh();
});

console.log("🎉 All animations loaded successfully!");