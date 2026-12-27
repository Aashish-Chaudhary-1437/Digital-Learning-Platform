const track = document.querySelector(".resource-track");
const buttons = document.querySelectorAll(".anima");
const nextBtn = buttons[1];
const prevBtn = buttons[0];

if (!track || !nextBtn || !prevBtn) {
} else {

let index = 0;

function getCardWidth() {
    const card = document.querySelector(".resource-track a");
    const style = window.getComputedStyle(card);
    return card.offsetWidth + 
           parseInt(style.marginLeft) + 
           parseInt(style.marginRight);
}

function getVisibleCards() {
    const resourceWidth = document.querySelector(".resource").offsetWidth;
    return Math.floor(resourceWidth / getCardWidth());
}

function updateSlider() {
    track.style.transform = `translateX(-${index * getCardWidth()}px)`;
}

nextBtn.addEventListener("click", () => {
    const totalItems = track.children.length;
    const maxIndex = totalItems - getVisibleCards();

    if (index < maxIndex) {
        index++;
        updateSlider();
    }
});

prevBtn.addEventListener("click", () => {
    if (index > 0) {
        index--;
        updateSlider();
    }
});

window.addEventListener("resize", () => {
    const totalItems = track.children.length;
    const maxIndex = Math.max(0, totalItems - getVisibleCards());
    index = Math.min(index, maxIndex);
    updateSlider();
});
}