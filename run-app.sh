#!/usr/bin/env sh
set -e
cd "$(dirname "$0")"

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

echo "Starting Next-Gen Touch Typing..."
npm run dev &

echo "Opening the app in your browser..."
sleep 3

if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "http://127.0.0.1:5173/"
elif command -v open >/dev/null 2>&1; then
  open "http://127.0.0.1:5173/"
else
  echo "Open http://127.0.0.1:5173/ in your browser."
fi

wait
