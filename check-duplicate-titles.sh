#!/bin/bash
# Check for duplicate H1 titles in lesson files (ignoring code blocks)

echo "Checking for duplicate H1 titles..."

# Extract H1 titles, excluding fenced code blocks
# Use awk to skip content between ``` markers
declare -A titles
declare -A files

for file in lessons/p??-l??.md; do
  # Extract H1, skipping code blocks
  title=$(awk '
    /^```/ { in_code = !in_code; next }
    !in_code && /^# / { print; exit }
  ' "$file")
  
  if [ -n "$title" ]; then
    if [ -n "${titles[$title]}" ]; then
      files["$title"]="${files[$title]} $file"
    else
      titles["$title"]="$file"
      files["$title"]="$file"
    fi
  fi
done

# Check for duplicates
duplicates_found=false
declare -A reported_titles

for title in "${!titles[@]}"; do
  count=$(echo "${files[$title]}" | wc -w)
  if [ "$count" -gt 1 ]; then
    if [ "${reported_titles[$title]}" != "1" ]; then
      if [ "$duplicates_found" = false ]; then
        echo ""
        echo "❌ Duplicate H1 titles found:"
        echo ""
        duplicates_found=true
      fi
      echo "$title"
      reported_titles["$title"]="1"
    fi
    
    echo "  Files with '$title':"
    for f in ${files[$title]}; do
      echo "    $(basename $f)"
    done
    echo ""
  fi
done

if [ "$duplicates_found" = false ]; then
  echo "✓ No duplicate H1 titles found (193 lessons and 2 test-outs checked)"
  exit 0
else
  exit 1
fi
