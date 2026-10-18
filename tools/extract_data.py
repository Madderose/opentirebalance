import json
import sqlite3
import os
import shutil

PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
DATA_DIR = os.path.join(PROJECT_ROOT, 'data')
RAW_DIR = os.path.join(DATA_DIR, 'raw')
SRC_DATA_DIR = os.path.join(PROJECT_ROOT, 'src', 'data')
os.makedirs(SRC_DATA_DIR, exist_ok=True)
os.makedirs(RAW_DIR, exist_ok=True)

# 1. Compile SKUs metadata
skus_metadata = {
    "LTP60": {
        "sku": "LTP60",
        "tub_sku": None,
        "grams": 57,
        "ounces": 2.0,
        "color_hex": "#a4a7a9",
        "color_name": "Aluminum Grey",
        "tier": "Light / Passenger / Drag",
        "description": "2 oz / 57 g individual insert bag for small passenger or drag tires."
    },
    "LTP100": {
        "sku": "LTP100",
        "tub_sku": "LFP100",
        "grams": 85,
        "ounces": 3.0,
        "color_hex": "#812064",
        "color_name": "Plum Burgundy",
        "tier": "Light Truck / Small SUV",
        "description": "3 oz / 85 g individual insert bag or Fleet Tub (LFP100)."
    },
    "LTP150": {
        "sku": "LTP150",
        "tub_sku": "LFP150",
        "grams": 128,
        "ounces": 4.5,
        "color_hex": "#47967f",
        "color_name": "Teal Green",
        "tier": "Light Truck / 4x4 / Van",
        "description": "4.5 oz / 128 g individual insert bag or Fleet Tub (LFP150)."
    },
    "LTP200": {
        "sku": "LTP200",
        "tub_sku": "LFP200",
        "grams": 185,
        "ounces": 6.5,
        "color_hex": "#f37021",
        "color_name": "Safety Orange",
        "tier": "Heavy Light Truck / 33\"-35\" 4x4",
        "description": "6.5 oz / 185 g individual insert bag or Fleet Tub (LFP200)."
    },
    "MTP250": {
        "sku": "MTP250",
        "tub_sku": "MFP250",
        "grams": 240,
        "ounces": 8.5,
        "color_hex": "#e44132",
        "color_name": "Crimson Red",
        "tier": "Medium Truck / 17.5\"-19.5\" / 37\"",
        "description": "8.5 oz / 240 g individual insert bag or Fleet Tub (MFP250)."
    },
    "MTP300": {
        "sku": "MTP300",
        "tub_sku": "MFP300",
        "grams": 300,
        "ounces": 10.5,
        "color_hex": "#eeb41e",
        "color_name": "Amber Yellow",
        "tier": "Medium Truck / 22.5\" Low Profile",
        "description": "10.5 oz / 300 g individual insert bag or Fleet Tub (MFP300)."
    },
    "MTP400": {
        "sku": "MTP400",
        "tub_sku": "MFP400",
        "grams": 370,
        "ounces": 13.0,
        "color_hex": "#0054a6",
        "color_name": "Royal Blue",
        "tier": "Heavy Truck / Standard Long Haul (295/80, 315/70)",
        "description": "13 oz / 370 g individual insert bag or Fleet Tub (MFP400)."
    },
    "MTP500": {
        "sku": "MTP500",
        "tub_sku": "MFP500",
        "grams": 454,
        "ounces": 16.0,
        "color_hex": "#9bc13c",
        "color_name": "Lime Green",
        "tier": "Severe Service / Vocational (315/80, 385/65)",
        "description": "16 oz / 454 g (1 lb) individual insert bag or Fleet Tub (MFP500)."
    },
    "DPP600": {
        "sku": "DPP600",
        "tub_sku": "DFP600",
        "grams": 596,
        "ounces": 21.0,
        "color_hex": "#87a7ab",
        "color_name": "Slate Steel Blue",
        "tier": "Super Single / Wide Base (425/65, 445/50)",
        "description": "21 oz / 596 g individual insert bag or Fleet Tub (DFP600)."
    },
    "DPP700": {
        "sku": "DPP700",
        "tub_sku": "DFP700",
        "grams": 667,
        "ounces": 23.5,
        "color_hex": "#cfa980",
        "color_name": "Golden Sand",
        "tier": "Extreme Super Single (445/65, 495/70)",
        "description": "23.5 oz / 667 g individual insert bag or Fleet Tub (DFP700)."
    }
}

# Save skus metadata
with open(os.path.join(DATA_DIR, 'skus_metadata.json'), 'w', encoding='utf-8') as f:
    json.dump(skus_metadata, f, indent=2)
with open(os.path.join(SRC_DATA_DIR, 'skus_metadata.json'), 'w', encoding='utf-8') as f:
    json.dump(skus_metadata, f, indent=2)

