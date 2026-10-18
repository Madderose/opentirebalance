import json

with open('data/normalized_tires.json', 'r', encoding='utf-8') as f:
    tires = json.load(f)

with open('data/skus_metadata.json', 'r', encoding='utf-8') as f:
    skus = json.load(f)

with open('src/js/tires-data.js', 'w', encoding='utf-8') as f:
    f.write("// OpenTireBalance Data Store (Embedded for 100% offline & local file:// compatibility)\n")
    f.write("window.TIRES_DATA = ")
    json.dump(tires, f)
    f.write(";\n\n")
    f.write("window.SKUS_METADATA = ")
    json.dump(skus, f, indent=2)
    f.write(";\n")

print("Generated src/js/tires-data.js successfully.")
