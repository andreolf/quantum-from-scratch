#!/bin/bash
# Check for duplicate H1 titles across all lesson files

cd /agent/repos/quantum-from-scratch/lessons

echo "Checking for duplicate H1 titles..."
echo

# Extract all H1 titles (lines starting with '# ')
titles=$(grep -h '^# ' p*.md | sort)

# Find duplicates
duplicates=$(echo "$titles" | uniq -d)

if [ -z "$duplicates" ]; then
    echo "✓ No duplicate H1 titles found."
    exit 0
else
    echo "❌ Duplicate H1 titles found:"
    echo
    echo "$duplicates"
    echo
    echo "Files with duplicates:"
    while IFS= read -r dup; do
        echo "  '$dup':"
        grep -l "^$dup$" p*.md | sed 's/^/    /'
    done <<< "$duplicates"
    exit 1
fi
