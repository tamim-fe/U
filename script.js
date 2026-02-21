const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const successPopup = document.getElementById('success-popup');
const closeBtn = document.getElementById('close-btn');

/**
 * Moves the "No" button to a random position strictly within the viewport.
 */
let isMoving = false; // Cooldown flag
let isFixed = false; // Flag to track if button is now fixed

function moveButton() {
    if (isMoving) return; // Prevent rapid firing

    // If not already fixed, capture its current position to start the animation smoothly
    if (!isFixed) {
        const rect = noBtn.getBoundingClientRect();
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${rect.left}px`;
        noBtn.style.top = `${rect.top}px`;
        noBtn.style.margin = '0';
        isFixed = true;

        // Force a reflow to ensure the initial position is applied before the move
        noBtn.offsetHeight;
    }

    isMoving = true;

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    const margin = 40; // Strict 40px safe distance from all sides

    // Get viewport dimensions
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Calculate max possible positions considering the margin and button size
    // Formula: width - buttonWidth - margin
    const maxX = width - btnWidth - margin;
    const maxY = height - btnHeight - margin;

    // Generate random coordinates within bounds [margin, maxX]
    // Ensures common logic for min/max to prevent overflow
    const randomX = Math.floor(Math.random() * (maxX - margin)) + margin;
    const randomY = Math.floor(Math.random() * (maxY - margin)) + margin;

    // Apply positions
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;

    // Reset cooldown after 300ms
    setTimeout(() => {
        isMoving = false;
    }, 300);
}

// Detection threshold (distance in pixels)
const threshold = 55;

document.addEventListener('mousemove', (e) => {
    const btnRect = noBtn.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // Calculate distance between cursor and button center
    const distance = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

    if (distance < threshold) {
        moveButton();
    }
});

// Touch event for mobile refinement
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});

// Extra precaution for clicking
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveButton();
});

/**
 * Triggers the success celebration.
 */
yesBtn.addEventListener('click', () => {
    successPopup.classList.remove('hidden');
    triggerConfetti();
});

/**
 * Closes the success popup.
 */
closeBtn.addEventListener('click', () => {
    successPopup.classList.add('hidden');
});

/**
 * Lightweight heart confetti effect using canvas-confetti.
 */
function triggerConfetti() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 3000 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);

        // Since confetti is a circle/square by default, we can't easily do hearts without custom shapes
        // But we can use the colors and scale to make it feel "love" themed
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#ff4081', '#fce4ec', '#ff80ab']
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#ff4081', '#fce4ec', '#ff80ab']
        }));
    }, 250);
}
