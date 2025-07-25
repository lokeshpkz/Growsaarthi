
// --- smooth_scroll.js ---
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

// --- header.js ---
gsap.registerPlugin(ScrollTrigger);

  const header = document.querySelector("header");
  let lastScroll = window.scrollY;
  let isHidden = false;

  gsap.defaults({ ease: "power3.out", duration: 0.6 });

  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    if (currentScroll > lastScroll && !isHidden && currentScroll > 100) {
      // Scroll down
      gsap.to(header, { y: "-100%" });
      isHidden = true;
    } else if (currentScroll < lastScroll && isHidden) {
      // Scroll up
      gsap.to(header, { y: "0%" });
      isHidden = false;
    }

    lastScroll = currentScroll;
  });

// --- marquee.js ---
const marqueeAnimation = () => {
  const marquees = document.querySelectorAll(".marquee");

  marquees.forEach((marquee, index) => {
    const marqueeText = marquee.querySelector(".marquee-text");

    const containerWidth = marquee.offsetWidth;
    const textWidth = marqueeText.scrollWidth;

    // Calculate movement (you can tweak multiplier to control speed/distance)
    const moveDistance = (textWidth - containerWidth) * -0.5;

    // Optional: stagger speed slightly per index
    const scrubValues = [1.05, 0.7, 0.5]; // You can adjust these
    const scrub = scrubValues[index] || 0.5;

    // Reset initial position
    gsap.set(marqueeText, { x: "10%" });

    // Animate on scroll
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
};

// On load
window.addEventListener("load", marqueeAnimation);

// Refresh on resize
window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});



document.querySelectorAll(".review-card").forEach((card, index) => {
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

// --- process_indicator.js ---
document.addEventListener('DOMContentLoaded', function () {
    const processSteps = document.querySelectorAll('.process-step');

    processSteps.forEach((step) => {
        const activeBullet = step.querySelector('.process-bullet-active');
        const inactiveBullet = step.querySelector('.process-bullet-inactive');
        const progressBar = step.querySelector('.process-bar-filled');

        // Initial states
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
                    scale: 1,
                    opacity: 1,
                    duration: 0.1,
                    ease: "elastic.out(1, 0.5)",
                    overwrite: true
                });

                gsap.to(inactiveBullet, {
                    scale: 0,
                    opacity: 0,
                    duration: 0.2,
                    ease: "power3.in",
                    overwrite: true
                });

                gsap.to(progressBar, {
                    scaleY: 1,
                    duration: 1,
                    ease: "power3.out",
                    delay: 0.3,
                    overwrite: true
                });

                
            },

            onLeave: () => {
                progressBar.style.transformOrigin = "bottom";

                gsap.to(progressBar, {
                    scaleY: 0,
                    duration: 0.6,
                    ease: "power3.in",
                    delay: 0.1,
                    overwrite: true
                });

                gsap.to(activeBullet, {
                    scale: 0,
                    opacity: 0,
                    duration: 0.1,
                    ease: "power3.in",
                    overwrite: true
                });

                gsap.to(inactiveBullet, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.6,
                    ease: "back.out(1.2)",
                    overwrite: true
                });

              
            },

            onEnterBack: () => {
                progressBar.style.transformOrigin = "bottom";

                gsap.to(activeBullet, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.1,
                    ease: "back.out(1.5)",
                    overwrite: true
                });

                gsap.to(inactiveBullet, {
                    scale: 0,
                    opacity: 0,
                    duration: 0.4,
                    ease: "power3.in",
                    overwrite: true
                });

                gsap.to(progressBar, {
                    scaleY: 1,
                    duration: 1,
                    ease: "power3.out",
                    delay: 0.2,
                    overwrite: true
                });

              
            },

            onLeaveBack: () => {
                progressBar.style.transformOrigin = "top";

                gsap.to(progressBar, {
                    scaleY: 0,
                    duration: 0.6,
                    ease: "power3.in",
                    overwrite: true
                });

                gsap.to(activeBullet, {
                    scale: 0,
                    opacity: 0,
                    duration: 0.4,
                    ease: "power3.in",
                    overwrite: true
                });

                gsap.to(inactiveBullet, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.5,
                    ease: "back.out(1.2)",
                    overwrite: true
                });
            }
        });
    });

    ScrollTrigger.refresh();
});

