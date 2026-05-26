"use client";

const CONFETTI_COLORS = [
  "#8b5cf6", // Purple
  "#0ea5e9", // Blue
  "#10b981", // Green
  "#f59e0b", // Gold
  "#ec4899", // Pink
  "#f43f5e", // Rose
];

export function triggerConfetti() {
  if (typeof window === "undefined") return;

  // 1. Inject CSS Keyframes dynamically if they don't exist yet
  const styleId = "dsa-confetti-styles";
  if (!document.getElementById(styleId)) {
    const styleSheet = document.createElement("style");
    styleSheet.id = styleId;
    styleSheet.innerText = `
      @keyframes dsa-confetti-fall {
        0% {
          transform: translateY(-10vh) translateX(0) rotate(0deg);
          opacity: 1;
        }
        50% {
          opacity: 1;
        }
        100% {
          transform: translateY(110vh) translateX(var(--drift)) rotate(var(--rotation));
          opacity: 0;
        }
      }
      .dsa-confetti-particle {
        position: fixed;
        width: var(--size);
        height: var(--size);
        background-color: var(--color);
        top: -20px;
        z-index: 99999;
        pointer-events: none;
        animation: dsa-confetti-fall var(--duration) cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
      }
    `;
    document.head.appendChild(styleSheet);
  }

  // 2. Create a container
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.inset = "0";
  container.style.pointerEvents = "none";
  container.style.zIndex = "99998";
  document.body.appendChild(container);

  // 3. Spawn particles
  const count = 120;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.className = "dsa-confetti-particle";

    const size = Math.random() * 8 + 6; // 6px to 14px
    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    const duration = Math.random() * 2.5 + 2.0; // 2s to 4.5s
    const left = Math.random() * 100; // 0% to 100% of viewport width
    const drift = Math.random() * 200 - 100; // -100px to 100px horizontal drift
    const rotation = Math.random() * 720 - 360; // rotation angle
    const delay = Math.random() * 0.5; // start delays for organic feel

    // Shape variations (50% square, 30% rounded, 20% triangle)
    const shapeRand = Math.random();
    if (shapeRand > 0.8) {
      particle.style.clipPath = "polygon(50% 0%, 0% 100%, 100% 100%)"; // Triangle
    } else if (shapeRand > 0.5) {
      particle.style.borderRadius = "50%"; // Circle
    }

    particle.style.setProperty("--size", `${size}px`);
    particle.style.setProperty("--color", color);
    particle.style.setProperty("--duration", `${duration}s`);
    particle.style.setProperty("--drift", `${drift}px`);
    particle.style.setProperty("--rotation", `${rotation}deg`);
    
    particle.style.left = `${left}vw`;
    particle.style.animationDelay = `${delay}s`;

    container.appendChild(particle);
  }

  // 4. Automatically clean up DOM after completion
  setTimeout(() => {
    container.remove();
  }, 5000);
}
