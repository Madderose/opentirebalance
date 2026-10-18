# OpenTireBalance ⚖️

> **Universal High-Precision Dynamic Tire Balancing Beads Calculator & Physics Extrapolation Engine**  
> *Calculateur Universel de Microbilles d'Équilibrage de Pneus & Moteur d'Extrapolation Physique*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Platform: Web / PWA](https://img.shields.io/badge/Platform-PWA%20Offline-orange.svg)](src/index.html)
[![Tire Database: 1109](https://img.shields.io/badge/Catalog-1109%20Tires-green.svg)](data/normalized_tires.json)

![OpenTireBalance Interface](docs/screenshots/screenshot_opentirebalance.png)

---

## English Summary

**OpenTireBalance** is an open-source, offline-ready web application and calculation engine for dynamic internal tire balancing micro-glass beads. It enables mechanics, fleet managers, and off-road enthusiasts to:
1. **Instantly lookup** the manufacturer-recommended bead dosage for **1,109 catalog tire sizes** across light truck, commercial TBR, and flotation categories.
2. **Extrapolate bead mass** for unlisted, custom, agricultural, or racing tires using continuous physics models based on casing surface area and inertia.
3. **Plan fleet and workshop packaging** (multi-axle steppers, totalization in kg/lbs, and conversion to bulk *Fleet Tubs*).
4. **Visualize tire geometry & bead distribution** with an interactive SVG cross-section.

---

## 1. Physical Principles of Dynamic Tire Balancing

Dynamic balancing with tempered micro-glass beads relies on mechanical resonance and centrifugal displacement:

1. **Centrifugal Force & Initial Imbalance:**  
   Every tire carcass has manufacturing imperfections creating a radial heavy spot of mass $m_b$ at radius $r$:
   $$F_c = m_b \cdot \omega^2 \cdot r$$
2. **Resonant Frequency Crossing:**  
   Below ~35 km/h (22 mph), beads roll freely along the bottom of the tire cavity. Once vehicle speed exceeds the suspension's natural frequency, the wheel's rotation axis shifts from the geometric center to the center of mass.
3. **Self-Centering Migration:**  
   Free-flowing spherical glass beads migrate circumferentially to the lighter side of the tire, neutralizing radial runout and vibration throughout the tire's operational lifespan.

### 1.1 Empirical Mass Extrapolation Formula
Based on non-linear regression across 1,109 verified tire sizes:
* **Tread Casing Surface Area ($A_{\text{tread}}$ in $\text{m}^2$):**
  $$A_{\text{tread}} = \pi \times \frac{OD_{\text{mm}}}{1000} \times \frac{W_{\text{mm}}}{1000}$$
* **Light Truck / 4x4 ($R < 19.5"$) :**
  $$m_{\text{beads}} = 239.0 \times \left(A_{\text{tread}}\right)^{1.26} \quad [\text{grams}]$$
* **Commercial Heavy Truck / TBR ($R \ge 19.5"$) :**
  $$m_{\text{beads}} = 260.8 \times \left(A_{\text{tread}}\right)^{1.41} \quad [\text{grams}]$$
* **Bias-Ply / Retread Multiplier:**
  $$m_{\text{final}} = m_{\text{beads}} \times 1.35 \quad (\text{equivalent to }+1\text{ pack size})$$

---

## 2. Packaging & SKU Matrix

| SKU Bag | SKU Fleet Tub | Mass (g) | Mass (oz) | Official Color | Hex Code | Typical Applications |
| :--- | :--- | :---: | :---: | :--- | :---: | :--- |
| **LTP60** | — | **57 g** | 2.0 oz | Aluminum Grey | `#a4a7a9` | Small passenger, drag slicks, light trailer |
| **LTP100** | LFP100 | **85 g** | 3.0 oz | Plum Burgundy | `#812064` | Light truck, compact SUV (15"-16") |
| **LTP150** | LFP150 | **128 g** | 4.5 oz | Teal Green | `#47967f` | Standard 4x4, full-size SUV, vans |
| **LTP200** | LFP200 | **185 g** | 6.5 oz | Safety Orange | `#f37021` | Heavy 4x4, 33"-35" flotation tires |
| **MTP250** | MFP250 | **240 g** | 8.5 oz | Crimson Red | `#e44132` | Medium commercial (17.5"-19.5"), 37" |
| **MTP300** | MFP300 | **300 g** | 10.5 oz | Amber Yellow | `#eeb41e` | 22.5" low-profile commercial truck |
| **MTP400** | MFP400 | **370 g** | 13.0 oz | Royal Blue | `#0054a6` | Long haul line (295/80, 315/70) |
| **MTP500** | MFP500 | **454 g** | 16.0 oz | Lime Green | `#9bc13c` | Vocational / Severe service (315/80, 385/65) |
| **DPP600** | DFP600 | **596 g** | 21.0 oz | Slate Blue | `#87a7ab` | Super Single / Wide Base (425/65, 445/50) |
| **DPP700** | DFP700 | **667 g** | 23.5 oz | Golden Sand | `#cfa980` | Extreme Super Single (445/65, 495/70) |

---

## 3. Project Structure

```
Projet_Tire_Balance_Calculator/
│
├── LICENSE                    # MIT License
├── README.md                  # Documentation & Theory
├── .gitignore
│
├── data/                      # Extracted & Normalized Datasets
│   ├── normalized_tires.json  # 1,109 verified tires
│   ├── skus_metadata.json     # 10 SKUs, color codes, masses
│   └── raw/                   # Raw APK & API extracts
│
├── src/                       # Web Application (PWA)
│   ├── index.html             # Main responsive web interface
│   ├── css/
│   │   └── style.css          # Modern dark/light design system
│   ├── js/
│   │   ├── tires-data.js      # Embedded offline dataset
│   │   ├── calculator.js      # Core calculation & extrapolation engine
│   │   ├── visualizer.js      # SVG tire & bead dynamic visualizer
│   │   └── app.js             # UI controller & event handlers
│   └── assets/
│       └── manifest.json      # PWA Web App manifest
│
└── tools/                     # Python Automation & Validation Tools
    ├── extract_data.py        # Dataset extraction & normalization
    ├── test_extrapolation.py  # Physics regression test suite
    └── generate_js_data.py    # Embedded data generator
```

---

## 4. How to Run Locally

Because the web application is built with modern zero-dependency vanilla web standards, it can be run **directly in any browser**:

1. Simply double-click or open `src/index.html` in Chrome, Firefox, Safari, or Edge.
2. Or serve it via any static local HTTP server:
   ```bash
   # Python HTTP Server
   python -m http.server 8080 --directory src
   ```
   Then open `http://localhost:8080`.

---

## 5. Public Git Synchronization

To sync this project with your public GitHub repository:

```bash
cd "c:\Users\hoppj\SynologyDrive\01_Projets\Projet_Tire_Balance_Calculator"
git init
git add .
git commit -m "feat: initial release of OpenTireBalance calculator & extrapolation engine"
git branch -M main
git remote add origin https://github.com/<your-username>/opentirebalance.git
git push -u origin main
```

---

* **License:** Distributed under the **MIT License**.
* **Repository:** [https://github.com/jonashopp/opentirebalance](https://github.com/jonashopp/opentirebalance)
* **Bilingual Support:** 100% French (`fr`) and English (`en`) localized interfaces with instant dynamic switching and persistent preferences.
* **Accessibility (a11y) & Ally Norms:** Full WCAG 2.1 AA compliant contrast ratios, accessible modal dialog with focus management, keyboard navigation (Escape to close, Tab navigation), and zero tracking cookies.
* **Disclaimer & Trademarks Notice:**
  * **MAGNUM+®** is a registered trademark of **Martins Industries Inc.** and **Martins Europe BV**.
  * Other third-party marks, including Counteract®, Equal®, and Michelin®, remain the exclusive property of their respective trademark holders.
  * **OpenTireBalance** is an independent, non-affiliated open-source educational and engineering calculation tool. It is not endorsed, certified, or sponsored by Martins Industries or tire manufacturers.
  * Calculations are provided for reference. Workshop mechanics and fleet operators must always consult OEM tire load ratings, wheel manufacturer specifications, and safety guidelines for pressurized tire inflation.
