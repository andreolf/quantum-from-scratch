Fonts for the share images drawn by ../og-cards.mjs.

archivo-latin-500.ttf, archivo-latin-700.ttf
  Archivo (Latin subset), by Omnibus-Type. SIL Open Font License 1.1.
  Converted, unchanged, from the WOFF2 files of the @fontsource/archivo
  package, because the script reads glyph widths from TrueType tables:

    node -e "const fv=require('fontverter'),fs=require('fs');for(const w of [500,700])fv.convert(fs.readFileSync('node_modules/@fontsource/archivo/files/archivo-latin-'+w+'-normal.woff2'),'truetype').then(t=>fs.writeFileSync('scripts/seo/og/archivo-latin-'+w+'.ttf',t))"

  (run in site/; fontverter comes with the subset-font dev dependency)

Symbols Archivo lacks (such as the square root sign, arrows and the ket
bracket) are drawn with the KaTeX fonts, read from the katex package.
