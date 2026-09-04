import re
import os

files = [
    r"C:\Users\cinar\Desktop\-ehzade-visual\locales\tr.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\locales\en.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\locales\ar.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\i18n\messages\tr.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\i18n\messages\en.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\i18n\messages\ar.json",
]

for filepath in files:
    with open(filepath, "r", encoding="utf-8") as f:
        lines = f.readlines()

    result = []
    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        # Check if this line starts a storeFinder block
        if stripped.startswith('"storeFinder"'):
            # Check if it's a simple value or an object
            if ':' in stripped and stripped.endswith(','):
                # Simple value like "storeFinder": "value",
                # Skip this line
                i += 1
                continue
            elif ':' in stripped and '{' in stripped:
                # Object start - find the matching closing brace
                brace_count = 0
                start_i = i
                while i < len(lines):
                    brace_count += lines[i].count('{')
                    brace_count -= lines[i].count('}')
                    if brace_count == 0 and i > start_i:
                        i += 1
                        break
                    i += 1
                continue
            else:
                result.append(line)
                i += 1
                continue

        result.append(line)
        i += 1

    with open(filepath, "w", encoding="utf-8") as f:
        f.writelines(result)

    print(f"Updated: {os.path.basename(filepath)}")
