#!/bin/bash
# Verify consistency across all lesson files

set -e

LESSONS_DIR="../lessons"
ERRORS=0
WARNINGS=0

echo "=== Verifying Lesson Consistency ==="
echo ""

# Check depth level order
echo "Checking depth level order..."
for file in $LESSONS_DIR/p*.md; do
  if [ -f "$file" ]; then
    order=$(grep "^## " "$file" | head -3 | tr '\n' '|')
    expected="## Standard|## Like I'm 5|## Go deeper|"
    if [ "$order" != "$expected" ]; then
      echo "❌ $(basename $file): Wrong depth order: $order"
      ERRORS=$((ERRORS + 1))
    fi
  fi
done
echo "✓ Depth level order checked"
echo ""

# Check quiz explanations
echo "Checking quiz explanations..."
for file in $LESSONS_DIR/p*.md; do
  if [ -f "$file" ]; then
    questions=$(grep -c '"question":' "$file" 2>/dev/null || echo 0)
    explanations=$(grep -c '"explanation":' "$file" 2>/dev/null || echo 0)
    if [ $questions -gt 0 ]; then
      if [ $explanations -ne $questions ]; then
        echo "❌ $(basename $file): $questions questions, only $explanations explanations"
        ERRORS=$((ERRORS + 1))
      fi
    fi
  fi
done
echo "✓ Quiz explanations checked"
echo ""

# Check for quiz markers
echo "Checking quiz markers..."
for file in $LESSONS_DIR/p*.md; do
  if [ -f "$file" ]; then
    start_markers=$(grep -c "^---QUIZ---" "$file" 2>/dev/null || echo 0)
    end_markers=$(grep -c "^---END-QUIZ---" "$file" 2>/dev/null || echo 0)
    if [ $start_markers -ne $end_markers ]; then
      echo "❌ $(basename $file): Mismatched quiz markers (start: $start_markers, end: $end_markers)"
      ERRORS=$((ERRORS + 1))
    fi
    if [ $start_markers -gt 1 ]; then
      echo "⚠️  $(basename $file): Multiple quiz blocks ($start_markers)"
      WARNINGS=$((WARNINGS + 1))
    fi
  fi
done
echo "✓ Quiz markers checked"
echo ""

# Check lesson titles match spec
echo "Checking lesson titles against spec..."
SPEC_FILE="../../spec/curriculum.md"
if [ -f "$SPEC_FILE" ]; then
  # Phase 0
  for i in {1..7}; do
    file="$LESSONS_DIR/p00-l$(printf '%02d' $i).md"
    if [ -f "$file" ]; then
      title=$(head -1 "$file" | sed 's/^# //')
      # Just check file exists and has title for now
      if [ -z "$title" ]; then
        echo "❌ $(basename $file): No title found"
        ERRORS=$((ERRORS + 1))
      fi
    fi
  done
  
  # Phases 1-5 (similar check)
  for phase in 01 02 03 04 05; do
    max_lessons=$(ls $LESSONS_DIR/p${phase}-l*.md 2>/dev/null | wc -l)
    if [ $max_lessons -eq 0 ]; then
      continue
    fi
    for i in $(seq 1 $max_lessons); do
      file="$LESSONS_DIR/p${phase}-l$(printf '%02d' $i).md"
      if [ -f "$file" ]; then
        title=$(head -1 "$file" | sed 's/^# //')
        if [ -z "$title" ]; then
          echo "❌ $(basename $file): No title found"
          ERRORS=$((ERRORS + 1))
        fi
      fi
    done
  done
  echo "✓ Lesson titles checked"
else
  echo "⚠️  spec/curriculum.md not found, skipping title check"
  WARNINGS=$((WARNINGS + 1))
fi
echo ""

# Summary
echo "=== Summary ==="
if [ $ERRORS -eq 0 ]; then
  echo "✅ All checks passed!"
  if [ $WARNINGS -gt 0 ]; then
    echo "⚠️  $WARNINGS warning(s)"
  fi
  exit 0
else
  echo "❌ $ERRORS error(s) found"
  if [ $WARNINGS -gt 0 ]; then
    echo "⚠️  $WARNINGS warning(s)"
  fi
  exit 1
fi
