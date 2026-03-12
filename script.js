document.addEventListener('DOMContentLoaded', () => {

    // 1. Custom Cursor Trail Effect
    // Adds a fun 90s style trail behind the mouse
    const trail = document.getElementById('cursor-trail');
    const colors = ['#ff00ff', '#00ffff', '#fefe33', '#39ff14'];
    let colorIndex = 0;

    document.addEventListener('mousemove', (e) => {
        // Create a dot
        const dot = document.createElement('div');
        dot.className = 'trail-dot';
        
        // Randomize size slightly
        const size = Math.random() * 15 + 10; // 10px to 25px
        
        dot.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: ${size}px;
            height: ${size}px;
            background-color: ${colors[colorIndex]};
            border: 2px solid black;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'}; // mix of circles and squares
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: all 0.5s ease;
        `;

        document.body.appendChild(dot);
        
        // Cycle colors
        colorIndex = (colorIndex + 1) % colors.length;

        // Animate out and remove
        setTimeout(() => {
            dot.style.transform = `translate(-50%, -50%) scale(0) rotate(${Math.random() * 180}deg)`;
            dot.style.opacity = '0';
        }, 50);

        setTimeout(() => {
            if (dot.parentNode) {
                dot.parentNode.removeChild(dot);
            }
        }, 550);
    });

    // 2. Glitch Effect on Title
    // Slightly alters the text shadow randomly to simulate a broken screen
    const glitchText = document.querySelector('.glitch');
    
    setInterval(() => {
        if(Math.random() > 0.8) { // Only glitch sometimes
            const rx = (Math.random() * 10 - 5) + 'px';
            const ry = (Math.random() * 10 - 5) + 'px';
            const bx = (Math.random() * 10 - 5) + 'px';
            const by = (Math.random() * 10 - 5) + 'px';
            
            glitchText.style.textShadow = `${rx} ${ry} var(--neon-pink), ${bx} ${by} var(--neon-cyan)`;
            
            setTimeout(() => {
                // Reset
                glitchText.style.textShadow = `4px 4px var(--neon-pink), -4px -4px var(--neon-cyan)`;
            }, 100);
        }
    }, 200);

    // 3. Random rotation applied to shapes in hero to make them drift
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach(shape => {
        let rotation = 0;
        let speed = (Math.random() * 2 - 1); // Random speed and direction
        
        setInterval(() => {
            rotation += speed;
            // Get original transform properties (if any besides rotation)
            let currentTransform = shape.style.transform || window.getComputedStyle(shape).transform;
            
            // Clean up to just apply rotation while trying to keep original translates if they existed
            // Simplest way for this wild aesthetic is just to apply rotation directly
            // If it had drop-shadow and rotation like the triangle, we preserve it roughly:
            
            if(shape.classList.contains('triangle')) {
                 shape.style.transform = `rotate(${45 + rotation}deg)`;
            } else if (shape.classList.contains('square')) {
                 shape.style.transform = `rotate(${15 + rotation}deg)`;
            } else {
                 shape.style.transform = `rotate(${rotation}deg)`;
            }
        }, 50);
    });

    // 4. Input field fun - random background colors on focus
    const inputs = document.querySelectorAll('.rough-input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
             const randomColor = colors[Math.floor(Math.random() * colors.length)];
             input.style.backgroundColor = 'white';
             input.style.borderColor = randomColor;
        });
        input.addEventListener('blur', () => {
             input.style.backgroundColor = 'var(--neon-yellow)';
             input.style.borderColor = 'black';
        });
    });
});
