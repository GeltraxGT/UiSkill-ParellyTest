#!/usr/bin/env bash
# Start the Aqua shop (http://localhost:5173) and the 21-design gallery
# (http://localhost:5174) together, in ONE terminal.
#
# Why this script exists: the two apps are separate Vite servers. The
# "See all 21 skill designs" link in the shop only works when the gallery
# server is actually running. If you open the link and see
# ERR_CONNECTION_REFUSED, the gallery server was never started (or an old
# one died). This script starts both, and frees both ports first so a
# leftover server from an earlier run cannot block the new one.
#
# Usage: from the repo root (Parallel_SkillUI-Test):
#   git pull
#   bash start-all.sh
# Stop both with Ctrl+C.
set -u
ROOT="$(cd "$(dirname "$0")" && pwd)"

# Install deps once if a folder was freshly pulled without node_modules.
for d in Phone PhoneGallery; do
  if [ ! -d "$ROOT/$d/node_modules" ]; then
    echo "Installing deps for $d ..."
    (cd "$ROOT/$d" && npm install)
  fi
done

# Free both ports: kill any leftover dev server still holding 5173/5174.
for p in 5173 5174; do
  if command -v lsof >/dev/null 2>&1; then
    pid="$(lsof -ti tcp:"$p" 2>/dev/null || true)"
    if [ -n "$pid" ]; then
      echo "Stopping leftover server on port $p (pid $pid) ..."
      kill $pid 2>/dev/null || true
    fi
  fi
done
sleep 1

(cd "$ROOT/Phone" && npm run dev) &
SHOP_PID=$!
(cd "$ROOT/PhoneGallery" && npm run dev) &
GALLERY_PID=$!

trap 'echo; echo "Stopping both servers ..."; kill $SHOP_PID $GALLERY_PID 2>/dev/null; wait 2>/dev/null; exit 0' INT TERM

echo ""
echo "  Shop:    http://localhost:5173"
echo "  Gallery: http://localhost:5174  (all 21 designs)"
echo "  Stop both with Ctrl+C"
echo ""
wait
