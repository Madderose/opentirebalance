/**
 * OpenTireBalance — Calculation & Physics Extrapolation Engine
 * MIT License (c) 2026 OpenTireBalance Contributors
 */

(function (window) {
    'use strict';

    const SKU_ORDER = ['LTP60', 'LTP100', 'LTP150', 'LTP200', 'MTP250', 'MTP300', 'MTP400', 'MTP500', 'DPP600', 'DPP700'];

    class TireCalculator {
        constructor() {
            this.tires = [];
            this.skus = {};
            this.searchIndex = new Map();
            this.rims = [];
            this.rimRatioWidthMap = {};
            this.isInitialized = false;
        }

        init() {
            if (this.isInitialized) return;

            if (window.TIRES_DATA && window.SKUS_METADATA) {
                this.tires = window.TIRES_DATA;
                this.skus = window.SKUS_METADATA;
                this.buildIndexes();
                this.isInitialized = true;
            } else {
                console.warn('Tires data or SKUs metadata not loaded yet.');
            }
        }

        buildIndexes() {
            const rimsSet = new Set();
            this.rimRatioWidthMap = {};

            this.tires.forEach(t => {
                const normSize = this.normalizeSearchKey(t.size);
                this.searchIndex.set(normSize, t);

                // Add raw and alternate keys
                this.searchIndex.set(this.normalizeSearchKey(t.raw_size), t);

                const rim = t.rim;
                rimsSet.add(rim);

                const rimKey = String(rim);
                const ratioKey = String(t.aspect_ratio);
                const widthKey = String(t.width);

                if (!this.rimRatioWidthMap[rimKey]) {
                    this.rimRatioWidthMap[rimKey] = {};
                }
                if (!this.rimRatioWidthMap[rimKey][ratioKey]) {
                    this.rimRatioWidthMap[rimKey][ratioKey] = [];
                }
                if (!this.rimRatioWidthMap[rimKey][ratioKey].includes(widthKey)) {
                    this.rimRatioWidthMap[rimKey][ratioKey].push(widthKey);
                }
            });

            this.rims = Array.from(rimsSet).sort((a, b) => a - b);
        }

        normalizeSearchKey(str) {
            if (!str) return '';
            return str
                .toUpperCase()
                .replace(/[\s\/\*\-\,\_]/g, '')
                .replace(/\.00/g, '')
                .replace(/R/g, '');
        }

        search(query, limit = 10) {
            this.init();
            if (!query || query.trim().length === 0) return [];

            const cleanQ = this.normalizeSearchKey(query);
            const results = [];
            const seen = new Set();

            // 1. Direct or startsWith matches
            for (const t of this.tires) {
                const normSize = this.normalizeSearchKey(t.size);
                if (normSize === cleanQ || normSize.startsWith(cleanQ)) {
                    if (!seen.has(t.size)) {
                        seen.add(t.size);
                        results.push({ tire: t, score: 100 });
                    }
                }
                if (results.length >= limit) break;
            }

            // 2. Contains matches
            if (results.length < limit) {
                for (const t of this.tires) {
                    const normSize = this.normalizeSearchKey(t.size);
                    if (normSize.includes(cleanQ) && !seen.has(t.size)) {
                        seen.add(t.size);
                        results.push({ tire: t, score: 50 });
                    }
                    if (results.length >= limit) break;
                }
            }

            return results.map(r => this.enrichTire(r.tire));
        }

        getRims() {
            this.init();
            return this.rims;
        }

        getRatios(rim) {
            this.init();
            const rimKey = String(rim);
            if (!this.rimRatioWidthMap[rimKey]) return [];
            return Object.keys(this.rimRatioWidthMap[rimKey]).sort((a, b) => {
                const numA = parseFloat(a);
                const numB = parseFloat(b);
                if (isNaN(numA)) return 1;
                if (isNaN(numB)) return -1;
                return numA - numB;
            });
        }

        getWidths(rim, ratio) {
            this.init();
            const rimKey = String(rim);
            const ratioKey = String(ratio);
            if (!this.rimRatioWidthMap[rimKey] || !this.rimRatioWidthMap[rimKey][ratioKey]) return [];
            return this.rimRatioWidthMap[rimKey][ratioKey].slice().sort((a, b) => {
                const numA = parseFloat(a);
                const numB = parseFloat(b);
                if (isNaN(numA)) return 1;
                if (isNaN(numB)) return -1;
                return numA - numB;
            });
        }

        lookupTire(rim, ratio, width) {
            this.init();
            const rimStr = String(rim);
            const ratioStr = String(ratio);
            const widthStr = String(width);

            const found = this.tires.find(t => 
                String(t.rim) === rimStr && 
                String(t.aspect_ratio) === ratioStr && 
                String(t.width) === widthStr
            );

            return found ? this.enrichTire(found) : null;
        }

        enrichTire(tire) {
            const meta = this.skus[tire.sku] || {
                sku: tire.sku,
                grams: 0,
                ounces: 0,
                color_hex: '#888888',
                color_name: 'Unknown',
                tier: 'Standard'
            };

            return {
                ...tire,
                grams: meta.grams,
                ounces: meta.ounces,
                color_hex: meta.color_hex,
                color_name: meta.color_name,
                tier: meta.tier,
                tub_sku: meta.tub_sku,
                is_catalog: true
            };
        }

        /**
         * Extrapolates bead quantity for any unlisted tire using physics continuous regression
         */
        extrapolateTire({ width, aspectRatio, rim, isBiasPly = false, isFlotation = false }) {
            this.init();

            let od_mm = 0;
            let w_mm = 0;
            let rim_inch = parseFloat(rim) || 15;

            if (isFlotation) {
                // width input is OD in inches (e.g. 35"), aspectRatio input is section width in inches (e.g. 12.5")
                const od_inch = parseFloat(width) || 33;
                const width_inch = parseFloat(aspectRatio) || 12.5;
                od_mm = od_inch * 25.4;
                w_mm = width_inch * 25.4;
            } else {
                // Metric standard: width in mm, aspect ratio in %
                w_mm = parseFloat(width) || 205;
                const ar = parseFloat(aspectRatio) || 75;
                od_mm = rim_inch * 25.4 + 2 * (w_mm * (ar / 100.0));
            }

            const tread_area_m2 = Math.PI * (od_mm / 1000.0) * (w_mm / 1000.0);
            const isHeavyCommercial = rim_inch >= 19.5;

            // Theoretical continuous formula
            let m_th = 0;
            if (isHeavyCommercial) {
                m_th = 260.8 * Math.pow(tread_area_m2, 1.41);
            } else {
                m_th = 239.0 * Math.pow(tread_area_m2, 1.26);
            }

            // Bias ply multiplier (+1 bag increment ~ 1.35x)
            const plyFactor = isBiasPly ? 1.35 : 1.0;
            const final_m_th = m_th * plyFactor;

            // Determine best SKU or multi-bag setup
            let recommended_sku = SKU_ORDER[0];
            let min_diff = Infinity;

            for (const s of SKU_ORDER) {
                const target_g = this.skus[s].grams;
                const diff = Math.abs(final_m_th - target_g);
                if (diff < min_diff) {
                    min_diff = diff;
                    recommended_sku = s;
                }
            }

            // If final_m_th > max single bag (667g), compute multi-bag quantity
            const multiBagCount = final_m_th > 700 ? Math.ceil(final_m_th / 596) : 1;
            const meta = this.skus[recommended_sku];

            const i18n = window.OpenTireI18n;
            const explanation = i18n ? [
                i18n.get('ext_area_desc', { area: tread_area_m2.toFixed(3), od: Math.round(od_mm), w: Math.round(w_mm) }),
                i18n.get(isHeavyCommercial ? 'ext_cat_heavy' : 'ext_cat_light'),
                i18n.get('ext_dosage_desc', {
                    g: final_m_th.toFixed(1),
                    oz: (final_m_th * 0.035274).toFixed(1),
                    bias: isBiasPly ? i18n.get('ext_bias_note') : ''
                }),
                i18n.get('ext_pack_desc', { sku: recommended_sku, g: meta.grams, oz: meta.ounces })
            ] : [
                `Tread Casing Surface Area: ${tread_area_m2.toFixed(3)} m² (OD: ${Math.round(od_mm)} mm, Width: ${Math.round(w_mm)} mm).`,
                `Model Category: ${isHeavyCommercial ? 'Commercial Truck / Bus (TBR ≥ 19.5")' : 'Light Truck / 4x4 / Passenger (< 19.5")'}.`,
                `Theoretical Continuous Dosage: ${final_m_th.toFixed(1)} g (${(final_m_th * 0.035274).toFixed(1)} oz)${isBiasPly ? ' (Includes +35% Bias-Ply correction factor)' : ''}.`,
                `Closest Standard Pack: ${recommended_sku} (${meta.grams} g / ${meta.ounces} oz).`
            ];

            return {
                size: isFlotation ? `${width}X${aspectRatio}R${rim}` : `${width}/${aspectRatio}R${rim}`,
                is_catalog: false,
                is_flotation: isFlotation,
                is_bias_ply: isBiasPly,
                od_mm: Math.round(od_mm),
                od_inch: +(od_mm / 25.4).toFixed(1),
                w_mm: Math.round(w_mm),
                w_inch: +(w_mm / 25.4).toFixed(1),
                tread_area_m2: +tread_area_m2.toFixed(3),
                theoretical_grams: +final_m_th.toFixed(1),
                sku: recommended_sku,
                grams: meta.grams,
                ounces: meta.ounces,
                color_hex: meta.color_hex,
                color_name: meta.color_name,
                tier: meta.tier,
                tub_sku: meta.tub_sku,
                multi_bag_count: multiBagCount,
                static_balance_required: (od_mm < 650 && w_mm > 240) || isFlotation,
                explanation: explanation
            };
        }

        /**
         * Computes Fleet / Multi-Axle Bead Requirements
         */
        calculateFleet({ steerTire, driveTire, trailerTire, steerCount = 2, driveCount = 4, trailerCount = 6 }) {
            this.init();

            const axles = [
                { name: 'Steer Axle', tire: steerTire, count: steerCount },
                { name: 'Drive Axle(s)', tire: driveTire, count: driveCount },
                { name: 'Trailer Axle(s)', tire: trailerTire, count: trailerCount }
            ];

            let totalGrams = 0;
            let totalOunces = 0;
            const bagBreakdown = {};

            axles.forEach(ax => {
                if (ax.tire && ax.count > 0) {
                    const sku = ax.tire.sku;
                    const gramsPerTire = ax.tire.grams;
                    const ozPerTire = ax.tire.ounces;

                    totalGrams += gramsPerTire * ax.count;
                    totalOunces += ozPerTire * ax.count;

                    if (!bagBreakdown[sku]) {
                        bagBreakdown[sku] = {
                            sku: sku,
                            meta: this.skus[sku],
                            count: 0,
                            totalGrams: 0
                        };
                    }
                    bagBreakdown[sku].count += ax.count;
                    bagBreakdown[sku].totalGrams += gramsPerTire * ax.count;
                }
            });

            return {
                axles,
                totalTires: steerCount + driveCount + trailerCount,
                totalGrams,
                totalKg: +(totalGrams / 1000).toFixed(2),
                totalOunces: +totalOunces.toFixed(1),
                totalLbs: +(totalOunces / 16).toFixed(2),
                bagBreakdown
            };
        }
    }

    // Export to window
    window.OpenTireCalculator = new TireCalculator();

})(window);
