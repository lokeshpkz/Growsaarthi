gsap.registerPlugin(ScrollTrigger);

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

gsap.registerPlugin(ScrollTrigger);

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
