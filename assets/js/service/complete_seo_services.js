gsap.registerPlugin(ScrollTrigger), document.addEventListener("DOMContentLoaded", function () {
    gsap.timeline({
        repeat: -1,
        repeatDelay: 10,
        ease: "ease"
    }).from(".page1 .text-container .services_text", {
        opacity: 0,
        duration: .6,
        x: -50
    }, "<").from(".page1 .text-container h1", {
        opacity: 0,
        duration: .6,
        x: -50
    }, "<+0.2").from(".page1 .text-container p.description", {
        opacity: 0,
        duration: .6,
        x: -50
    }, "<+0.2").from(".page1 .text-container .button-container ", {
        opacity: 0,
        duration: .6,
        x: -50
    }, "<+0.1")

    // GSAP for Running Numbers
  const animateNumbers = (element) => {
    const target = +element.dataset.target;
    gsap.fromTo(
      element,
      { innerText: 0 },
      {
        innerText: target,
        duration: 2,
        ease: "power1.out",
        snap: { innerText: 1 },
        onUpdate: function () {
          element.textContent = Math.ceil(this.targets()[0].innerText);
        },
      }
    );
  };

  // Intersection Observer to trigger number animations when in view
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const numberElement = entry.target.querySelector(".page1 .number");
          if (numberElement && !numberElement.classList.contains("animated")) {
            animateNumbers(numberElement);
            numberElement.classList.add("animated");
          }
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll(".card").forEach((card) => {
    observer.observe(card);
  });

  // Bubble Animation
  gsap.to(".bubble", {
    y: () => gsap.utils.random(-20, 20),
    x: () => gsap.utils.random(-20, 20),
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    duration: () => gsap.utils.random(2, 5),
  });

  // Hover Animation for Cards
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, { scale: 1.05, duration: 0.3, ease: "power1.out" });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, { scale: 1, duration: 0.3, ease: "power1.out" });
    });
  });

  function animateLikes(start, end, duration) {
    const element = document.getElementById("likes-count");
    const increment = (end - start) / (duration / 10);

    let current = start;
    const interval = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(interval);
        }
        element.textContent = formatNumber(Math.floor(current));
    }, 10);
}

function formatNumber(number) {
    return number >= 1000 ? (number / 1000).toFixed(1) + "K" : number;
}

// Intersection Observer to trigger animation
const likesElement = document.getElementById("likes-count");
const likeobserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateLikes(0, 398000, 2000);
                observer.unobserve(likesElement); // Stop observing once animated
            }
        });
    },
    { threshold: 0.5 } // Trigger when 50% of the element is visible
);

likeobserver.observe(likesElement);


    let count = 0;
    const circleWrap = document.querySelector('.circle-wrap');
    const trigger = document.querySelector('.trigger');

    if (circleWrap && trigger) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        trigger.classList.add('animate');
                        if (count === 0) {
                            animatePercentages(80); // Call your animation function
                            count = 1; // Ensure it runs only once
                        }
                    } else {
                        trigger.classList.remove('animate');
                    }
                });
            },
            {
                threshold: 0.5, // Trigger when 50% of the element is visible
            }
        );

        observer.observe(circleWrap); // Observe the `circleWrap` element
    }
    function animatePercentages(targetPercentage) {
        const percentageElement = document.querySelector('.circle-wrap .percentage');
        const fillElement = document.querySelector('.fill');

        let currentPercentage = 0;
        const animationInterval = setInterval(() => {
            if (currentPercentage >= targetPercentage) {
                clearInterval(animationInterval);
            } else {
                currentPercentage++;
                percentageElement.textContent = `${currentPercentage}%`;
                fillElement.style.transform = `rotate(${(currentPercentage / 100) * 180}deg)`;
            }
        }, 35);
    }


    document.querySelector('.page8 .blog-container').addEventListener('wheel', function(e) {
        if (e.deltaY !== 0) {
            this.scrollLeft += e.deltaY; // Scroll horizontally based on vertical wheel movement
            e.preventDefault();
        }
    });

    const blogContainer = document.querySelector('.page8 .blog-container');
    let isMouseDown = false;
    let startX;
    let scrollLeft;

    blogContainer.addEventListener('mousedown', (e) => {
        isMouseDown = true;
        startX = e.pageX - blogContainer.offsetLeft;
        scrollLeft = blogContainer.scrollLeft;
    });

    blogContainer.addEventListener('mouseleave', () => {
        isMouseDown = false;
    });

    blogContainer.addEventListener('mouseup', () => {
        isMouseDown = false;
    });

    blogContainer.addEventListener('mousemove', (e) => {
        if (!isMouseDown) return;
        e.preventDefault();
        const x = e.pageX - blogContainer.offsetLeft;
        const walk = (x - startX) * 8; // Speed multiplier
        blogContainer.scrollLeft = scrollLeft - walk;
    });

