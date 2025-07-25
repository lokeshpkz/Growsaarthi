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
  