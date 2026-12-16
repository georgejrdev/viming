#!/usr/bin/env bash
# Replays the CI workflow locally with act, per .ai-instructions/core/ci-cd.md.
# Usage: npm run ci:local
# Measured 2026-12-15: 267s with the image cached; `quality` green, the e2e Playwright step repeated the host's pre-existing search flake.
# Limits: act maps `ubuntu-latest` to catthehacker/ubuntu:act-latest and writes artifacts to a temp server; it does not reproduce the runner image, caches, `services:` or branch protection.
set -euo pipefail

missing=0
for cmd in docker act; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "ci-local: missing prerequisite: $cmd" >&2
    missing=1
  fi
done
if [ "$missing" -ne 0 ]; then
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  echo "ci-local: missing prerequisite: a reachable Docker daemon" >&2
  exit 1
fi

# Label the containers act creates so cleanup only touches this replay.
label="viming.act=ci-local"
# Ephemeral artifact store: upload-artifact@v4 needs the act artifact server,
# which also supplies the runtime token that GitHub injects automatically.
artifact_dir=$(mktemp -d)

cleanup() {
  ids=$(docker ps -aq --filter "label=${label}" || true)
  if [ -n "$ids" ]; then
    # shellcheck disable=SC2086
    docker rm -f $ids >/dev/null 2>&1 || true
  fi
  if [ -d "$artifact_dir" ]; then
    rm -rf "$artifact_dir"
  fi
}
trap cleanup EXIT INT TERM

echo "ci-local: replaying .github/workflows/ci.yml for pull_request"
start=$SECONDS
if act pull_request \
  -W .github/workflows/ci.yml \
  -P ubuntu-latest=catthehacker/ubuntu:act-latest \
  --artifact-server-path "$artifact_dir" \
  --container-options "--label ${label}"; then
  status=0
else
  status=$?
fi
elapsed=$((SECONDS - start))

echo "ci-local: replay finished in ${elapsed}s (exit ${status})"
exit "$status"