// Select all left-content containers
const leftContents = document.querySelectorAll('.left-content');

// Loop through each container and set random positions for images
leftContents.forEach(container => {
    // Ensure the container is positioned relative
    container.style.position = 'relative';

    const images = container.querySelectorAll('img');
    images.forEach(img => {
        // Set the image to absolute position
        img.style.position = 'absolute';

        // Get the container's dimensions
        const containerWidth = container.offsetWidth;
        const containerHeight = container.offsetHeight;

        // Set the image's random position within the container bounds
        const randomX = Math.random() * 130 - 30; // Random X between -30% and 30%

        // Ensure Y position stays between 5% and 90%
        const randomY = Math.random() * (90 - 5) + 5; // Random Y between 5% and 90%

        // Adjust the position to ensure the image stays within the container
        img.style.left = `${randomX}%`;
        img.style.top = `${randomY}%`;

        // Optional: Set max width and height for images to avoid overflow
        img.style.maxWidth = "100%";
        img.style.maxHeight = "100%";
    });
});






    let question = document.querySelectorAll(".question");

    question.forEach(question => {
      question.addEventListener("click", event => {
        const active = document.querySelector(".question.active");
        if(active && active !== question ) {
          active.classList.toggle("active");
          active.nextElementSibling.style.maxHeight = 0;
        }
        question.classList.toggle("active");
        const answer = question.nextElementSibling;
        if(question.classList.contains("active")){
          answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
          answer.style.maxHeight = 0;
        }
      })
    })


    const faqButton = document.querySelector(".see-all-faq-button");
    const hiddenFaq = document.querySelectorAll(".hidden-faq");
    faqButton.addEventListener("click",()=>{
        hiddenFaq.forEach(faq=>{
            faq.classList.remove('hidden-faq');

        })
        faqButton.style.display='none';
    })



});
$(document).ready(function() {
    $("#review-slider").owlCarousel({
        items : 2,
        loop:true,
        autoPlay : true,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        navText: [
            '<img src="/assets/media/images/services/complete-seo-services/arrow-left.webp" alt="Previous">',
            '<img src="/assets/media/images/services/complete-seo-services/arrow-right.webp" alt="Next">'
        ],
        responsive: {
            0: {                 // For screens 0px and larger
                items: 1         // Show 1 item
            },
            600: {               // For screens 600px and larger
                items: 1         // Show 1 item
            },
            991: {               // For screens 991px and larger
                items: 2         // Show 2 items
            },
            1199: {              // For screens 1199px and larger
                items: 2         // Show 2 items
            }
        }

    });

});

// Pricing table - mobile only slider
var init = false;
var pricingCardSwiper;

