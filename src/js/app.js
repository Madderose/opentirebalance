/**
 * OpenTireBalance — Main Application Controller & UI Logic
 * MIT License (c) 2026 OpenTireBalance Contributors
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const calc = window.OpenTireCalculator;
    calc.init();

    const visualizer = new window.TireVisualizer('visualizer-stage');
    let currentTire = null;
    let currentUnit = 'metric'; // 'metric' or 'imperial'

    // DOM Elements
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    const selectRim = document.getElementById('select-rim');
    const selectRatio = document.getElementById('select-ratio');
    const selectWidth = document.getElementById('select-width');

    const recTireSize = document.getElementById('rec-tire-size');
    const recBadge = document.getElementById('rec-badge');
    const recBadgeSku = document.getElementById('rec-badge-sku');
    const recBadgeWeight = document.getElementById('rec-badge-weight');
    const recTubSku = document.getElementById('rec-tub-sku');
    const recTireOd = document.getElementById('rec-tire-od');
    const recTireWidth = document.getElementById('rec-tire-width');
    const recTreadArea = document.getElementById('rec-tread-area');
    const noticeStatic = document.getElementById('notice-static');
    const noticeBias = document.getElementById('notice-bias');

    // Extrapolator elements
    const extRim = document.getElementById('ext-rim');
    const extWidth = document.getElementById('ext-width');
    const extRatio = document.getElementById('ext-ratio');
    const extBias = document.getElementById('ext-bias');
    const extFlotation = document.getElementById('ext-flotation');
    const extExplanation = document.getElementById('ext-explanation');

    // Fleet elements
    const fleetSteerSelect = document.getElementById('fleet-steer-select');
    const fleetDriveSelect = document.getElementById('fleet-drive-select');
    const fleetTrailerSelect = document.getElementById('fleet-trailer-select');
    const fleetSteerCount = document.getElementById('fleet-steer-count');
    const fleetDriveCount = document.getElementById('fleet-drive-count');
    const fleetTrailerCount = document.getElementById('fleet-trailer-count');
    const fleetTotalTires = document.getElementById('fleet-total-tires');
    const fleetTotalWeight = document.getElementById('fleet-total-weight');
    const fleetBreakdownList = document.getElementById('fleet-breakdown-list');

    // 1. Initialize Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-tab');
            const pane = document.getElementById(targetId);
            if (pane) pane.classList.add('active');
        });
    });

    // 2. Initialize Unit Switcher
    document.querySelectorAll('.unit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.unit-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentUnit = btn.getAttribute('data-unit');
            if (currentTire) updateResultCard(currentTire);
        });
    });

    // 3. Initialize Theme Toggle & Persistence
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = themeBtn ? themeBtn.querySelector('svg') : null;

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem('opentirebalance_theme', theme);
        } catch (e) {}

        if (themeIcon) {
            if (theme === 'light') {
                // Sun Icon
                themeIcon.innerHTML = `
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
                `;
                themeBtn.setAttribute('title', 'Switch to Dark Mode');
            } else {
                // Moon Icon
                themeIcon.innerHTML = `
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
                `;
                themeBtn.setAttribute('title', 'Switch to Light Mode');
            }
        }
    }

    // Load initial theme from localStorage
    const savedTheme = localStorage.getItem('opentirebalance_theme') || 'dark';
    applyTheme(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }

    // 4. Populate Cascade Rims
    function populateRims() {
        const rims = calc.getRims();
        selectRim.innerHTML = '<option value="">&darr; Select Rim Diameter &darr;</option>';
        rims.forEach(rim => {
            const opt = document.createElement('option');
            opt.value = rim;
            opt.textContent = `${rim}" Rim`;
            selectRim.appendChild(opt);
        });
    }
    populateRims();

    selectRim.addEventListener('change', () => {
        const rimVal = selectRim.value;
        selectRatio.innerHTML = '<option value="">&darr; Select Aspect Ratio &darr;</option>';
        selectWidth.innerHTML = '<option value="">&darr; Select Width &darr;</option>';
        selectRatio.disabled = !rimVal;
        selectWidth.disabled = true;

        if (rimVal) {
            const ratios = calc.getRatios(rimVal);
            ratios.forEach(r => {
                const opt = document.createElement('option');
                opt.value = r;
                opt.textContent = r === 'n/a' ? 'Standard Commercial (88%)' : r;
                selectRatio.appendChild(opt);
            });
        }
    });

    selectRatio.addEventListener('change', () => {
        const rimVal = selectRim.value;
        const ratioVal = selectRatio.value;
        selectWidth.innerHTML = '<option value="">&darr; Select Width &darr;</option>';
        selectWidth.disabled = !ratioVal;

        if (rimVal && ratioVal) {
            const widths = calc.getWidths(rimVal, ratioVal);
            widths.forEach(w => {
                const opt = document.createElement('option');
                opt.value = w;
                opt.textContent = w;
                selectWidth.appendChild(opt);
            });
        }
    });

    selectWidth.addEventListener('change', () => {
        const rimVal = selectRim.value;
        const ratioVal = selectRatio.value;
        const widthVal = selectWidth.value;

        if (rimVal && ratioVal && widthVal) {
            const found = calc.lookupTire(rimVal, ratioVal, widthVal);
            if (found) {
                displayTireResult(found);
            }
        }
    });

    // 5. Autocomplete Fuzzy Search
    searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim();
        if (q.length < 2) {
            searchResults.style.display = 'none';
            searchResults.innerHTML = '';
            return;
        }

        const matches = calc.search(q, 8);
        if (matches.length === 0) {
            searchResults.innerHTML = '<div style="padding: 0.85rem 1rem; color: var(--text-muted); font-size: 0.9rem;">No matching tire in catalog. Switch to Extrapolator tab for custom dimensions.</div>';
            searchResults.style.display = 'block';
            return;
        }

        searchResults.innerHTML = '';
        matches.forEach(item => {
            const div = document.createElement('div');
            div.className = 'search-item';
            div.innerHTML = `
                <div>
                    <div class="search-item-size">${item.size}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${item.tier} • ${item.od_mm} mm OD</div>
                </div>
                <div class="search-item-sku" style="background-color: ${item.color_hex};">
                    ${item.sku} (${currentUnit === 'metric' ? item.grams + 'g' : item.ounces + 'oz'})
                </div>
            `;
            div.addEventListener('click', () => {
                displayTireResult(item);
                searchResults.style.display = 'none';
                searchInput.value = item.size;
            });
            searchResults.appendChild(div);
        });

        searchResults.style.display = 'block';
    });

    // Close search dropdown on click outside
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });

    // 6. Display Result Function
    function displayTireResult(tire) {
        currentTire = tire;
        updateResultCard(tire);
        visualizer.render(tire);
    }

    function updateResultCard(tire) {
        recTireSize.textContent = tire.size;
        recBadgeSku.textContent = tire.sku;

        if (currentUnit === 'metric') {
            recBadgeWeight.textContent = `${tire.grams} g`;
            recTireOd.textContent = `${tire.od_mm} mm`;
            recTireWidth.textContent = `${tire.w_mm} mm`;
        } else {
            recBadgeWeight.textContent = `${tire.ounces} oz`;
            recTireOd.textContent = `${(tire.od_mm / 25.4).toFixed(1)}"`;
            recTireWidth.textContent = `${(tire.w_mm / 25.4).toFixed(1)}"`;
        }

        recBadge.style.backgroundColor = tire.color_hex;
        recTreadArea.textContent = `${tire.tread_area_m2} m²`;
        recTubSku.textContent = tire.tub_sku || 'N/A';

        // Notes / alerts
        noticeStatic.style.display = tire.static_balance_required ? 'flex' : 'none';
        noticeBias.style.display = tire.is_bias_ply ? 'flex' : 'none';
    }

    // 7. Universal Extrapolator Controller
    function runExtrapolation() {
        const width = extWidth.value;
        const ratio = extRatio.value;
        const rim = extRim.value;
        const isBias = extBias.checked;
        const isFlot = extFlotation.checked;

        if (!width || !rim) return;

        const result = calc.extrapolateTire({
            width: width,
            aspectRatio: ratio,
            rim: rim,
            isBiasPly: isBias,
            isFlotation: isFlot
        });

        displayTireResult(result);

        // Render explanation
        extExplanation.innerHTML = result.explanation.map(step => `<li>${step}</li>`).join('');
    }

    [extWidth, extRatio, extRim, extBias, extFlotation].forEach(elem => {
        if (elem) elem.addEventListener('input', runExtrapolation);
    });

    // 8. Fleet Manager Controller
    function populateFleetSelects() {
        const popularSizes = [
            '315/80R22.5', '295/80R22.5', '385/65R22.5', '315/70R22.5',
            '11R22.5', '12R22.5', '275/70R22.5', '445/45R19.5', '235/75R17.5'
        ];

        [fleetSteerSelect, fleetDriveSelect, fleetTrailerSelect].forEach(sel => {
            if (!sel) return;
            sel.innerHTML = '<option value="">-- Choose Pneu / Tire Size --</option>';
            popularSizes.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s;
                opt.textContent = s;
                sel.appendChild(opt);
            });
        });

        fleetSteerSelect.value = '315/80R22.5';
        fleetDriveSelect.value = '315/80R22.5';
        fleetTrailerSelect.value = '385/65R22.5';
    }
    populateFleetSelects();

    function updateFleetSummary() {
        const steerSize = fleetSteerSelect.value;
        const driveSize = fleetDriveSelect.value;
        const trailerSize = fleetTrailerSelect.value;

        const sCount = parseInt(fleetSteerCount.value) || 0;
        const dCount = parseInt(fleetDriveCount.value) || 0;
        const tCount = parseInt(fleetTrailerCount.value) || 0;

        const steerTire = steerSize ? calc.search(steerSize, 1)[0] : null;
        const driveTire = driveSize ? calc.search(driveSize, 1)[0] : null;
        const trailerTire = trailerSize ? calc.search(trailerSize, 1)[0] : null;

        const fleetResult = calc.calculateFleet({
            steerTire: steerTire,
            driveTire: driveTire,
            trailerTire: trailerTire,
            steerCount: sCount,
            driveCount: dCount,
            trailerCount: tCount
        });

        fleetTotalTires.textContent = fleetResult.totalTires;
        if (currentUnit === 'metric') {
            fleetTotalWeight.textContent = `${fleetResult.totalKg} kg (${fleetResult.totalGrams} g)`;
        } else {
            fleetTotalWeight.textContent = `${fleetResult.totalLbs} lbs (${fleetResult.totalOunces} oz)`;
        }

        // Breakdown list
        fleetBreakdownList.innerHTML = '';
        Object.values(fleetResult.bagBreakdown).forEach(item => {
            const li = document.createElement('div');
            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.style.alignItems = 'center';
            li.style.padding = '0.5rem 0.75rem';
            li.style.borderBottom = '1px solid var(--border-glass)';
            li.innerHTML = `
                <div style="display:flex; align-items:center; gap:0.5rem;">
                    <span style="display:inline-block; width:12px; height:12px; border-radius:50%; background:${item.meta.color_hex};"></span>
                    <strong>${item.sku}</strong> (${currentUnit === 'metric' ? item.meta.grams + 'g' : item.meta.ounces + 'oz'})
                </div>
                <div>
                    <strong>${item.count} bags</strong> (${currentUnit === 'metric' ? item.totalGrams + ' g' : (item.totalGrams * 0.035274).toFixed(1) + ' oz'})
                    ${item.meta.tub_sku ? `<span style="margin-left:0.5rem; font-size:0.75rem; color:var(--accent-orange);">(Tub: ${item.meta.tub_sku})</span>` : ''}
                </div>
            `;
            fleetBreakdownList.appendChild(li);
        });
    }

    [fleetSteerSelect, fleetDriveSelect, fleetTrailerSelect, fleetSteerCount, fleetDriveCount, fleetTrailerCount].forEach(elem => {
        if (elem) elem.addEventListener('change', updateFleetSummary);
    });

    // Default Load: Load first popular tire (315/80R22.5)
    const initialTire = calc.search('315/80R22.5', 1)[0] || calc.tires[0];
    if (initialTire) {
        displayTireResult(initialTire);
        selectRim.value = initialTire.rim;
        selectRim.dispatchEvent(new Event('change'));
        selectRatio.value = initialTire.aspect_ratio;
        selectRatio.dispatchEvent(new Event('change'));
        selectWidth.value = initialTire.width;
    }

    updateFleetSummary();
});
