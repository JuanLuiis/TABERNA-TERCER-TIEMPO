#!/usr/bin/env bash
BRANCH="main"
DELAY="5"

while true; do
  # Espera cambios ignorando .git y dependencias
  if command -v inotifywait >/dev/null 2>&1; then
    inotifywait -r -e modify,create,delete,move \
      --exclude '(\.git|node_modules|\.next|dist|\.vercel)' . >/dev/null 2>&1
  else
    sleep "$DELAY"
  fi

  # Pequeña pausa para agrupar guardados consecutivos
  sleep "$DELAY"

  if [[ -n "$(git status --porcelain)" ]]; then
    git add -A
    git commit -m "chore: auto-update $(date '+%Y-%m-%d %H:%M:%S')" >/dev/null 2>&1 || continue
    git push origin "$BRANCH" || echo "Error en git push (revisa conflictos o credenciales)"
  fi
done