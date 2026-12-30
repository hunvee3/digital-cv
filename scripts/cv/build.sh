#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/../.." && pwd)"
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
out="$root/public/cv"

mkdir -p "$out"

print_pdf() {
  local lang="$1"
  local src="file://$root/scripts/cv/${lang}.html"
  local dest="$out/eduardo-nicolas-quintana-cv-${lang}.pdf"
  "$chrome" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="$dest" "$src"
}

print_pdf es
print_pdf en