function swiperCard() {
  if (window.innerWidth <= 991) {
    if (!init) {
      init = true;
      pricingCardSwiper = new Swiper("#pricingTableSlider", {
        slidesPerView: "auto",
        spaceBetween: 5,
        grabCursor: true,
        keyboard: true,
        autoHeight: false,
        initialSlide: 1, // Start from the second slide
        navigation: {
          nextEl: "#navBtnRight",
          prevEl: "#navBtnLeft",
        },
        on: {
          slideChange: function () {
            const activeIndex = this.activeIndex; // Get the active slide index
            const isBeginning = this.isBeginning; // Check if at the first slide
            const isEnd = this.isEnd; // Check if at the last slide
            const navBtnLeft = document.querySelector("#navBtnLeft");
            const navBtnRight = document.querySelector("#navBtnRight");
            const leftArrowPaths = navBtnLeft.querySelectorAll("path");
            const rightArrowPaths = navBtnRight.querySelectorAll("path");

            // Handle color changes for the second slide
            if (activeIndex === 1) {
              // Second slide active
              navBtnLeft.style.backgroundColor = "#fff";
              navBtnLeft.style.color = "#00115E";
              leftArrowPaths.forEach(path => path.setAttribute("stroke", "#00115E"));

              navBtnRight.style.backgroundColor = "#fff";
              navBtnRight.style.color = "#00115E";
              rightArrowPaths.forEach(path => path.setAttribute("stroke", "#00115E"));
            } else {
              // Other slides
              navBtnLeft.style.backgroundColor = "#00115E";
              navBtnLeft.style.color = "#fff";
              leftArrowPaths.forEach(path => path.setAttribute("stroke", "#fff"));

              navBtnRight.style.backgroundColor = "#00115E";
              navBtnRight.style.color = "#fff";
              rightArrowPaths.forEach(path => path.setAttribute("stroke", "#fff"));
            }

            // Handle disabling buttons at the ends
            if (isBeginning) {
              // Disable left button
              navBtnLeft.style.backgroundColor = "#e0e0e0";
              navBtnLeft.style.color = "#a0a0a0";
              leftArrowPaths.forEach(path => path.setAttribute("stroke", "#a0a0a0"));
              navBtnLeft.style.pointerEvents = "none"; // Disable interaction
            } else {
              // Enable left button
              navBtnLeft.style.pointerEvents = "auto";
            }

            if (isEnd) {
              // Disable right button
              navBtnRight.style.backgroundColor = "#e0e0e0";
              navBtnRight.style.color = "#a0a0a0";
              rightArrowPaths.forEach(path => path.setAttribute("stroke", "#a0a0a0"));
              navBtnRight.style.pointerEvents = "none"; // Disable interaction
            } else {
              // Enable right button
              navBtnRight.style.pointerEvents = "auto";
            }
          },
        },
      });
    }
  } else if (init) {
    pricingCardSwiper.destroy();
    init = false;
  }
}
swiperCard();
window.addEventListener("resize", swiperCard);

const titleWrap = document.querySelector('.pt__title__wrap');
const optionItems = document.querySelectorAll('.pt__item__wrap');

function syncScroll(e) {
    const scrollTop = e.target.scrollTop;
    if (e.target === titleWrap) {
        optionItems.forEach(item => item.scrollTop = scrollTop);
    } else {
        titleWrap.scrollTop = scrollTop;
    }
}

// Add event listeners for both feature and option sections
titleWrap.addEventListener('scroll', syncScroll);
optionItems.forEach(item => item.addEventListener('scroll', syncScroll));


document.addEventListener('DOMContentLoaded', () => {
    if (window.innerWidth <=991) { // Target mobile screens
        const items = document.querySelectorAll('.pt__item__wrap');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const item = entry.target;

                    // Apply swipe effect
                    item.style.transform = 'translateX(-80px)';
                    item.style.transition = 'transform 0.5s ease';

                    setTimeout(() => {
                        item.style.transform = 'translateX(0)'; // Return to the original position
                    }, 300);

                    // Stop observing after animation
                    observer.unobserve(item);
                }
            });
        }, { threshold: 0.8 }); // Trigger when 10% of the element is visible

        // Observe each item
        items.forEach(item => observer.observe(item));
    }
});







document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.services-cards .card');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate'); // Add the animation class
                }
            });
        },
        {
            threshold: 0.1, // Trigger animation when 10% of the element is visible
        }
    );

    cards.forEach((card) => observer.observe(card)); // Observe each card
},0.5);


document.addEventListener("DOMContentLoaded", function () {
    const animateCount = (element, target, duration) => {
        const startValue = 0;
        const increment = Math.ceil(target / (duration / 10)); // Calculate step increment
        let currentValue = startValue;

        const formatNumber = (value) => {
            if (value >= 1000000) {
                const formatted = (value / 1000000).toFixed(1);
                return formatted.endsWith('.0') ? `${parseInt(formatted, 10)}M` : `${formatted}M`;
            } else if (value >= 1000) {
                const formatted = (value / 1000).toFixed(1);
                return formatted.endsWith('.0') ? `${parseInt(formatted, 10)}K` : `${formatted}K`;
            } else {
                return value.toLocaleString(); // For small values
            }
        };

        const counter = setInterval(() => {
            currentValue += increment;

            if (currentValue >= target) {
                currentValue = target;
                clearInterval(counter);
            }

            element.textContent = formatNumber(currentValue);
        }, 10); // Update every 10ms
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const targetCount = parseInt(element.getAttribute("data-count"), 10);
                const animationDuration = 2000; // 2 seconds
                animateCount(element, targetCount, animationDuration);
                observer.unobserve(element); // Stop observing once animation has started
            }
        });
    };

    const observerOptions = {
        root: null, // Use the viewport as the root
        threshold: 0.1, // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all elements with the class "card-number"
    const cardNumberElements = document.querySelectorAll(".card-number");
    cardNumberElements.forEach(element => observer.observe(element));
});



