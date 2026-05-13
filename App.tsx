@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Cormorant Garamond", serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  
  --color-sia-accent: #a855f7;
  --color-sia-accent-light: #d8b4fe;
  --color-sia-secondary: #2563eb;
  --color-sia-neon: #00f2ff;

  /* Default Dark Theme - Deep Space / Premium */
  --sia-bg-main: #020617;
  --sia-bg-glass: rgba(15, 23, 42, 0.4);
  --sia-bg-atmosphere: #050a1d;
  --sia-text-main: #f1f5f9;
  --sia-text-muted: #94a3b8;
  --sia-border: rgba(255, 255, 255, 0.05);
  --sia-shadow: rgba(0, 0, 0, 0.6);
  --sia-accent-glow: rgba(168, 85, 247, 0.4);
}

.light-theme {
  --sia-bg-main: #f8fafc;
  --sia-bg-glass: rgba(255, 255, 255, 0.5);
  --sia-bg-atmosphere: #f1f5f9;
  --sia-text-main: #0f172a;
  --sia-text-muted: #64748b;
  --sia-border: rgba(0, 0, 0, 0.05);
  --sia-shadow: rgba(0, 0, 0, 0.1);
  --sia-accent-glow: rgba(168, 85, 247, 0.2);
}

@layer base {
  body {
    @apply transition-colors duration-700;
    background-color: var(--sia-bg-main);
    color: var(--sia-text-main);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    overflow: hidden;
  }

  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: var(--sia-border);
    border-radius: 10px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-sia-accent);
    opacity: 0.5;
  }
}

@layer components {
  .sia-glass {
    @apply backdrop-blur-3xl transition-all duration-700;
    background-color: var(--sia-bg-glass);
    border: 1px solid var(--sia-border);
    box-shadow: 0 25px 80px -12px var(--sia-shadow);
  }

  .neon-border {
    position: relative;
  }

  .neon-border::after {
    content: '';
    position: absolute;
    inset: -1px;
    background: linear-gradient(45deg, var(--color-sia-accent), var(--color-sia-secondary), var(--color-sia-neon));
    border-radius: inherit;
    z-index: -1;
    opacity: 0.15;
    filter: blur(8px);
    transition: opacity 0.5s ease;
  }

  .neon-border:hover::after {
    opacity: 0.3;
  }
}

.atmosphere-bg {
  @apply transition-all duration-1000;
  background: 
    radial-gradient(circle at 80% 10%, rgba(168, 85, 247, 0.08) 0%, transparent 40%),
    radial-gradient(circle at 20% 90%, rgba(37, 99, 235, 0.08) 0%, transparent 40%),
    radial-gradient(circle at 50% 50%, rgba(0, 242, 255, 0.03) 0%, transparent 60%),
    var(--sia-bg-atmosphere);
}

.floating-panel {
  @apply animate-[float_6s_ease-in-out_infinite];
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}

@keyframes audioVibe {
  0%, 100% { height: 4px; }
  50% { height: 16px; }
}

.animate-audio-vibe {
  animation: audioVibe 0.5s ease-in-out infinite;
}

@keyframes pulseSlow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.animate-pulse-slow {
  animation: pulseSlow 3s ease-in-out infinite;
}

.noscroll::-webkit-scrollbar {
  display: none;
}

.noscroll {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #cbd5e1;
}
