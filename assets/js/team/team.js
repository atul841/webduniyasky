document.addEventListener('DOMContentLoaded', function() {
    gsap.registerPlugin(ScrollTrigger);

    // Page 1 Animations
    const page1Animations = () => {
        gsap.utils.toArray(['.img-arrow-container', '.meet-our-team-text', '.dashed-lines',
            '.our-team-para'
        ]).forEach((element, i) => {
            const config = {
                scrollTrigger: {
                    trigger: ".page1",
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            };

            switch (element.classList.value) {
                case 'img-arrow-container':
                    gsap.from(element, {
                        ...config,
                        x: -50
                    });
                    break;
                case 'meet-our-team-text':
                    gsap.from(element, {
                        ...config,
                        scrollTrigger: {
                            ...config.scrollTrigger,
                            start: "top 70%"
                        },
                        y: 50,
                        duration: 1.2,
                        ease: "power4.out"
                    });
                    break;
                case 'dashed-lines':
                    gsap.from(element, {
                        ...config,
                        scrollTrigger: {
                            ...config.scrollTrigger,
                            start: "top 65%"
                        },
                        scaleX: 0,
                        ease: "expo.out"
                    });
                    break;
                case 'our-team-para':
                    gsap.from(element, {
                        ...config,
                        scrollTrigger: {
                            ...config.scrollTrigger,
                            start: "top 60%"
                        },
                        y: 30,
                        delay: 0.3
                    });
                    break;
            }
        });
    };

    // Page 2 Animations
    const page2Animations = () => {
        // Founder Section
        gsap.from('.founder-text', {
            scrollTrigger: {
                trigger: '.page2',
                start: 'top center',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            x: '-100%',
            duration: 1,
            ease: 'power4.out'
        });

        // Founder Details
        gsap.from('.founder-details-container .img-container', {
            scrollTrigger: {
                trigger: '.founder-details-container',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            x: -100,
            opacity: 0,
            duration: 1.2,
            delay: 0.3,
            ease: 'expo.out'
        });

        gsap.from('.founder-details-container .details-container', {
            scrollTrigger: {
                trigger: '.founder-details-container',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            x: 100,
            opacity: 0,
            duration: 1.2,
            delay: 0.5,
            ease: 'expo.out'
        });

        // Co-founder Section
        gsap.from('.co-founder-text', {
            scrollTrigger: {
                trigger: '.cfd',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            x: '100%',
            duration: 1,
            ease: 'power4.out'
        });

        gsap.from('.cfd .img-container', {
            scrollTrigger: {
                trigger: '.cfd',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            x: 100,
            opacity: 0,
            duration: 1.2,
            delay: 0.3,
            ease: 'expo.out'
        });

        gsap.from('.cfd .details-container', {
            scrollTrigger: {
                trigger: '.cfd',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            x: -100,
            opacity: 0,
            duration: 1.2,
            delay: 0.5,
            ease: 'expo.out'
        });

        // Text Paragraphs
        gsap.from('.description-container p', {
            scrollTrigger: {
                trigger: '.description-container',
                start: 'top center+=150',
                toggleActions: 'play none none reverse'
            },
            stagger: 0.2,
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });

        // Social Icons
        gsap.from('.page2 .social-icons a', {
            scrollTrigger: {
                trigger: '.social-icons',
                start: 'top center+=200',
                toggleActions: 'play none none reverse'
            },
            stagger: 0.1,
            scale: 0,
            opacity: 0,
            duration: 0.6,
            ease: 'back.out(1.7)'
        });
    };

    // Page 3 Animations
    const page3Animations = () => {
        gsap.from('.managers-text', {
            scrollTrigger: {
                trigger: '.page3',
                start: 'top center',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 100,
            scale: 0.8,
            duration: 1.5,
            ease: 'power4.out'
        });

        gsap.from('.page3 .card-container', {
            scrollTrigger: {
                trigger: '.cards-container',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 1,
            ease: 'power3.out'
        });

        gsap.from('.page3 .card-container .img-container', {
            scrollTrigger: {
                trigger: '.card-container',
                start: 'top center+=150',
                toggleActions: 'play none none reverse'
            },
            scale: 0,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'back.out(1.7)'
        });

        gsap.from('.page3 .social-icons a', {
            scrollTrigger: {
                trigger: '.social-icons',
                start: 'top center+=200',
                toggleActions: 'play none none reverse'
            },
            scale: 0,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'elastic.out(1, 0.5)'
        });
    };

    // Page 4 & 5 Animations
    const page45Animations = () => {
        // Page 4
        gsap.from(".page4 .developers-text", {
            scrollTrigger: {
                trigger: ".page4",
                start: "top center",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 100,
            duration: 1,
            ease: "power3.out"
        });

        gsap.from(".page4 .card-container", {
            scrollTrigger: {
                trigger: ".page4 .cards-container",
                start: "top center",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 1,
            ease: "power3.out"
        });

        gsap.from('.page4 .social-icons a', {
            scrollTrigger: {
                trigger: '.social-icons',
                start: 'top center+=200',
                toggleActions: 'play none none reverse'
            },
            scale: 0,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'elastic.out(1, 0.5)'
        });

        // Page 5
        gsap.from(".page5 .designers-text", {
            scrollTrigger: {
                trigger: ".page5",
                start: "top center",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 100,
            duration: 1,
            ease: "power3.out"
        });

        gsap.from(".page5 .card-container", {
            scrollTrigger: {
                trigger: ".page5 .cards-container",
                start: "top center",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            x: -100,
            stagger: 0.2,
            duration: 1,
            ease: "power3.out"
        });
        gsap.from('.page5 .social-icons a', {
            scrollTrigger: {
                trigger: '.social-icons',
                start: 'top center+=200',
                toggleActions: 'play none none reverse'
            },
            scale: 0,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'elastic.out(1, 0.5)'
        });

        const timeline = gsap.timeline({
            scrollTrigger: {
                trigger: ".join-container",
                start: "top 80%", // Adjust when animation should start
                toggleActions: "play none none reverse",
            },
        });

        timeline
            .from(".join-team-text", {
                opacity: 0,
                y: 50,
                duration: 0.8,
                ease: "power3.out",
            })
            .from(".join-para", {
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: "power3.out",
            }, "-=0.5") // Overlapping animation
            .from(".btn-container", {
                opacity: 0,
                scale: 0.8,
                duration: 0.6,
                ease: "back.out(1.7)",
            }, "-=0.4")
            .from(".page6 .img-container", {
                opacity: 0,
                x: 50,
                duration: 1,
                ease: "power3.out",
            }, "-=0.6");
    };

    // Initialize all animations
    page1Animations();
    page2Animations();
    page3Animations();
    page45Animations();
});
