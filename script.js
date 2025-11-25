document.addEventListener('DOMContentLoaded', () => {
    const introText = document.getElementById('intro-text');
    const giftContainer = document.getElementById('gift-container');
    const giftBox = document.getElementById('gift-box');
    const bdayTune = document.getElementById('birthday-tune');
    const mainContent = document.getElementById('main-content');
    const introSection = document.getElementById('intro-section');
    const cakeContainer = document.getElementById('cake-container');
    const flame = document.getElementById('flame');
    const wishConfettiContainer = document.getElementById('wish-confetti');

    // 1. Initial Text Fade-In
    setTimeout(() => {
        introText.classList.add('visible');
    }, 500);

    // 2. Gift Box Fall (After text is visible)
    setTimeout(() => {
        giftContainer.style.opacity = 1;
        giftContainer.style.transform = 'translateY(0)';
    }, 1500);


    // 3. Gift Opening Logic
    let isRibbonsPulled = false;

    giftContainer.addEventListener('click', () => {
        if (!isRibbonsPulled) {
            // First click: Pull Ribbons
            giftBox.classList.add('ribbons-pulled');
            isRibbonsPulled = true;

            setTimeout(() => {
                // Second click/after delay: Open Box
                giftBox.classList.add('gift-opened');
                animateConfetti(30, giftContainer); // Confetti pop

                // Show Happy Birthday Logo and Play Music
                setTimeout(() => {
                    const bdayLogo = document.createElement('h2');
                    bdayLogo.textContent = 'Happy Birthday!';
                    bdayLogo.classList.add('bday-logo');
                    introSection.appendChild(bdayLogo);
                    
                    try {
                        bdayTune.play();
                    } catch (e) {
                        console.log('Autoplay prevented. Click needed to play music.');
                    }

                    // Unlock Scroll/Show Main Content
                    setTimeout(() => {
                        introSection.style.minHeight = 'auto'; // Shrink intro section
                        mainContent.style.display = 'block';
                    }, 2000);

                }, 800);

            }, 500); // Small delay after ribbons are 'pulled'
        }
    });

    // 4. Confetti Animation Function
    function animateConfetti(count, targetElement) {
        const rect = targetElement.getBoundingClientRect();
        
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.backgroundColor = i % 2 === 0 ? '#fff' : '#1a1a1a'; // Shades of black/white

            // Random start position near the gift box center
            confetti.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 20}px`;
            confetti.style.top = `${rect.top + rect.height / 2 + (Math.random() - 0.5) * 20}px`;
            
            document.body.appendChild(confetti);

            // Animate
            setTimeout(() => {
                const angle = Math.random() * 2 * Math.PI;
                const distance = Math.random() * 200 + 50;
                const x = distance * Math.cos(angle);
                const y = distance * Math.sin(angle) - 200; // Launch upward

                confetti.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 360}deg)`;
                confetti.style.opacity = 1;
            }, 10);

            // Clean up
            setTimeout(() => {
                confetti.remove();
            }, 1500);
        }
    }

    // 5. Make a Wish Interaction
    let blowCount = 0;
    cakeContainer.addEventListener('click', () => {
        blowCount++;

        if (blowCount <= 3) {
            // Mini confetti burst
            miniConfettiBurst(wishConfettiContainer);
        }

        if (blowCount === 3) {
            // Extinguish the candle on the third click
            flame.classList.add('flame-off');
            
            // Final message
            const wishText = cakeContainer.querySelector('.wish-text');
            if (wishText) {
                wishText.textContent = "Your wish has been made!";
            }
        }
    });

    function miniConfettiBurst(container) {
        for (let i = 0; i < 5; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.width = '5px';
            confetti.style.height = '5px';
            confetti.style.borderRadius = '2px';
            confetti.style.backgroundColor = i % 2 === 0 ? '#000' : '#fff';

            // Start near the cake
            confetti.style.position = 'absolute';
            confetti.style.left = '50%';
            confetti.style.top = '10px';
            container.appendChild(confetti);

            // Animate: Small upward burst
            setTimeout(() => {
                const x = (Math.random() - 0.5) * 50;
                const y = -(Math.random() * 50 + 20);
                confetti.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 360}deg)`;
                confetti.style.opacity = 0.8;
            }, 10);

            // Clean up
            setTimeout(() => {
                confetti.remove();
            }, 1000);
        }
    }

});