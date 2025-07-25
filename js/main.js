
gsap.registerPlugin(CustomEase); // Register the CustomEase plugin
CustomEase.create("hop", "0.9, 0, 0.1, 1"); // Define a custom ease "hop"

document.addEventListener("DOMContentLoaded", () => {
    // Create a GSAP timeline
    const tl = gsap.timeline({
        delay: 0.3, // Initial delay before the timeline starts
        defaults: {
            ease: "hop", // Default ease for animations in this timeline
        },
    });

    // Select all elements with the class 'count'
    const counts = document.querySelectorAll(".count");

    // Loop through each count element to animate its digits
    counts.forEach((count, index) => {
        // Select all <h1> elements within .digit inside the current .count
        const digits = count.querySelectorAll(".digit h1");

        // Animate the digits within each count
        tl.to(
            digits,
            {
                y: "0%", // Animate the translateY property to 0% (move into view)
                duration: 1, // Duration of the animation for each digit
                stagger: 0.075, // Stagger the animation of each digit
            },
            index * 1 // Start each 'count' animation with a delay based on its index
        );
        if (index < counts.length) {
            tl.to(
                digits,
                {
                    y: "-100%", // Animate the translateY property to -100% (move out of view, upwards)
                    duration: 1, // Duration of the animation
                    stagger: 0.075, // Stagger the animation of each digit
                },
                index * 1 + 1 // Start each 'count' animation with a delay based on its index plus 1
            );
        }
    });

    tl.to('.spinner', {
        opacity: 0,
        duration: 0.3,
    })
    tl.to('.word h1', {
        y: "0%",
        duration: 1,
    },
        "<"
    );

    tl.to('.divider', {
        scaleY: "100%",
        duration: 1,
        onComplete: () =>
            gsap.to('.divider', { opacity: 0, duration: 0.4, delay: 0.3 }),
    })

    tl.to("#word-1 h1", {
        y: "100%", // Animates the y-position to 100% (moves downwards)
        duration: 1, // Duration of the animation
        delay: 0.3, // Delay before this animation starts
    });

    tl.to(
        "#word-2 h1",
        {
            y: "-100%", // Animates the y-position to -100% (moves upwards)
            duration: 1, // Duration of the animation
        },
        "<" // Starts this animation at the same time as the previous one
    );

    tl.to(".block", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)", // Animates the clip-path to shrink the blocks from bottom
        duration: 1, // Duration of the animation
        stagger: 0.1, // Stagger the animation of multiple blocks
        delay: 0.75, // Delay before this animation starts
        onStart: () => gsap.to(".hero-img", { scale: 1, duration: 2, ease: "hop" }), // On start, scale the hero image
    });


});
