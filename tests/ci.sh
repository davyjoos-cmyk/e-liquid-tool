#!/bin/bash
# Snelle controle voor GitHub Actions: syntaxis + smoke + een reeks kerntests.
# Gebruik: bash tests/ci.sh   (vanuit de repo-root)
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
node --check app.js || { echo "❌ app.js heeft een syntaxfout"; exit 1; }
fail=0
for t in smoke v220 v223 v224 v225 v226 v227 v228 v229 v230 v231 v232 v233 v234 v235 v236 v237 v238 v239 v240 v241 v242 v243 v244 v245 v246 v247 v248 v249 v250 v251 v252 v253 v254 v255 v256 v257 v258 v259 v260 v261 v262 v263 v264 v265 v266 v267 v268 v269 v270 v271 v272 v273 v274 v275 v276 v277 v278 v279 v280 v281 v282 v283 v284 v285 v286 v287 v288 v289 v290 v291 v292 v293 v294 v295 v296 v297 v298 v299 v300 v301 v302; do
  [ -f "tests/$t.js" ] || continue
  out=$(timeout 180 node "tests/$t.js" "$ROOT/index.html" 2>&1)
  if echo "$out" | grep -qE "ALLES OK|SMOKE OK|NO ERRORS"; then echo "✅ $t"; else echo "❌ $t"; echo "$out" | grep -v "agent-proxy" | tail -5; fail=1; fi
done
exit $fail
