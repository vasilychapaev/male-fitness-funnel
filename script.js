// ========================================
// Male Fitness Funnel - Navigation Script
// ========================================

let currentScreen = 1;
const totalScreens = 24;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  updateProgress();
  initSliders();
});

// Navigation functions
function nextScreen() {
  const current = document.querySelector(`[data-screen="${currentScreen}"]`);
  if (current) {
    current.classList.remove('active');
  }

  currentScreen++;
  
  if (currentScreen > totalScreens) {
    currentScreen = totalScreens;
    return;
  }

  const next = document.querySelector(`[data-screen="${currentScreen}"]`);
  if (next) {
    next.classList.add('active');
    window.scrollTo(0, 0);
  }

  updateProgress();

  // Auto-progress processing screen
  if (currentScreen === 21) {
    simulateProcessing();
  }
}

function prevScreen() {
  if (currentScreen <= 1) return;

  const current = document.querySelector(`[data-screen="${currentScreen}"]`);
  if (current) {
    current.classList.remove('active');
  }

  currentScreen--;

  const prev = document.querySelector(`[data-screen="${currentScreen}"]`);
  if (prev) {
    prev.classList.add('active');
  }

  updateProgress();
}

function goToScreen(screenNum) {
  const current = document.querySelector(`[data-screen="${currentScreen}"]`);
  if (current) {
    current.classList.remove('active');
  }

  currentScreen = screenNum;

  const next = document.querySelector(`[data-screen="${currentScreen}"]`);
  if (next) {
    next.classList.add('active');
  }

  updateProgress();
}

function updateProgress() {
  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    const progress = (currentScreen / totalScreens) * 100;
    progressBar.style.width = `${progress}%`;
  }
}

// Option selection
function selectOption(element) {
  // Find parent container
  const parent = element.parentElement;
  
  // Remove selected class from siblings
  const siblings = parent.querySelectorAll('.option-btn, .option-card, .option-card-small, .stress-option');
  siblings.forEach(sib => sib.classList.remove('selected'));
  
  // Add selected class to clicked element
  element.classList.add('selected');
}

// Plan selection
function selectPlan(element) {
  const plans = document.querySelectorAll('.plan-card');
  plans.forEach(plan => plan.classList.remove('selected'));
  element.classList.add('selected');
}

// Slider initialization
function initSliders() {
  const heightSlider = document.getElementById('heightSlider');
  const weightSlider = document.getElementById('weightSlider');

  if (heightSlider) {
    heightSlider.addEventListener('input', (e) => {
      const inches = parseInt(e.target.value);
      const feet = Math.floor(inches / 12);
      const remainingInches = inches % 12;
      
      document.getElementById('feetValue').textContent = feet;
      document.getElementById('inchesValue').textContent = remainingInches;
    });
  }

  if (weightSlider) {
    weightSlider.addEventListener('input', (e) => {
      document.getElementById('weightValue').textContent = e.target.value;
    });
  }
}

// Processing simulation
function simulateProcessing() {
  const steps = document.querySelectorAll('.processing-step');
  let currentStep = 0;

  const interval = setInterval(() => {
    if (currentStep < steps.length) {
      steps[currentStep].classList.add('completed');
      if (currentStep + 1 < steps.length) {
        steps[currentStep + 1].classList.add('active');
      }
      currentStep++;

      if (currentStep >= steps.length) {
        clearInterval(interval);
        // Auto-advance to results after processing
        setTimeout(() => {
          nextScreen();
        }, 800);
      }
    }
  }, 600);
}

// Checkbox toggle visual feedback
document.addEventListener('click', (e) => {
  if (e.target.closest('.option-checkbox')) {
    const checkbox = e.target.closest('.option-checkbox').querySelector('input[type="checkbox"]');
    if (checkbox) {
      // Small delay to allow checkbox to toggle first
      setTimeout(() => {
        // Visual feedback handled by CSS :checked state
      }, 10);
    }
  }
});

// Keyboard navigation (for desktop testing)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const activeElement = document.activeElement;
    if (activeElement.tagName === 'BUTTON') {
      activeElement.click();
    }
  }
  
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    nextScreen();
  }
  
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    prevScreen();
  }
});

// Touch swipe support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
}, { passive: true });

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swipe left - next
      nextScreen();
    } else {
      // Swipe right - previous
      prevScreen();
    }
  }
}

// Button ripple effect
document.addEventListener('click', (e) => {
  const button = e.target.closest('.btn-primary, .option-btn, .option-card, .plan-card');
  if (button) {
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
      left: ${x}px;
      top: ${y}px;
    `;

    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  }
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Console info
console.log('🏋️ Male Fitness Funnel loaded successfully!');
console.log(`📊 Total screens: ${totalScreens}`);
console.log('📱 Optimized for mobile devices');
