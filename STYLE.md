# Style Guide

## Brand Colors
- **Black** (#000000) - primary text
- **Highlighter yellow** (#EEFF41) - emphasis
- **Coral** (#FF6B81) - error states, focus, interactive elements
- **White** (#FFFFFF) - background

## Typography
- **Font**: Archivo (Google Fonts)
- **Weights**: 400 (regular), 700 (bold)

## Component Styling
- Links and interactive elements use coral (#FF6B81)
- Range sliders use coral (#FF6B81)
- Quiz feedback: correct = highlighter yellow, incorrect = coral
- Lab loading states and errors use coral

## Accessibility
- Multiple navigation landmarks must have unique `aria-label` attributes
- Focus states use `:focus-visible` to avoid unwanted outlines
- Semantic HTML5 elements throughout
