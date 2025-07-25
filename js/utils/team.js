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