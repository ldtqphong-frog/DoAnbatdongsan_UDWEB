document.addEventListener("DOMContentLoaded", () => {

    const backgrounds = [
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1920",
        "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?q=80&w=1920",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1920",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1920",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1920"
    ];

    const heroBg = document.querySelector(".hero-bg");

    const randomImage =
        backgrounds[Math.floor(Math.random() * backgrounds.length)];

    heroBg.style.backgroundImage = `url('${randomImage}')`;

});