// --- team.js ---
const imageWrapper = document.querySelector(".image-wrapper")
const imageSlider = document.querySelector(".image-slider")

// Mouse tracking variables for smooth effects
let mouseSpeed = 0
let prevMouseX = 0
let currentBrightness = 1
let currentRotation = 0

gsap.utils.toArray(".projects").forEach(el => {
    // mouse enter
    el.addEventListener("mouseenter", (e) => {
        gsap.to(imageWrapper, { 
            duration: 0.4, 
            opacity: 1 
        })
    });
    
    el.addEventListener("mouseleave", (e) => {
        gsap.to(imageWrapper, { 
            opacity: 0, 
            duration: 0.4 
        })
        // Reset effects smoothly
        gsap.to(imageSlider, { 
            filter: "brightness(1)", 
            duration: 0.6,
            ease: "power2.out"
        })
        gsap.to(imageWrapper, { 
            rotation: 0, 
            duration: 0.6,
            ease: "power2.out"
        })
    });
    
    // get number of projects
    const projectNumber = imageSlider.children.length
    const n = 100 / projectNumber
    
    el.addEventListener("mousemove", (e) => {
        const indexNumber = e.srcElement.dataset.indexNumber         
        gsap.to(imageSlider, { 
            y: -(n * indexNumber) + "%", 
            duration: 0.5 
        })
    });
})

gsap.utils.toArray(".projects > .project").forEach(el => {
    el.addEventListener("mouseenter", (e) => {
        gsap.to(el, { color: "#61605eee" })
        gsap.to(el.children[0], { x: -10 })
        gsap.to(el.children[1], { x: 10 })
    });
    
    el.addEventListener("mouseleave", (e) => {
        gsap.to(el, { color: "#4A4947" })
        gsap.to(el.children[0], { x: 0 })
        gsap.to(el.children[1], { x: 0 })
    });
})

// Enhanced mouse movement with smooth effects
document.addEventListener("mousemove", (e) => {
    // Move image wrapper
    gsap.to(imageWrapper, { 
        left: e.clientX, 
        top: e.clientY,
        duration: 0.1,
        ease: "none"
    })
    
    // Calculate horizontal movement speed for effects
    const deltaX = e.clientX - prevMouseX
    mouseSpeed = Math.abs(deltaX)
    
    // Update previous position
    prevMouseX = e.clientX
});

// Smooth animation loop for brightness and rotation
function updateEffects() {
    // Target brightness based on mouse speed (1 to 2.5)
    const targetBrightness = Math.min(1 + (mouseSpeed * 0.15), 2.5)
    
    // Target rotation based on horizontal movement (-12 to 12 degrees)
    const targetRotation = Math.max(-12, Math.min(12, (prevMouseX - window.innerWidth/2) * 0.02))
    
    // Smooth interpolation
    currentBrightness += (targetBrightness - currentBrightness) * 0.1
    currentRotation += (targetRotation - currentRotation) * 0.08
    
    // Apply effects
    gsap.set(imageSlider, {
        filter: `brightness(${currentBrightness})`
    })
    
    gsap.set(imageWrapper, {
        rotation: currentRotation
    })
    
    // Decay mouse speed gradually
    mouseSpeed *= 0.9
    
    requestAnimationFrame(updateEffects)
}

// Start the animation loop
updateEffects()

// --- text_highlight.js ---
// Utility: Convert hex to RGB
function hexToRgb(hex) {
    const bigint = parseInt(hex.replace("#", ""), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return [r, g, b];
}

// Utility: Interpolate between two RGB values
function interpolateRgb(startRgb, endRgb, progress) {
    const r = gsap.utils.interpolate(startRgb[0], endRgb[0], progress);
    const g = gsap.utils.interpolate(startRgb[1], endRgb[1], progress);
    const b = gsap.utils.interpolate(startRgb[2], endRgb[2], progress);
    return `rgb(${r}, ${g}, ${b})`;
}

const splitTypes = document.querySelectorAll(".reveal-type");

splitTypes.forEach((charElem) => {
    const bg = "#D3D3D3";
    const fg = "#303030";

    const bgRgb = hexToRgb(bg);
    const fgRgb = hexToRgb(fg);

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
});