# 2. Extract and Normalize ALL 1109 Tires from Tablepress 11
with open(os.path.join(RAW_DIR, 'tablepress_11.json'), 'r', encoding='utf-8') as f:
    t11_raw = json.load(f)

normalized_tires = []

for row in t11_raw['data']:
    # row = [rim_size, aspect_ratio, width, tire_size, sku, note_flag]
    rim_str = str(row[0]).strip()
    ratio_str = str(row[1]).strip()
    width_str = str(row[2]).strip()
    raw_size = str(row[3]).strip()
    sku = str(row[4]).strip()
    note_flag = str(row[5]).strip() == "1"
    
    clean_size = raw_size.replace('*', '').strip().replace(',', '.')
    
    rim_float = float(rim_str)
    
    # Handle aspect ratio if 'N/A' or 'n/a'
    is_na_ratio = ratio_str.lower() in ['n/a', 'na', '']
    
    # Flotation format (e.g., 33X12.50R15)
    if 'X' in clean_size:
        w_float = float(width_str)
        ar_float = float(ratio_str) if not is_na_ratio else 0.0
        od_inch = w_float
        w_inch = ar_float
        od_mm = od_inch * 25.4
        w_mm = w_inch * 25.4
        ar_calc = ((od_inch - rim_float)/2.0) / w_inch * 100.0 if w_inch > 0 else 0
        tire_type = "flotation"
    elif is_na_ratio:
        # Commercial tires without specified aspect ratio (e.g. 185R14 or 11R22.5 or 700R15)
        w_raw = float(width_str)
        if w_raw >= 100 and w_raw < 500: # e.g. 185R14
            w_mm = w_raw
            ar_calc = 82.0
            od_mm = rim_float * 25.4 + 2 * (w_mm * (ar_calc / 100.0))
            tire_type = "commercial_metric"
        elif w_raw >= 500: # e.g. 700R15 -> 7.00 inches
            w_inch = w_raw / 100.0
            w_mm = w_inch * 25.4
            ar_calc = 88.0
            od_mm = rim_float * 25.4 + 2 * (w_mm * (ar_calc / 100.0))
            tire_type = "commercial_inch"
        else: # e.g. 7.5, 8.25, 9, 10, 11, 12, 13, 14, 15, 16.5, 18
            w_inch = w_raw
            w_mm = w_inch * 25.4
            ar_calc = 88.0
            od_mm = rim_float * 25.4 + 2 * (w_mm * (ar_calc / 100.0))
            tire_type = "commercial_inch"
    else:
        w_float = float(width_str)
        ar_float = float(ratio_str)
        if w_float < 50: # e.g. 13/80R20 or 14/80R20 (inch width, metric ratio)
            w_mm = w_float * 25.4
            od_mm = rim_float * 25.4 + 2 * (w_mm * (ar_float / 100.0))
            ar_calc = ar_float
            tire_type = "commercial_inch"
        else: # standard metric e.g. 315/80R22.5
            w_mm = w_float
            ar_calc = ar_float
            od_mm = rim_float * 25.4 + 2 * (w_mm * (ar_float / 100.0))
            tire_type = "metric"
            
    tread_area_m2 = round(3.14159265 * (od_mm / 1000.0) * (w_mm / 1000.0), 4)
    
    item = {
        "size": clean_size,
        "raw_size": raw_size,
        "rim": rim_float,
        "rim_str": rim_str,
        "aspect_ratio": ratio_str,
        "width": width_str,
        "sku": sku,
        "static_balance_required": note_flag,
        "type": tire_type,
        "od_mm": round(od_mm, 1),
        "w_mm": round(w_mm, 1),
        "tread_area_m2": tread_area_m2
    }
    
    normalized_tires.append(item)

print(f"Total normalized tires compiled: {len(normalized_tires)} / {len(t11_raw['data'])}")

# Save normalized tires
with open(os.path.join(DATA_DIR, 'normalized_tires.json'), 'w', encoding='utf-8') as f:
    json.dump(normalized_tires, f, indent=2)
with open(os.path.join(SRC_DATA_DIR, 'normalized_tires.json'), 'w', encoding='utf-8') as f:
    json.dump(normalized_tires, f)

# Also create a quick lookup dictionary keyed by normalized size string for instant JS lookup
lookup_dict = {}
for t in normalized_tires:
    # Key variations for robust fuzzy matching: e.g. "315/80R22.5", "3158022.5", "315/80/22.5"
    lookup_dict[t["size"]] = t

with open(os.path.join(SRC_DATA_DIR, 'tires_lookup.json'), 'w', encoding='utf-8') as f:
    json.dump(lookup_dict, f)

print(f"Lookup dictionary created with {len(lookup_dict)} distinct tire keys.")
