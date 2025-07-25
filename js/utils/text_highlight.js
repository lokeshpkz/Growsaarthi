gsap.registerPlugin(ScrollTrigger);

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
