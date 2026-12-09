#!/bin/zsh
# Run before every push (SITE1, 30 Nov 2026):  ~/Developer/PickleSoft-site/tools/check.sh
# 1. no placeholder text on any page; 2. the brand images match their sources; 3. the social links match
# brand-collateral/socials.json (SITE3); 4. no duplicate ids on a page.
cd "${0:A:h}/.." || exit 1
fail=0
if grep -n "Placeholder" *.html(N) */*.html(N) */*/*.html(N); then echo "FAIL: placeholder text above"; fail=1; else echo "ok    no placeholder text"; fi
PY=${BRAND_PY:-/tmp/bs-venv/bin/python}
[[ -x $PY ]] || { echo "Pillow venv missing: /usr/bin/python3 -m venv /tmp/bs-venv && /tmp/bs-venv/bin/pip install fonttools==4.60.1 pillow==11.3.0 brotli==1.1.0"; exit 1; }
$PY tools/brand-images.py --check || fail=1
python3 tools/socials-check.py || fail=1   # SITE3: the links against brand-collateral/socials.json
for f in *.html(N) */*.html(N) */*/*.html(N); do
  d=$(grep -o 'id="[^"]*"' $f | sort | uniq -d)
  [[ -n $d ]] && { echo "FAIL: duplicate ids in $f: $d"; fail=1; }
done
[[ $fail == 0 ]] && echo "ok    no duplicate ids" && echo "All checks passed." || echo "Checks FAILED."
exit $fail
