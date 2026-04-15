document.addEventListener('DOMContentLoaded', () => {
    // --- Loader ---
    const loader = document.getElementById('loader');
    
    // --- Canvas Scroll Animation ---
    const canvas = document.getElementById('hero-canvas');
    const context = canvas.getContext('2d');
    const heroScrollContainer = document.getElementById('hero-scroll-container');
    const heroContent = document.querySelector('.hero-content');
    
    // Setup frames
    const frameCount = 40;
    const currentFrame = index => (
      `imagenes/ezgif-276be35eb8804e84-jpg/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
    );

    const images = [];
    const imageobj = { frame: 0 };
    let imagesLoaded = 0;

    // Load images
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
         imagesLoaded++;
         if (imagesLoaded === frameCount) {
             // All images loaded, hide loader
             setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    // Trigger reflow/animation start
                    resizeCanvas();
                }, 800);
             }, 500); // minimum showing time
         }
      };
      images.push(img);
    }

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        render();
    }
    
    window.addEventListener('resize', resizeCanvas);

    function render() {
        if (images[imageobj.frame]) {
            const img = images[imageobj.frame];
            // object-fit: cover equivalent calculation
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;
            
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(img, x, y, img.width * scale, img.height * scale);
        }
    }

    // Scroll Logic
    window.addEventListener('scroll', () => {
        // --- Canvas Animation ---
        const rect = heroScrollContainer.getBoundingClientRect();
        
        // When scroll is inside the container
        const scrollTop = -rect.top;
        const maxScrollTop = heroScrollContainer.offsetHeight - window.innerHeight;
        
        let scrollFraction = scrollTop / maxScrollTop;
        
        if (scrollFraction < 0) scrollFraction = 0;
        if (scrollFraction > 1) scrollFraction = 1;
        
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(scrollFraction * frameCount)
        );
        
        if (frameIndex !== imageobj.frame) {
            imageobj.frame = frameIndex;
            requestAnimationFrame(render);
        }

        // Apply a subtle fade out to the text as we scroll down the hero
        if (scrollTop > 0 && scrollTop < maxScrollTop) {
            // Fade out the text when we reach 30% of the scroll
            let opacity = 1 - (scrollTop / (maxScrollTop * 0.4));
            heroContent.style.opacity = Math.max(0, opacity);
            heroContent.style.transform = `translateY(${scrollTop * 0.3}px)`;
        } else if (scrollTop <= 0) {
            heroContent.style.opacity = 1;
            heroContent.style.transform = `translateY(0px)`;
        }

        // --- Sticky Navbar Background ---
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(5, 5, 5, 0.95)';
            nav.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
        } else {
            nav.style.background = 'rgba(5, 5, 5, 0.4)';
            nav.style.borderBottom = '1px solid transparent';
        }
    });
    
    // --- FAQ Accordion ---
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            question.classList.toggle('active');
            const answer = question.nextElementSibling;
            if (question.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = 0;
            }
        });
    });

    // --- Reviews Simple Swapper (Microinteraction) ---
    const reviews = document.querySelectorAll('.review-item');
    let currentReview = 0;
    
    if (reviews.length > 1) {
        setInterval(() => {
            reviews[currentReview].style.display = 'none';
            currentReview = (currentReview + 1) % reviews.length;
            
            // simple fade effect applied via js for demo
            reviews[currentReview].style.opacity = '0';
            reviews[currentReview].style.display = 'block';
            setTimeout(() => {
                reviews[currentReview].style.transition = 'opacity 0.6s ease';
                reviews[currentReview].style.opacity = '1';
            }, 50);
            
        }, 5000);
    }
});
