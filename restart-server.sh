#!/usr/bin/env bash
set -e

echo "=== ADESUHANDI.COM — cPanel Deployment & Restart Script ==="

git fetch origin main
git reset --hard origin/main

mkdir -p adesuhandi-backend/public
mkdir -p adesuhandi-backend/tmp

if [ -d "adesuhandi-frontend/dist" ]; then
  rm -rf adesuhandi-backend/public/*
  cp -R adesuhandi-frontend/dist/* adesuhandi-backend/public/
  chmod -R 755 adesuhandi-backend/public
fi

# Bersihkan ghost process khusus adesuhandi-backend (tidak mengganggu aplikasi lain)
pkill -9 -f "adesuhandi-backend" 2>/dev/null || true

# Trigger reload Phusion Passenger
touch adesuhandi-backend/tmp/restart.txt

echo "=== Selesai! Silakan cek https://adesuhandi.com/api/health ==="
