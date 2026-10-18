import json
import math

with open('data/normalized_tires.json', 'r', encoding='utf-8') as f:
    tires = json.load(f)

with open('data/skus_metadata.json', 'r', encoding='utf-8') as f:
    skus_meta = json.load(f)

SKU_ORDER = ['LTP60', 'LTP100', 'LTP150', 'LTP200', 'MTP250', 'MTP300', 'MTP400', 'MTP500', 'DPP600', 'DPP700']

def extrapolate_beads(od_mm, w_mm, rim_inch, is_bias_ply=False):
    tread_area_m2 = math.pi * (od_mm / 1000.0) * (w_mm / 1000.0)
    
    if rim_inch < 19.5:
        m_th = 239.0 * (tread_area_m2 ** 1.26)
    else:
        m_th = 260.8 * (tread_area_m2 ** 1.41)
        
    if is_bias_ply:
        m_th *= 1.35
        
    # Snap to nearest SKU
    best_sku = SKU_ORDER[0]
    min_diff = float('inf')
    for sku in SKU_ORDER:
        target_g = skus_meta[sku]['grams']
        diff = abs(m_th - target_g)
        if diff < min_diff:
            min_diff = diff
            best_sku = sku
            
    return m_th, best_sku

# Run validation across all 1109 catalog tires
exact_matches = 0
within_one = 0
total = len(tires)

for t in tires:
    od_mm = t['od_mm']
    w_mm = t['w_mm']
    rim = t['rim']
    actual_sku = t['sku']
    
    m_th, pred_sku = extrapolate_beads(od_mm, w_mm, rim)
    
    idx_pred = SKU_ORDER.index(pred_sku)
    idx_act = SKU_ORDER.index(actual_sku)
    
    if idx_pred == idx_act:
        exact_matches += 1
    elif abs(idx_pred - idx_act) == 1:
        within_one += 1

print(f"Validation on 1109 tires:")
print(f"  Exact SKU Match: {exact_matches}/{total} ({exact_matches/total*100:.1f}%)")
print(f"  Within +/- 1 Bag Size: {exact_matches + within_one}/{total} ({(exact_matches+within_one)/total*100:.1f}%)")

# Test custom tire examples
custom_tests = [
    {"name": "Agricultural Tractor Front", "w": 420, "ar": 70, "rim": 24, "bias": False},
    {"name": "Heavy Mining Dumper", "w": 650, "ar": 65, "rim": 25, "bias": True},
    {"name": "Custom 40x13.5R17 Offroad", "w": 343, "ar": 85, "rim": 17, "bias": False},
]

print("\nCustom Extrapolation Test Cases:")
for ct in custom_tests:
    od = ct['rim'] * 25.4 + 2 * (ct['w'] * ct['ar'] / 100.0)
    m_th, sku = extrapolate_beads(od, ct['w'], ct['rim'], ct['bias'])
    meta = skus_meta[sku]
    print(f"  {ct['name']}: OD={od:.0f}mm, W={ct['w']}mm -> Rec: {sku} ({meta['grams']}g / {meta['ounces']}oz) - Continuous: {m_th:.1f}g")
