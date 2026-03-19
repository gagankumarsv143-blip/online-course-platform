/**
 * 3d-background.js
 * A lightweight, dependency-free vanilla JavaScript particle network animation.
 * Features 3D perspective mapping, mouse interaction, and dynamic theme adaptation.
 */

class ParticleNetwork {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.numParticles = 100;
        this.maxDistance = 150;
        this.mouse = { x: -1000, y: -1000 };
        this.isDarkMode = document.documentElement.classList.contains('dark');
        
        this.init();
    }

    init() {
        // Setup Canvas CSS
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100vw';
        this.canvas.style.height = '100vh';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.pointerEvents = 'none'; // Click through the canvas
        document.body.appendChild(this.canvas);

        this.resize();
        this.createParticles();
        this.addEventListeners();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        // Adjust particle count based on screen size for performance
        if (window.innerWidth < 768) {
            this.numParticles = 50;
        } else {
            this.numParticles = 100;
        }
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.numParticles; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                z: Math.random() * 2 + 0.5, // Depth for parallax
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }

    addEventListeners() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });

        // Mouse interaction
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        
        // Handle touch
        window.addEventListener('touchmove', (e) => {
            this.mouse.x = e.touches[0].clientX;
            this.mouse.y = e.touches[0].clientY;
        });

        // Detect Theme Changes via MutationObserver on HTML element
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    this.isDarkMode = document.documentElement.classList.contains('dark');
                }
            });
        });
        observer.observe(document.documentElement, { attributes: true });
    }

    animate() {
        // Subtle tail effect via slight clear alpha
        // Use colors that match the LearnDepth brand
        if (this.isDarkMode) {
            // Dark mode clear
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        } else {
            // Light mode clear
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }

        this.updateParticles();
        this.drawConnections();
        this.drawParticles();

        requestAnimationFrame(() => this.animate());
    }

    updateParticles() {
        for (let p of this.particles) {
            // Move based on velocity and depth (parallax)
            p.x += p.vx / p.z;
            p.y += p.vy / p.z;

            // Mouse interaction: push particles away softly
            const dx = p.x - this.mouse.x;
            const dy = p.y - this.mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                // Calculate push force based on proximity
                const force = (100 - distance) / 100;
                p.x += dx * force * 0.05;
                p.y += dy * force * 0.05;
            }

            // Screen wrapping
            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;
        }
    }

    drawParticles() {
        for (let p of this.particles) {
            this.ctx.beginPath();
            // Scale and opacity based on Z depth
            const scale = 1 / p.z;
            this.ctx.arc(p.x, p.y, p.radius * scale, 0, Math.PI * 2);
            
            // Brand Colors (Violet/Teal blend depending on mode)
            if (this.isDarkMode) {
                this.ctx.fillStyle = `rgba(139, 92, 246, ${0.4 * scale})`; // Primary Violet
            } else {
                this.ctx.fillStyle = `rgba(139, 92, 246, ${0.7 * scale})`; // Primary Violet, increased opacity for light mode
            }
            
            this.ctx.fill();
        }
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.maxDistance) {
                    // Opacity inverse to distance
                    const opacity = 1 - (distance / this.maxDistance);
                    
                    // Reduce line opacity further for the "subtle" requirement
                    const baseOpacity = this.isDarkMode ? 0.15 : 0.25; // Increased light mode base opacity to 0.25
                    const finalOpacity = opacity * baseOpacity;

                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    
                    // Brand Colors
                    if (this.isDarkMode) {
                        this.ctx.strokeStyle = `rgba(20, 184, 166, ${finalOpacity})`; // Teal lines
                    } else {
                        this.ctx.strokeStyle = `rgba(139, 92, 246, ${finalOpacity})`; // Violet lines
                    }
                    
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            }
        }
    }
}

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    new ParticleNetwork();
});