document.addEventListener("DOMContentLoaded", function () {
    const animatePercentage = (element, percentage) => {
        let current = 0;
        const speed = Math.ceil(percentage / 50); // Adjust speed for smoother animation

        const interval = setInterval(() => {
            current += speed;
            if (current >= percentage) {
                element.textContent = `${percentage}%`;
                clearInterval(interval);
            } else {
                element.textContent = `${current}%`;
            }
        }, 20); // Update every 20ms
    };

    const observerCallback = (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const percentageElement = entry.target;
                const targetPercentage = parseInt(
                    percentageElement.getAttribute("data-percentage")
                );

                // Animate the percentage
                animatePercentage(percentageElement, targetPercentage);

                // Stop observing once the animation is triggered
                observer.unobserve(percentageElement);
            }
        });
    };

    const observerOptions = {
        root: null, // Use the viewport as the root
        threshold: 0.9, // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Select all percentage elements
    const percentageElements = document.querySelectorAll(".circle-percentage .percentage");
    percentageElements.forEach((element) => observer.observe(element));
});


const circularProgress = document.querySelectorAll(".circular-progress");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progressBar = entry.target;
        const progressValue = progressBar.querySelector(".percentage");
        const innerCircle = progressBar.querySelector(".inner-circle");
        let startValue = 0;
        const endValue = Number(progressBar.getAttribute("data-percentage"));
        const speed = 20;
        const progressColor = progressBar.getAttribute("data-progress-color");

        const progress = setInterval(() => {
          startValue++;
          progressValue.textContent = `${startValue}%`;
          progressValue.style.color = `${progressColor}`;
          innerCircle.style.backgroundColor = `${progressBar.getAttribute(
            "data-inner-circle-color"
          )}`;
          progressBar.style.background = `conic-gradient(${progressColor} ${
            startValue * 3.6
          }deg, ${progressBar.getAttribute("data-bg-color")} 0deg)`;
          if (startValue === endValue) {
            clearInterval(progress);
          }
        }, speed);

        // Disconnect observer once animation starts
        observer.unobserve(progressBar);
      }
    });
  },
  { threshold: 0.8 } // Trigger when 50% of the element is in view
);

// Observe each progress bar
circularProgress.forEach((progressBar) => observer.observe(progressBar));



const customProgressBars = document.querySelectorAll(".custom-circular-progress");

const customObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const progressBar = entry.target;
        const innerCircle = progressBar.querySelector(".custom-inner-circle");
        let currentValue = 0;
        const targetValue = Number(progressBar.getAttribute("data-percent"));
        const fillColor = progressBar.getAttribute("data-fill-color");
        const trackColor = progressBar.getAttribute("data-track-color");
        const innerColor = progressBar.getAttribute("data-inner-color");
        const speed = 20;

        // Adding delay for each progress bar
        setTimeout(() => {
          const progressAnimation = setInterval(() => {
            currentValue++;
            innerCircle.style.backgroundColor = `${innerColor}`;
            progressBar.style.background = `conic-gradient(${fillColor} ${
              currentValue * 3.6
            }deg, ${trackColor} 0deg)`;

            if (currentValue === targetValue) {
              clearInterval(progressAnimation);
            }
          }, speed);

          customObserver.unobserve(progressBar);
        }, index * 300); // Delay increases by 500ms for each progress bar
      }
    });
  },
  { threshold: 0.9 }
);

customProgressBars.forEach((progressBar) => customObserver.observe(progressBar));

window.addEventListener('scroll', () => {
    const bars = document.querySelectorAll('.bar');
    bars.forEach((bar) => {
      const percentage = bar.getAttribute('data-percentage');
      const barTop = bar.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (barTop < windowHeight - 50) {
        bar.style.height = percentage + '%';
      }
    });
  });
