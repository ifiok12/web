  document.addEventListener('DOMContentLoaded', function() {
            const scroller = document.getElementById('servicesScroller');
            const cards = document.querySelectorAll('.service-card');
            const dotsContainer = document.getElementById('dotsContainer');
            
            // Create dots based on number of cards
            cards.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    scrollToCard(index);
                });
                dotsContainer.appendChild(dot);
            });
            
            // Update dots on scroll
            scroller.addEventListener('scroll', updateDots);
            
            // Enable drag scrolling
            let isDown = false;
            let startX;
            let scrollLeft;

            scroller.addEventListener('mousedown', (e) => {
                isDown = true;
                startX = e.pageX - scroller.offsetLeft;
                scrollLeft = scroller.scrollLeft;
            });

            scroller.addEventListener('mouseleave', () => {
                isDown = false;
            });

            scroller.addEventListener('mouseup', () => {
                isDown = false;
            });

            scroller.addEventListener('mousemove', (e) => {
                if(!isDown) return;
                e.preventDefault();
                const x = e.pageX - scroller.offsetLeft;
                const walk = (x - startX) * 2;
                scroller.scrollLeft = scrollLeft - walk;
            });
        });

        function scrollServices(offset) {
            const scroller = document.getElementById('servicesScroller');
            scroller.scrollBy({ left: offset, behavior: 'smooth' });
        }
        
        function scrollToCard(index) {
            const scroller = document.getElementById('servicesScroller');
            const cards = document.querySelectorAll('.service-card');
            const card = cards[index];
            const cardWidth = card.offsetWidth + 24; // including margin
            
            scroller.scrollTo({
                left: index * cardWidth,
                behavior: 'smooth'
            });
        }
        
        function updateDots() {
            const scroller = document.getElementById('servicesScroller');
            const cards = document.querySelectorAll('.service-card');
            const dots = document.querySelectorAll('.dot');
            const cardWidth = cards[0].offsetWidth + 24;
            const scrollPosition = scroller.scrollLeft;
            
            // Calculate active card index
            const activeIndex = Math.round(scrollPosition / cardWidth);
            
            // Update dots
            dots.forEach((dot, index) => {
                if (index === activeIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }


        document.addEventListener('DOMContentLoaded', function() {
    const scroller = document.getElementById('logoScroller');
    let isDown = false;
    let startX;
    let scrollLeft;

    // Mouse drag functionality
    scroller.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - scroller.offsetLeft;
        scrollLeft = scroller.scrollLeft;
        scroller.style.cursor = 'grabbing';
        scroller.style.userSelect = 'none';
    });

    scroller.addEventListener('mouseleave', () => {
        isDown = false;
        scroller.style.cursor = 'grab';
    });

    scroller.addEventListener('mouseup', () => {
        isDown = false;
        scroller.style.cursor = 'grab';
    });

    scroller.addEventListener('mousemove', (e) => {
        if(!isDown) return;
        e.preventDefault();
        const x = e.pageX - scroller.offsetLeft;
        const walk = (x - startX) * 2; // Scroll speed
        scroller.scrollLeft = scrollLeft - walk;
    });

    // Touch functionality for mobile
    scroller.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - scroller.offsetLeft;
        scrollLeft = scroller.scrollLeft;
    });

    scroller.addEventListener('touchend', () => {
        isDown = false;
    });

    scroller.addEventListener('touchmove', (e) => {
        if(!isDown) return;
        const x = e.touches[0].pageX - scroller.offsetLeft;
        const walk = (x - startX) * 2; // Scroll speed
        scroller.scrollLeft = scrollLeft - walk;
    });
});






  document.addEventListener('DOMContentLoaded', function() {
            const slider = document.getElementById('resourcesSlider');
            if (!slider) return;

            let isDown = false;
            let startX;
            let scrollLeft;

            slider.addEventListener('mousedown', (e) => {
                isDown = true;
                slider.classList.add('active');
                startX = e.pageX - slider.offsetLeft;
                scrollLeft = slider.scrollLeft;
            });

            slider.addEventListener('mouseleave', () => {
                isDown = false;
                slider.classList.remove('active');
            });

            slider.addEventListener('mouseup', () => {
                isDown = false;
                slider.classList.remove('active');
            });

            slider.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - slider.offsetLeft;
                const walk = (x - startX) * 2; // The '2' is a scroll speed multiplier
                slider.scrollLeft = scrollLeft - walk;
            });
        });





         // Add horizontal scroll functionality
        const slider = document.getElementById('resourcesSlider');
        let isDown = false;
        let startX;
        let scrollLeft;
        
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        
        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.classList.remove('active');
        });
        
        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.classList.remove('active');
        });
        
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2; // Adjust scroll speed
            slider.scrollLeft = scrollLeft - walk;
        });
        
        // Touch events for mobile
        slider.addEventListener('touchstart', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.touches[0].pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        
        slider.addEventListener('touchend', () => {
            isDown = false;
            slider.classList.remove('active');
        });
        
        slider.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.touches[0].pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        });