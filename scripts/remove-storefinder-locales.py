import re
import os

files = [
    r"C:\Users\cinar\Desktop\-ehzade-visual\locales\tr.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\locales\en.json",
    r"C:\Users\cinar\Desktop\-ehzade-visual\locales\ar.json",
]

for filepath in files:
    with open(filepath, "r", encoding="utf-8") as f:
        text = f.read()

    # Remove top-level storeFinder objects
    text = re.sub(
        r'\n  "storeFinder": \{[^}]+\}\n',
        "\n",
        text,
    )

    # Remove nested storeFinder key-value pairs (with potential nested objects)
    # Handle simple string values and small objects
    def remove_storefinder_block(match):
        block = match.group(0)
        # Count braces to find the end of the object
        depth = 0
        start = None
        for i, char in enumerate(block):
            if char == '{':
                depth += 1
                if start is None:
                    start = i
            elif char == '}':
                depth -= 1
                if depth == 0 and start is not None:
                    # Found the matching closing brace
                    return '\n' + ' ' * (block[:i].count('\n') + 1) + (block[i+1:].lstrip('\n') if i+1 < len(block) else '')
        return match.group(0)

    # Remove storeFinder objects at any nesting level
    text = re.sub(
        r'"storeFinder": \{(?:[^{}]|\{[^{}]*\})*\}',
        '',
        text
    )

    # Remove storeFinder simple string values
    text = re.sub(
        r'\n\s*"storeFinder": "[^"]*",?\s*\n?',
        '\n',
        text
    )

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(text)

    print(f"Updated: {os.path.basename(filepath)}")
