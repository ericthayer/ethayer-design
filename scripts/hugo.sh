#!/bin/sh
# Runs the Hugo version this site is pinned to (extended 0.127.0; 0.128+
# removed resources.ToCSS). Set HUGO to use a binary somewhere else.
#   scripts/hugo.sh install   downloads it to ~/.local/hugo-0.127
#   scripts/hugo.sh <args>    runs it with <args>
set -e

VERSION=0.127.0
DIR="$HOME/.local/hugo-0.127"
HUGO="${HUGO:-$DIR/hugo}"

if [ "$1" = "install" ]; then
  case "$(uname -s)-$(uname -m)" in
    Darwin-*) BUILD=darwin-universal ;;
    Linux-x86_64) BUILD=linux-amd64 ;;
    Linux-aarch64 | Linux-arm64) BUILD=linux-arm64 ;;
    *) echo "No Hugo $VERSION extended build for $(uname -s) $(uname -m)." >&2; exit 1 ;;
  esac
  mkdir -p "$DIR"
  curl -fsSL "https://github.com/gohugoio/hugo/releases/download/v$VERSION/hugo_extended_${VERSION}_$BUILD.tar.gz" \
    | tar -xz -C "$DIR" hugo
  "$DIR/hugo" version
  exit 0
fi

if [ ! -x "$HUGO" ]; then
  echo "Hugo $VERSION not found at $HUGO. Run: npm run hugo:install" >&2
  exit 1
fi

if ! "$HUGO" version | grep -q "v$VERSION.*extended"; then
  echo "Expected Hugo extended $VERSION, got: $("$HUGO" version)" >&2
  exit 1
fi

exec "$HUGO" "$@"
