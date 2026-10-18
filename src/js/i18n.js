/**
 * OpenTireBalance — Internationalization (i18n) Module
 * Complete French (fr) & English (en) Locales
 * MIT License (c) 2026 OpenTireBalance Contributors
 */

(function (window) {
    'use strict';

    const translations = {
        en: {
            // Header & Brand
            app_title: "OpenTireBalance",
            app_tagline: "Universal Dynamic Tire Balancing Beads Calculator & Extrapolation Engine",
            unit_metric: "Metric (g / mm)",
            unit_imperial: "Imperial (oz / in)",
            theme_toggle_dark: "Switch to Dark Mode",
            theme_toggle_light: "Switch to Light Mode",
            github_repo: "GitHub Repository",

            // Tabs
            tab_catalog: "Tire Catalog & Lookup",
            tab_extrapolator: "Universal Extrapolator (Physics)",
            tab_fleet: "Fleet & Workshop Manager",
            tab_science: "Science & Guidelines",

            // Catalog Tab
            catalog_card_title: "Select or Search Tire Size",
            catalog_card_subtitle: "Search across 1,109 verified manufacturer application chart sizes",
            search_placeholder: "Quick search: e.g. 315/80R22.5, 35X12.5, 11R22.5...",
            search_no_results: "No matching tire in catalog. Switch to Extrapolator tab for custom dimensions.",
            or_filter_step: "Or Filter Step-by-Step",
            label_rim: "1. Rim Diameter",
            select_rim_default: "↓ Select Rim Diameter ↓",
            rim_unit_suffix: "\" Rim",
            label_ratio: "2. Aspect Ratio",
            select_ratio_default: "↓ Select Aspect Ratio ↓",
            select_ratio_first: "↓ Select Rim First ↓",
            ratio_standard_commercial: "Standard Commercial (88%)",
            label_width: "3. Tire Width",
            select_width_default: "↓ Select Width ↓",
            select_width_first: "↓ Select Ratio First ↓",

            // Recommendation Card
            recommended_dosage: "Recommended Dosage",
            metric_outer_diameter: "Outer Diameter",
            metric_section_width: "Section Width",
            metric_fleet_tub_sku: "Fleet Tub SKU",
            metric_tread_area: "Tread Area",
            notice_static_title: "Static Pre-Balance Recommended:",
            notice_static_desc: "Due to low profile or aggressive width, use beads in combination with an initial static wheel weight balance.",
            notice_bias_title: "Bias-Ply / Heavy Casing:",
            notice_bias_desc: "Dosage increased by +1 pack size (+35%) to compensate for heavier diagonal carcass imbalances.",

            // Universal Extrapolator
            ext_card_title: "Universal Physics Extrapolator",
            ext_card_subtitle: "Calculate optimal bead mass for custom, prototype, racing or agricultural tires",
            ext_flotation_checkbox: "Flotation format (e.g. 37\" OD × 13.5\" Width)",
            ext_bias_checkbox: "Bias-Ply / Heavy Ply Casing (+35%)",
            ext_width_label: "Tire Width (mm or inches in flotation mode)",
            ext_ratio_label: "Aspect Ratio (%) or Flotation Width (inches)",
            ext_rim_label: "Rim Diameter (inches)",
            ext_physics_title: "Physics & Mathematical Breakdown",
            ext_physics_subtitle: "Real-time derivation based on surface area and casing inertia",
            ext_instructions: "Adjust input values on the left to compute live physics extrapolation.",
            ext_formulas_title: "Governing Formulas:",
            
            // Extrapolation dynamic phrases
            ext_area_desc: "Tread Casing Surface Area: {area} m² (OD: {od} mm, Width: {w} mm).",
            ext_cat_heavy: "Model Category: Commercial Truck / Bus (TBR ≥ 19.5\").",
            ext_cat_light: "Model Category: Light Truck / 4x4 / Passenger (< 19.5\").",
            ext_dosage_desc: "Theoretical Continuous Dosage: {g} g ({oz} oz){bias}.",
            ext_bias_note: " (Includes +35% Bias-Ply correction factor)",
            ext_pack_desc: "Closest Standard Pack: {sku} ({g} g / {oz} oz).",

            // Fleet Manager
            fleet_card_title: "Vehicle & Axle Configuration",
            fleet_card_subtitle: "Configure wheels per axle to compute workshop bulk quantities",
            fleet_steer_axle: "Steer Axle (Directional)",
            fleet_drive_axle: "Drive Axle(s) (Dual Wheels)",
            fleet_trailer_axle: "Trailer Axle(s) (Semi-Trailer)",
            fleet_choose_tire: "-- Choose Tire Size --",
            fleet_tires_unit: "tires",
            fleet_summary_title: "Workshop Packaging Summary",
            fleet_summary_subtitle: "Optimal distribution between individual insert bags and Fleet Tubs",
            fleet_total_wheels: "Total Vehicle Wheels",
            fleet_total_mass: "Total Bead Mass",
            fleet_required_bags: "Required Insert Bags & Fleet Tubs:",
            fleet_bags_label: "bags",
            fleet_tub_label: "Tub:",

            // Science & Guidelines Tab
            science_title: "How Dynamic Balancing Beads Work",
            science_subtitle: "Scientific principles and installation procedure",
            step_1_title: "TOSS",
            step_1_desc: "Drop the pre-measured self-opening bag straight into the unmounted tire cavity.",
            step_2_title: "MOUNT",
            step_2_desc: "Mount the tire onto the wheel rim following standard mechanical workshop procedures.",
            step_3_title: "INFLATE",
            step_3_desc: "Inflate to manufacturer specified pressure using dry compressed air.",
            step_4_title: "DRIVE",
            step_4_desc: "As wheels spin, centrifugal force continuously shifts beads opposite the heavy spot.",
            tpms_title: "TPMS & CTIS Compatibility",
            tpms_desc: "High-precision tempered micro-glass beads are 100% compatible with Tire Pressure Monitoring Sensors (TPMS) and Central Tire Inflation Systems (CTIS). The spherical beads do not generate dust and will not damage inner liners, wheel alloy surfaces, or sensor valves.",
            bias_title: "Bias-Ply & Retread Rule",
            bias_desc: "Bias-ply tires and heavy vocational retreads exhibit significantly higher casing stiffness and inherent manufacturing mass asymmetry. For these tires, always select one bag size larger than the standard radial recommendation (+35% mass).",

            // Footer & Disclaimer Modal
            footer_license: "OpenTireBalance • Open-Source Tire Balance Calculator (MIT License)",
            footer_github: "GitHub Repository",
            footer_disclaimer_link: "Legal Disclaimer & Ally Norms",
            modal_title: "Legal Disclaimer, Trademarks & Ally Standards",
            modal_close: "Close",
            modal_trademarks_title: "Trademarks & Attribution Notice",
            modal_trademarks_text: "MAGNUM+® is a registered trademark of Martins Industries Inc. and Martins Europe BV. Other third-party trademarks, including Counteract®, Equal®, and Michelin®, belong to their respective holders. OpenTireBalance is an independent open-source educational, scientific, and workshop engineering utility. It is not sponsored, endorsed, affiliated with, or certified by Martins Industries or any tire manufacturer.",
            modal_liability_title: "Technical & Workshop Safety Disclaimer",
            modal_liability_text: "Calculations, continuous extrapolations, and SKU suggestions are generated based on empirical mechanical models and public technical reference charts. Workshop technicians and mechanics must verify tire load indices, speed ratings, and rim compatibility in accordance with OEM service manuals. The authors and contributors assume no liability for improper bead application, casing overpressure, or mechanical failure.",
            modal_ally_title: "Accessibility (a11y) & Inclusivity Norms",
            modal_ally_text: "This application is designed in compliance with Web Content Accessibility Guidelines (WCAG 2.1 AA), featuring high-contrast themes, fully navigable keyboard focus, screen-reader compatible semantic markup, and zero tracking cookies."
        },

        fr: {
            // Header & Brand
            app_title: "OpenTireBalance",
            app_tagline: "Calculateur Universel de Microbilles d'Équilibrage de Pneus & Moteur d'Extrapolation Physique",
            unit_metric: "Métrique (g / mm)",
            unit_imperial: "Impérial (oz / in)",
            theme_toggle_dark: "Passer en Mode Sombre",
            theme_toggle_light: "Passer en Mode Clair",
            github_repo: "Dépôt GitHub",

            // Tabs
            tab_catalog: "Catalogue & Recherche",
            tab_extrapolator: "Extrapolateur Universel (Physique)",
            tab_fleet: "Gestionnaire de Flotte & Atelier",
            tab_science: "Science & Procédure de Montage",

            // Catalog Tab
            catalog_card_title: "Sélectionner ou Rechercher une Dimension",
            catalog_card_subtitle: "Recherchez parmi 1 109 dimensions homologuées du tableau d'application",
            search_placeholder: "Recherche rapide : ex. 315/80R22.5, 35X12.5, 11R22.5...",
            search_no_results: "Aucun pneu correspondant dans le catalogue. Utilisez l'onglet Extrapolateur pour un calcul sur-mesure.",
            or_filter_step: "Ou Filtrez par Étape",
            label_rim: "1. Diamètre de Jante",
            select_rim_default: "↓ Choisir le Diamètre de Jante ↓",
            rim_unit_suffix: "\" Jante",
            label_ratio: "2. Série / Ratio d'Aspect",
            select_ratio_default: "↓ Choisir la Série / Ratio ↓",
            select_ratio_first: "↓ Choisissez la Jante d'Abord ↓",
            ratio_standard_commercial: "Commercial Standard (88%)",
            label_width: "3. Largeur du Pneu",
            select_width_default: "↓ Choisir la Largeur ↓",
            select_width_first: "↓ Choisissez la Série d'Abord ↓",

            // Recommendation Card
            recommended_dosage: "Dosage Recommandé",
            metric_outer_diameter: "Diamètre Hors-Tout",
            metric_section_width: "Largeur de Section",
            metric_fleet_tub_sku: "Réf. Fût Flotte",
            metric_tread_area: "Surface de Caisse",
            notice_static_title: "Pré-Équilibrage Statique Recommandé :",
            notice_static_desc: "En raison d'un profil bas ou d'une largeur agressive, utilisez les microbilles en combinaison avec un équilibrage initial à la masse.",
            notice_bias_title: "Carcasse Diagonale (Bias-Ply) / Rechapé :",
            notice_bias_desc: "Dosage majoré d'une taille de sachet (+35%) pour compenser le balourd structurel plus élevé.",

            // Universal Extrapolator
            ext_card_title: "Extrapolateur Physique Universel",
            ext_card_subtitle: "Calculez la masse de microbilles pour tout pneu sur-mesure, agraire, prototype ou compétition",
            ext_flotation_checkbox: "Format Flotation US (ex. 37\" Diamètre × 13.5\" Largeur)",
            ext_bias_checkbox: "Carcasse Diagonale / Rechapé Lourd (+35%)",
            ext_width_label: "Largeur du pneu (mm ou pouces en mode flotation)",
            ext_ratio_label: "Série / Rapport d'aspect (%) ou Largeur flotation (pouces)",
            ext_rim_label: "Diamètre de jante (pouces)",
            ext_physics_title: "Décomposition Physique & Mathématique",
            ext_physics_subtitle: "Calcul dynamique en temps réel basé sur la surface développée et l'inertie",
            ext_instructions: "Modifiez les paramètres à gauche pour visualiser l'extrapolation physique en direct.",
            ext_formulas_title: "Formules Physiques Appliquées :",
            
            // Extrapolation dynamic phrases
            ext_area_desc: "Surface Développée de Carcasse : {area} m² (OD : {od} mm, Largeur : {w} mm).",
            ext_cat_heavy: "Modèle Appliqué : Poids Lourds & Autocars (TBR ≥ 19.5\").",
            ext_cat_light: "Modèle Appliqué : Véhicules Légers / 4x4 / SUV (< 19.5\").",
            ext_dosage_desc: "Dosage Continu Théorique : {g} g ({oz} oz){bias}.",
            ext_bias_note: " (Inclut la majoration +35% Carcasse Diagonale)",
            ext_pack_desc: "Conditionnement Homologué le Plus Proche : {sku} ({g} g / {oz} oz).",

            // Fleet Manager
            fleet_card_title: "Configuration des Véhicules & Essieux",
            fleet_card_subtitle: "Configurez les pneumatiques par essieu pour calculer les besoins en atelier",
            fleet_steer_axle: "Essieu Directeur (Steer Axle)",
            fleet_drive_axle: "Essieu(x) Moteur(s) Jumelé(s)",
            fleet_trailer_axle: "Essieu(x) Remorque / Semi",
            fleet_choose_tire: "-- Choisir la Dimension --",
            fleet_tires_unit: "pneus",
            fleet_summary_title: "Synthèse Conditionnement Atelier",
            fleet_summary_subtitle: "Répartition optimale entre sachets individuels et fûts de flotte (Fleet Tubs)",
            fleet_total_wheels: "Total Roues Véhicule",
            fleet_total_mass: "Masse Totale de Microbilles",
            fleet_required_bags: "Sachets & Fûts Requis :",
            fleet_bags_label: "sachets",
            fleet_tub_label: "Fût :",

            // Science & Guidelines Tab
            science_title: "Fonctionnement de l'Équilibrage Dynamique",
            science_subtitle: "Principes physiques et procédure d'installation en atelier",
            step_1_title: "INSÉRER",
            step_1_desc: "Déposer le sachet doseur scellé directement à l'intérieur de la cavité du pneu démonté.",
            step_2_title: "MONTER",
            step_2_desc: "Monter le pneu sur la jante en suivant les règles de l'art de l'atelier mécanique.",
            step_3_title: "GONFLER",
            step_3_desc: "Gonfler à la pression recommandée par le manufacturier avec de l'air comprimé sec.",
            step_4_title: "ROULER",
            step_4_desc: "En rotation, la force centrifuge répartit en continu les microbilles à l'opposé du point lourd.",
            tpms_title: "Compatibilité Capteurs TPMS & Télégonflage (C.T.I.S.)",
            tpms_desc: "Les microbilles de verre trempé de haute précision sont 100% compatibles avec les capteurs de pression TPMS et les systèmes de gonflage centralisé C.T.I.S. Parfaitement sphériques et sans poussière, elles n'endommagent ni le calandrage intérieur (liner), ni les jantes aluminium, ni les valves électroniques.",
            bias_title: "Règle Carcasses Diagonales (Bias-Ply) & Rechapés",
            bias_desc: "Les pneus à carcasse diagonale et les rechapés de chantier présentent une rigidité et une dissymétrie de masse nettement supérieures. Pour ces pneus, choisissez systématiquement la taille de sachet immédiatement supérieure (+35% de masse).",

            // Footer & Disclaimer Modal
            footer_license: "OpenTireBalance • Logiciel Open-Source (Licence MIT)",
            footer_github: "Dépôt GitHub",
            footer_disclaimer_link: "Mentions Légales & Normes Ally",
            modal_title: "Mentions Légales, Propriété Intellectuelle & Normes Ally",
            modal_close: "Fermer",
            modal_trademarks_title: "Marques Déposées & Avis d'Attribution",
            modal_trademarks_text: "MAGNUM+® est une marque déposée de Martins Industries Inc. et Martins Europe BV. Les autres marques citées, notamment Counteract®, Equal® et Michelin®, appartiennent à leurs détenteurs respectifs. OpenTireBalance est un utilitaire open source indépendant à visée éducative et technique. Il n'est ni affilié, ni sponsorisé, ni certifié par Martins Industries ou un quelconque manufacturier de pneumatiques.",
            modal_liability_title: "Avertissement Technique & Responsabilité d'Atelier",
            modal_liability_text: "Les calculs, extrapolations continues et correspondances de sachets sont établis sur la base de modèles de mécanique vibratoire et de chartes publiques. Les monteurs et techniciens d'atelier doivent vérifier les indices de charge, les vitesses maximales et la conformité des jantes conformément aux manuels d'atelier constructeur. Les auteurs et contributeurs déclinent toute responsabilité en cas d'erreur de dosage ou de défaillance mécanique.",
            modal_ally_title: "Accessibilité Numérique (a11y) & Normes Inclusives",
            modal_ally_text: "Cette application respecte les critères d'accessibilité WCAG 2.1 AA : contraste colorimétrique certifié, navigation intégrale au clavier, balisage sémantique pour lecteurs d'écran et absence totale de cookies pisteurs ou de profilage."
        }
    };

    class I18nManager {
        constructor() {
            this.currentLang = 'fr'; // Default to French
        }

        init() {
            // Read saved language or browser preference
            const saved = localStorage.getItem('opentirebalance_lang');
            if (saved && (saved === 'fr' || saved === 'en')) {
                this.currentLang = saved;
            } else {
                const navLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
                this.currentLang = navLang.startsWith('fr') ? 'fr' : 'en';
            }
            this.applyLanguage(this.currentLang);
        }

        setLanguage(lang) {
            if (lang !== 'fr' && lang !== 'en') return;
            this.currentLang = lang;
            try {
                localStorage.setItem('opentirebalance_lang', lang);
            } catch (e) {}
            this.applyLanguage(lang);
        }

        get(key, params = {}) {
            let text = translations[this.currentLang][key] || translations['en'][key] || key;
            for (const [k, v] of Object.entries(params)) {
                text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
            }
            return text;
        }

        applyLanguage(lang) {
            document.documentElement.setAttribute('lang', lang);

            // Update all DOM elements with data-i18n
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                el.textContent = this.get(key);
            });

            // Update placeholders
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                el.setAttribute('placeholder', this.get(key));
            });

            // Update titles / aria-labels
            document.querySelectorAll('[data-i18n-title]').forEach(el => {
                const key = el.getAttribute('data-i18n-title');
                el.setAttribute('title', this.get(key));
            });
            document.querySelectorAll('[data-i18n-aria]').forEach(el => {
                const key = el.getAttribute('data-i18n-aria');
                el.setAttribute('aria-label', this.get(key));
            });

            // Update language switcher buttons state
            document.querySelectorAll('.lang-btn').forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
            });

            // Dispatch global event for components needing rerender
            window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
        }
    }

    window.OpenTireI18n = new I18nManager();

})(window);
