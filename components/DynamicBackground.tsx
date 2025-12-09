
import React, { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DynamicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const location = useLocation();
  const path = location.pathname;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let particles: any[] = [];
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // --- EFFECT LOGIC ---

    // 1. PORTAL (HOME) - Arcane Matrix
    const initPortal = () => {
      const fontSize = 14;
      const columns = Math.floor(canvas.width / fontSize);
      const drops: number[] = new Array(columns).fill(1);
      const runes = "᚛᚜ᚨᛒᚳᛞᛠᚩᚫᚣᛏᛝᛖᛗᛘᛚᛦᛨᛩᛪ᛫᛬᛭";

      const draw = () => {
        // Semi-transparent black to create trail effect
        ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
          const text = runes.charAt(Math.floor(Math.random() * runes.length));
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          // Randomly brighter characters
          if (Math.random() > 0.95) {
             ctx.fillStyle = '#86efac'; // Lighter green
          } else {
             ctx.fillStyle = '#10b981'; // Magic Green
          }

          ctx.fillText(text, x, y);

          if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
        animationFrameId = requestAnimationFrame(draw);
      };
      draw();
    };

    // 2. TECNOARQUIVO - Binary Rain
    const initTech = () => {
      const fontSize = 12;
      const columns = Math.floor(canvas.width / fontSize);
      const drops: number[] = [];
      // Initialize randomly to avoid "wall of text" start
      for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100; 
      }

      const draw = () => {
        ctx.fillStyle = 'rgba(5, 5, 5, 0.1)'; // Less trail than portal
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px 'Fira Code', monospace`;

        for (let i = 0; i < drops.length; i++) {
          const text = Math.random() > 0.5 ? '1' : '0';
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          // Tech Cyan color
          const alpha = Math.random() * 0.5 + 0.5;
          ctx.fillStyle = `rgba(6, 182, 212, ${alpha})`; 

          if (y > 0) {
              ctx.fillText(text, x, y);
          }

          if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
        animationFrameId = requestAnimationFrame(draw);
      };
      draw();
    };

    // 3. VALE DO SOPRO - Floating Leaves
    const initNature = () => {
      const particleCount = 40;
      
      class Leaf {
        x: number;
        y: number;
        size: number;
        speedX: number;
        speedY: number;
        angle: number;
        spin: number;
        opacity: number;

        constructor() {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.size = Math.random() * 3 + 2;
          this.speedX = Math.random() * 1 - 0.5; // Drift left/right
          this.speedY = Math.random() * -0.5 - 0.2; // Float UP
          this.angle = Math.random() * 360;
          this.spin = Math.random() * 2 - 1;
          this.opacity = 0;
          this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 10; // Start below screen
            this.opacity = 0;
            this.speedY = Math.random() * -1 - 0.5;
        }

        update() {
          this.y += this.speedY;
          this.x += Math.sin(this.angle * 0.05) * 0.5; // Sine wave drift
          this.angle += this.spin;
          
          // Fade in then out logic
          if (this.y > canvas.height - 100) {
              this.opacity += 0.01;
          } else if (this.y < 100) {
              this.opacity -= 0.01;
          } else {
              this.opacity = Math.min(this.opacity + 0.01, 0.7);
          }

          if (this.y < -10 || this.opacity <= 0) {
             this.reset();
          }
        }

        draw() {
          if (!ctx) return;
          ctx.save();
          ctx.translate(this.x, this.y);
          ctx.rotate((this.angle * Math.PI) / 180);
          ctx.fillStyle = `rgba(16, 185, 129, ${Math.max(0, this.opacity)})`; // Emerald
          ctx.beginPath();
          // Draw simple leaf shape
          ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      particles = Array.from({ length: particleCount }, () => new Leaf());

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear fully for nature
        particles.forEach(p => {
          p.update();
          p.draw();
        });
        animationFrameId = requestAnimationFrame(draw);
      };
      draw();
    };

    // 4. CREPÚSCULO - Twinkling Stars
    const initMystery = () => {
        const starCount = 100;

        class Star {
            x: number;
            y: number;
            size: number;
            opacity: number;
            glowSpeed: number;
            direction: number;

            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2;
                this.opacity = Math.random();
                this.glowSpeed = Math.random() * 0.02 + 0.005;
                this.direction = Math.random() > 0.5 ? 1 : -1;
            }

            update() {
                this.opacity += this.glowSpeed * this.direction;
                if (this.opacity >= 1 || this.opacity <= 0) {
                    this.direction *= -1; // Reverse glow
                    // Chance to move position when fully dim
                    if (this.opacity <= 0) {
                        this.x = Math.random() * canvas.width;
                        this.y = Math.random() * canvas.height;
                    }
                }
            }

            draw() {
                if (!ctx) return;
                ctx.fillStyle = `rgba(139, 92, 246, ${Math.max(0, this.opacity)})`; // Violet
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                
                // Glow effect
                if (Math.random() > 0.9) {
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = '#8b5cf6';
                } else {
                    ctx.shadowBlur = 0;
                }
            }
        }

        particles = Array.from({ length: starCount }, () => new Star());

        const draw = () => {
             // Create trails for "deep space" feeling
            ctx.fillStyle = 'rgba(5, 5, 5, 0.2)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.update();
                p.draw();
            });
            animationFrameId = requestAnimationFrame(draw);
        };
        draw();
    };

    // 5. DEFAULT (Grid / Other pages)
    const initDefault = () => {
        // Simple static grid drawn once
        const drawGrid = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#1e293b'; // Slate 800
            ctx.lineWidth = 0.5;
            
            const gridSize = 40;
            
            for(let x = 0; x <= canvas.width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
                ctx.stroke();
            }
            for(let y = 0; y <= canvas.height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
                ctx.stroke();
            }
        }
        drawGrid();
    }

    // --- SWITCHER ---
    // Cleanup previous frame before starting new one
    if (animationFrameId) cancelAnimationFrame(animationFrameId);

    if (path === '/') {
        initPortal();
    } else if (path.includes('tecno')) {
        initTech();
    } else if (path.includes('vale')) {
        initNature();
    } else if (path.includes('crepusculo')) {
        initMystery();
    } else {
        initDefault();
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [path]);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40"
    />
  );
};

export default DynamicBackground;
