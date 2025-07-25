gsap.registerPlugin(ScrollTrigger);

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
