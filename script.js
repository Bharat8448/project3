document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const introScreen = document.getElementById('intro-screen');
    const questionScreen = document.getElementById('question-screen');
    const celebrationScreen = document.getElementById('celebration-screen');
    const typingText = document.getElementById('typing-text');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const noMessage = document.getElementById('no-message');
    const bgAnimation = document.getElementById('background-animation');

    // Config
    const quote = "In a world full of chaos, you are my peace. In every lifetime, I would still choose you.";
    const noMessages = [
        "Are you sure? 🥺",
        "Please don't break my heart...",
        "I promise to always make you smile ❤️",
        "I can't imagine my world without you...",
        "Please accept my proposal 💍",
        "Pretty please? 🥺",
        "You're making me cry... 😭",
        "My heart belongs to you forever... 💕",
        "Just one chance? I'll make it worth it ✨",
        "You mean everything to me... 🌹",
        "I need you in my life... Please? 💖"
    ];
    let noClickCount = 0;

    // --- Initial Setup ---



    // Create Background Hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.animationDuration = Math.random() * 3 + 2 + 's';
        bgAnimation.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
    setInterval(createHeart, 500);

    // --- Section 1: Typing Animation ---
    let charIndex = 0;
    function typeQuote() {
        if (charIndex < quote.length) {
            typingText.textContent += quote.charAt(charIndex);
            charIndex++;
            setTimeout(typeQuote, 50);
        } else {
            // Typing finished, wait and transition
            setTimeout(transitionToQuestion, 3000);
        }
    }
    // Start typing after a short delay
    setTimeout(typeQuote, 1000);

    function transitionToQuestion() {
        introScreen.classList.remove('visible');
        introScreen.classList.add('hidden');

        setTimeout(() => {
            introScreen.style.display = 'none'; // Remove from flow
            questionScreen.classList.remove('hidden');
            questionScreen.classList.add('visible');
        }, 1000);
    }

    // --- Section 2: Interactions ---

    // NO Button Logic
    noBtn.addEventListener('click', () => {
        // 1. Change Message
        if (noClickCount < noMessages.length) {
            noMessage.textContent = noMessages[noClickCount];
        } else {
            noMessage.textContent = noMessages[noMessages.length - 1];
        }
        noMessage.style.opacity = 1;



        // 3. Move Button (Dodge) - Keep within viewport
        const btnRect = noBtn.getBoundingClientRect();
        const maxX = window.innerWidth - btnRect.width - 50;
        const maxY = window.innerHeight - btnRect.height - 50;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.position = 'fixed'; // Change to fixed to allow free movement
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';

        // 4. Increase YES Button Size
        const currentScale = 1 + (noClickCount * 0.1);
        yesBtn.style.transform = `scale(${currentScale})`;

        noClickCount++;
    });

    // YES Button Logic
    yesBtn.addEventListener('click', () => {

        // 1. Trigger paper shatter effect
        const shatterOverlay = document.getElementById('shatter-overlay');
        if (shatterOverlay) {
            shatterOverlay.classList.add('active');
        }

        // 2. Change background to love theme after shatter and start celebration
        setTimeout(() => {
            document.body.classList.remove('paper-shatter'); // Remove shatter effect to show background
            document.body.classList.add('celebration-bg'); // Add image background

            if (shatterOverlay) {
                shatterOverlay.style.display = 'none';
            }
            // 3. Ribbons and Confetti
            startRibbonShower();
            createDenseConfetti();
            createFireworks();
        }, 1500);


        // 4. Transition to Celebration with Shatter Effect
        questionScreen.classList.add('shatter-screen');

        setTimeout(() => {
            questionScreen.style.display = 'none';
            questionScreen.classList.remove('shatter-screen'); // Reset for replay
            celebrationScreen.classList.remove('hidden');
            celebrationScreen.classList.add('visible');
        }, 800);
    });


    // Confetti Function (Simple version)
    function createConfetti() {
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = ['#ff0', '#f00', '#0f0', '#00f', '#f0f'][Math.floor(Math.random() * 5)];
            confetti.style.transition = 'top 2s linear, transform 2s linear';
            confetti.style.zIndex = '1000';
            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.style.top = '100vh';
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            }, 100);

            setTimeout(() => {
                confetti.remove();
            }, 2000);
        }
    }

    // Confetti Function (Dense version)
    function createDenseConfetti() {
        const colors = ['#ff0', '#f00', '#0f0', '#00f', '#f0f', '#0ff', '#ffa500'];

        for (let i = 0; i < 300; i++) { // Increased count
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 5 + 5 + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.transition = 'top 3s ease-out, transform 3s ease-out';
            confetti.style.zIndex = '999';
            confetti.style.opacity = Math.random();
            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.style.top = '110vh';
                confetti.style.transform = `rotate(${Math.random() * 720}deg) translateX(${Math.random() * 100 - 50}px)`;
            }, 100);

            setTimeout(() => {
                confetti.remove();
            }, 4000); // Longer duration
        }
    }

    // Ribbons Function (Continuous Shower)
    function startRibbonShower() {
        const colors = ['#ff0055', '#ffcc00', '#55aaff', '#aa55ff', '#00ffaa'];

        setInterval(() => {
            const ribbon = document.createElement('div');
            ribbon.classList.add('ribbon');
            ribbon.style.left = Math.random() * 100 + 'vw';
            ribbon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            ribbon.style.animationDuration = Math.random() * 2 + 3 + 's';
            document.body.appendChild(ribbon);

            setTimeout(() => {
                ribbon.remove();
            }, 5000);
        }, 300); // New ribbon every 300ms
    }

    // Fireworks Effect
    function createFireworks() {
        const colors = ['#ff0', '#f00', '#0f0', '#00f', '#f0f', '#fff', '#ffa500'];
        const fireworkCount = 5;

        for (let f = 0; f < fireworkCount; f++) {
            setTimeout(() => {
                const cx = Math.random() * 100 + 'vw';
                const cy = Math.random() * 50 + 10 + 'vh';

                for (let i = 0; i < 30; i++) {
                    const particle = document.createElement('div');
                    particle.style.position = 'fixed';
                    particle.style.left = cx;
                    particle.style.top = cy;
                    particle.style.width = '4px';
                    particle.style.height = '4px';
                    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                    particle.style.borderRadius = '50%';
                    particle.style.transition = 'all 1s ease-out';
                    particle.style.zIndex = '1000';
                    document.body.appendChild(particle);

                    const angle = (Math.PI * 2 * i) / 30;
                    const velocity = Math.random() * 100 + 50;
                    const dx = Math.cos(angle) * velocity;
                    const dy = Math.sin(angle) * velocity;

                    setTimeout(() => {
                        particle.style.transform = `translate(${dx}px, ${dy}px) scale(0)`;
                        particle.style.opacity = 0;
                    }, 10);

                    setTimeout(() => {
                        particle.remove();
                    }, 1000);
                }
            }, f * 300);
        }
    }
    // Easter Egg
    const easterEggHeart = document.getElementById('easter-egg-heart');
    let heartClicks = 0;
    if (easterEggHeart) {
        easterEggHeart.addEventListener('click', () => {
            heartClicks++;
            if (heartClicks === 5) {
                alert("You found the secret love letter! 💌\n\n'Every day with you is a new adventure. I love you more than words can say.'");
                heartClicks = 0;
            }
        });
    }
});
