document.addEventListener('DOMContentLoaded', () => {

    // Mobile Projects Scroll Animation
    const projectBlocks = document.querySelectorAll('.project-text-block');
    const screenContents = document.querySelector('.iphone-screen');
    const allScreens = document.querySelectorAll('.screen-content');

    const observerOptions = {
        root: null,
        rootMargin: '-40% 0px -40% 0px', // Trigger when element is in the middle 20% of viewport
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        // Find the entry with the highest intersection ratio
        let bestCandidate = null;

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!bestCandidate || entry.intersectionRatio > bestCandidate.intersectionRatio) {
                    bestCandidate = entry;
                }
            }
        });

        if (bestCandidate) {
            // Highlight text block
            projectBlocks.forEach(b => b.classList.remove('active'));
            bestCandidate.target.classList.add('active');

            // Swap iPhone Screen
            const index = bestCandidate.target.getAttribute('data-project');
            updateiPhoneScreen(index);
        }
    }, observerOptions);

    projectBlocks.forEach(block => {
        observer.observe(block);
    });

    // Store timeout IDs to clear them if interactions happen quickly
    const screenTimeouts = {};

    function updateiPhoneScreen(index) {
        // If index is invalid, do nothing
        if (index === null || index === undefined) return;

        allScreens.forEach((screen, i) => {
            // Clear any pending timeout for this screen to prevent race conditions
            if (screenTimeouts[i]) {
                clearTimeout(screenTimeouts[i]);
                delete screenTimeouts[i];
            }

            if (i == index) {
                // Showing this screen
                screen.style.display = 'flex';
                screen.style.zIndex = '2'; // Bring to front

                // Allow browser to register display:flex before changing opacity
                requestAnimationFrame(() => {
                    screen.style.opacity = '1';
                });
            } else {
                // Hiding this screen
                screen.style.zIndex = '1'; // Send to back
                screen.style.opacity = '0';

                // Wait for transition to finish before hiding display
                screenTimeouts[i] = setTimeout(() => {
                    if (screen.style.opacity === '0') {
                        screen.style.display = 'none';
                    }
                }, 600); // Match CSS transition duration
            }
        });
    }

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Staggered Skills Animation
    const skillLists = document.querySelectorAll('ul[data-stagger]');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const listItems = entry.target.querySelectorAll('li');
                listItems.forEach((item, index) => {
                    item.classList.add('stagger-item');
                    setTimeout(() => {
                        item.classList.add('active');
                    }, index * 100); // 100ms delay between each item
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    skillLists.forEach(list => skillObserver.observe(list));

});
