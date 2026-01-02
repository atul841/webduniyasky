let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let SliderDom = carouselDom.querySelector('.carousel .list');
let thumbnailBorderDom = document.querySelector('.carousel .thumbnail');
let dotsContainer = document.querySelector('.carousel .dots');

// Create dots dynamically based on the number of list items
function createDots() {
    dotsContainer.innerHTML = ''; // Clear existing dots
    let listItemsDom = [...SliderDom.querySelectorAll('.item')];
    listItemsDom.forEach((_, index) => {
        let dot = document.createElement('div');
        dot.classList.add('dot');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
}

// Function to update active dot based on the active list item
function updateActiveDot() {
    let activeItem = SliderDom.querySelector('.carousel .list .item.active');
    if (!activeItem) return;

    let numberElement = activeItem.querySelector('.number');
    if (!numberElement) return;

    let activeIndex = parseInt(numberElement.textContent.trim()) - 1; // Convert text to index (assuming it starts from 1)
    let dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach(dot => dot.classList.remove('active'));

    if (dots[activeIndex]) {
        dots[activeIndex].classList.add('active');
    }
}

let timeRunning = 3000;
let timeAutoNext = 7000;

// Auto-slide functionality
let runTimeOut;
let runNextAuto = setTimeout(() => {
    nextDom.click();
}, timeAutoNext);

nextDom.onclick = function () {
    showSlider('next');
};

prevDom.onclick = function () {
    showSlider('prev');
};

// Function to update active list and thumbnail based on image match
function updateActiveItem() {
    let items = document.querySelectorAll('.carousel .list .item');
    let thumbnails = document.querySelectorAll('.carousel .thumbnail .item');

    items.forEach(item => item.classList.remove('active'));
    thumbnails.forEach(thumbnail => thumbnail.classList.remove('active'));

    let firstItem = SliderDom.firstElementChild;
    let firstThumbnail = thumbnailBorderDom.firstElementChild;

    if (firstItem && firstThumbnail) {
        firstItem.classList.add('active');
        firstThumbnail.classList.add('active');
    }

    updateActiveDot();
}

createDots();
updateActiveItem();

// Function to handle next & previous slide logic
function showSlider(type) {
    let SliderItemsDom = SliderDom.querySelectorAll('.carousel .list .item');
    let thumbnailItemsDom = document.querySelectorAll('.carousel .thumbnail .item');

    if (type === 'next') {
        SliderDom.appendChild(SliderItemsDom[0]); // Move first slide to end
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]); // Move first thumbnail to end
        carouselDom.classList.add('next');
    } else {
        SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]); // Move last slide to front
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]); // Move last thumbnail to front
        carouselDom.classList.add('prev');
    }

    updateActiveItem();

    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => {
        nextDom.click();
    }, timeAutoNext);
}

// Make Thumbnails Clickable
let thumbnailItemsDom = [...thumbnailBorderDom.querySelectorAll('.item')];
thumbnailItemsDom.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => {
        let clickedImgSrc = thumbnail.querySelector('img').getAttribute('src');
        thumbnailItemsDom.forEach(item => item.classList.remove('active'));
        thumbnail.classList.add('active');

        let listItemsDom = [...SliderDom.querySelectorAll('.item')];
        let matchingListItem = listItemsDom.find(listItem =>
            listItem.querySelector('img').getAttribute('src') === clickedImgSrc
        );

        if (matchingListItem) {
            let currentIndex = [...SliderDom.children].indexOf(matchingListItem);
            goToSlide(currentIndex);
        }
    });
});

// Function to go to a specific slide
function goToSlide(index) {
    let currentActiveIndex = [...SliderDom.children].indexOf(SliderDom.firstElementChild);
    if (index === currentActiveIndex) return;

    let direction = index > currentActiveIndex ? 'next' : 'prev';
    let steps = Math.abs(index - currentActiveIndex);

    for (let i = 0; i < steps; i++) {
        showSlider(direction);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Animate heading text
    tl.from(".hero-heading", {
        opacity: 0,
        y: 50,
        scale:0.5,
        duration: 1.3,
        ease: "power3.out"
    });

    // Animate hire button
    tl.from(".hire-us-btn", {
        scale: 0.5,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.7)"
    }, "-=0.5"); // Overlap the animations slightly for a smoother effect


});
