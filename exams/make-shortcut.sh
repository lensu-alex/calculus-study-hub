#!/bin/sh
# Put a "<Course> Tests" shortcut on the Desktop (macOS: a small app; Linux: a .desktop launcher).
# Run once per laptop:  sh exams/make-shortcut.sh
HERE=$(cd "$(dirname "$0")" && pwd)
NAME=$(sed -n "s/^ *name: *'\([^']*\)'.*/\1/p" "$HERE/../data/hub.js")
DESK=$(xdg-user-dir DESKTOP 2>/dev/null || echo "$HOME/Desktop")
if [ "$(uname)" = Darwin ]; then
  APP="$DESK/$NAME Tests.app"
  rm -rf "$APP"
  osacompile -o "$APP" -e "do shell script quoted form of \"$HERE/start.sh\" & \" >/dev/null 2>&1\""
  echo "Created $APP"
else
  SLUG=$(echo "$NAME" | tr 'A-Z ' 'a-z-')
  F="$DESK/$SLUG-tests.desktop"
  cat > "$F" <<EOT
[Desktop Entry]
Type=Application
Name=$NAME Tests
Comment=Practice tests for $NAME, graded by Claude
Exec=sh "$HERE/start.sh"
Icon=accessories-text-editor
Terminal=false
EOT
  chmod +x "$F"
  command -v gio >/dev/null 2>&1 && gio set "$F" metadata::trusted true 2>/dev/null
  cp "$F" "$HOME/.local/share/applications/" 2>/dev/null
  echo "Created $F"
fi
