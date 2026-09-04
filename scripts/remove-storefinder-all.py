import re
import os
import json

# For files without duplicate key issues, use JSON approach
json_files = [
    r"C:\Users\cinar\Desktop\-ehzade-visual\i18n\messages\tr.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\i18n\messages\en.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\i18n\messages\ar.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\locales\tr.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\locales\en.json",
]

for filepath in json_files:
    with open(filepath, "r", encoding="utf-8") as f:
        data = json.load(f)

    def remove_key(obj, key):
        if isinstance(obj, dict):
            if key in obj:
                del obj[key]
            for v in obj.values():
                remove_key(v, key)
        elif isinstance(obj, list):
            for item in obj:
                remove_key(item, key)

    remove_key(data, "storeFinder")

    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")

    print(f"Updated: {os.path.basename(filepath)}")

# For ar.json with duplicate keys, use string-level editing
ar_file = r"C:\Users\cinar\Desktop\-ehzade-visual\locales\ar.json"
with open(ar_file, "r", encoding="utf-8") as f:
    text = f.read()

# Remove simple storeFinder string values
lines = text.split('\n')
result = []
skip_until_brace_close = False
brace_depth = 0

for line in lines:
    stripped = line.strip()
    
    if skip_until_brace_close:
        brace_depth += line.count('{')
        brace_depth -= line.count('}')
        if brace_depth <= 0:
            skip_until_brace_close = False
            brace_depth = 0
        continue
    
    if '"storeFinder":' in line:
        if '{' in line:
            # Start of storeFinder object
            skip_until_brace_close = True
            brace_depth = line.count('{')
            continue
        elif ':' in line and not '{' in line:
            # Simple key-value, skip this line
            continue
    
    result.append(line)

with open(ar_file, "w", encoding="utf-8") as f:
    f.write('\n'.join(result))

print("Updated: ar.json (locales)")
