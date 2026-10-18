/**
 * OpenTireBalance — Interactive Tire & Dynamic Bead Visualizer
 * MIT License (c) 2026 OpenTireBalance Contributors
 */

(function (window) {
    'use strict';

    class TireVisualizer {
        constructor(containerId) {
            this.container = document.getElementById(containerId);
            this.currentTire = null;
        }

        render(tire) {
            if (!this.container) return;
            this.currentTire = tire;

            const od = tire.od_mm || 750;
            const rim = (tire.rim || 16) * 25.4;
            const width = tire.w_mm || 225;
            const color = tire.color_hex || '#f37021';
            const grams = tire.grams || 128;
            const sku = tire.sku || 'LTP150';

            // Calculate SVG proportional radii
            // Map OD to outer radius [90 to 118 px inside 260x260 viewBox]
            const maxRadius = 118;
            const minRadius = 88;
            const rOuter = Math.min(maxRadius, Math.max(minRadius, 85 + (od / 1200) * 33));
            
            // Rim radius proportional to rim / od
            const rimRatio = Math.min(0.75, Math.max(0.35, rim / od));
            const rRim = rOuter * rimRatio;
            const rCavity = (rOuter + rRim) / 2;

            // Generate particles inside the cavity
            const numParticles = Math.min(48, Math.max(12, Math.round(grams / 12)));
            let particleSvg = '';

            for (let i = 0; i < numParticles; i++) {
                // Bias the distribution towards the bottom-right (counterbalancing heavy spot)
                const angle = (i / numParticles) * Math.PI * 2;
                // Add slight radial jitter
                const jitter = (Math.sin(i * 9) * 4);
                const r = rCavity + jitter;
                const cx = 130 + r * Math.cos(angle);
                const cy = 130 + r * Math.sin(angle);
                const pColor = i % 3 === 0 ? '#ffffff' : color;
                const pRadius = 2.2 + (Math.sin(i) * 0.8);
                particleSvg += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${pRadius.toFixed(1)}" fill="${pColor}" opacity="0.9"/>`;
            }

            const svgHtml = `
            <svg class="svg-tire-stage" viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="treadGrad" cx="50%" cy="50%" r="50%">
                        <stop offset="70%" stop-color="#1e293b"/>
                        <stop offset="95%" stop-color="#0f172a"/>
                        <stop offset="100%" stop-color="#334155"/>
                    </radialGradient>
                    <radialGradient id="rimGrad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stop-color="#475569"/>
                        <stop offset="85%" stop-color="#334155"/>
                        <stop offset="100%" stop-color="#1e293b"/>
                    </radialGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="blur"/>
                        <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                    </filter>
                </defs>

                <!-- Outer Tread Area -->
                <circle cx="130" cy="130" r="${rOuter.toFixed(1)}" fill="url(#treadGrad)" stroke="#475569" stroke-width="4"/>
                
                <!-- Tread Grooves (Subtle concentric indicator) -->
                <circle cx="130" cy="130" r="${(rOuter - 4).toFixed(1)}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2" stroke-dasharray="6,4"/>

                <!-- Tire Cavity Track (Where beads roll) -->
                <circle cx="130" cy="130" r="${rCavity.toFixed(1)}" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="14"/>

                <!-- Metallic Rim Wheel -->
                <circle cx="130" cy="130" r="${rRim.toFixed(1)}" fill="url(#rimGrad)" stroke="#64748b" stroke-width="3"/>
                <circle cx="130" cy="130" r="${(rRim * 0.45).toFixed(1)}" fill="#0b0f19" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>

                <!-- Wheel Lug Nuts (5 or 10 depending on TBR) -->
                ${this.renderLugNuts(rRim * 0.32, tire.rim >= 19.5 ? 10 : 5)}

                <!-- Rotating Bead Cloud Inside Cavity -->
                <g class="bead-particle" filter="url(#glow)">
                    ${particleSvg}
                </g>

                <!-- Center Hub Emblem -->
                <circle cx="130" cy="130" r="14" fill="${color}" opacity="0.9"/>
                <text x="130" y="134" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff" font-family="sans-serif">M+</text>
            </svg>
            `;

            this.container.innerHTML = svgHtml;
        }

        renderLugNuts(radius, count) {
            let lugs = '';
            for (let i = 0; i < count; i++) {
                const angle = (i / count) * Math.PI * 2;
                const x = 130 + radius * Math.cos(angle);
                const y = 130 + radius * Math.sin(angle);
                lugs += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="#94a3b8"/>`;
            }
            return lugs;
        }
    }

    window.TireVisualizer = TireVisualizer;

})(window);
