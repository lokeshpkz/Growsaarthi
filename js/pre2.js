let counter = 0;
  const counterElement = document.querySelector('.counter');
  const blackBlock = document.querySelector('.black-block');
  const preloader = document.querySelector('.preloader');
  const mainContent = document.querySelector('.hero');

  function animateCounter() {
    const tl = gsap.timeline();

    tl.to({}, {
      duration: 2,
      ease: "power2.inOut",
      onUpdate: function () {
        counter = Math.round(this.progress() * 100);
        counterElement.textContent = counter;
      }
    })
    .to(counterElement, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut",
      delay: .5
    });

    return tl;
  }

  function animateBlackBlock() {
    const tl = gsap.timeline();

    tl.to(blackBlock, {
      left: "0%",
      duration: 2,
      ease: "power4.inOut",
      onUpdate: function () {
        if (this.progress() > 0.65) {
          counterElement.style.color = "white";
        }
      },
    })
    .to(blackBlock, {
      left: "100%",
      duration: 2,
      ease: "power4.inOut",
      delay: 1
    });

    return tl;
  }

  function animateHeroContent() {
    gsap.timeline()
      .to(".hero", { opacity: 1, duration: 0.5 })
      .to(".heading h1", {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power4.out"
      }, "-=0.3")
      .to(".des p", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power4.out"
      }, "-=0.6")
      .to(".button .btn", {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power4.out"
      }, "-=0.5");
  }

  function startPreloader() {
    const masterTL = gsap.timeline({
      onComplete: function () {
        gsap.set(preloader, { display: "none" });
        gsap.set("body", { overflow: "auto" });
        animateHeroContent();
      }
    });

    masterTL.add(animateCounter(), 0);
    masterTL.add(animateBlackBlock(), 0);
  }

  window.addEventListener('load', () => {
    setTimeout(startPreloader, 500);
  });

  setTimeout(() => {
    if (document.readyState !== 'complete') {
      startPreloader();
    }
  }, 2000);