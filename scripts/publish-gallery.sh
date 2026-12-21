#!/bin/sh
# Build the demo site (landing page + gallery/) and commit it to the local gh-pages branch, ready to push.
#   sh scripts/publish-gallery.sh <eval-folder>[,<baseline-eval-folder>]...
# The branch is checked out in a worktree under .dsnative/ (ignored; or wherever it already is), so your working tree and
# current branch are untouched. Nothing is pushed: the script prints the push command.
set -e
[ $# -gt 0 ] || {
  echo "Nothing built: pass the eval folders to publish, one per design system. For example:" >&2
  echo "  scripts/publish-gallery.sh .dsnative/eval/<time>,.dsnative/eval/<baseline-time> ../other-workspace/.dsnative/eval/<time>" >&2
  exit 1
}
repo="$(cd "$(dirname "$0")/.." && pwd)"
site="$repo/.dsnative/gh-pages"

# Absolute eval paths, before changing directory; a baseline follows its run after a comma.
dirs=""
for arg in "$@"; do
  run=${arg%%,*}
  one="$(cd "$run" && pwd)"
  case "$arg" in *,*) one="$one,$(cd "${arg#*,}" && pwd)" ;; esac
  dirs="$dirs $one"
done

cd "$repo"
# Reuse the worktree that already has gh-pages (an older one may sit under .dsgen/).
existing=$(git worktree list --porcelain | awk '/^worktree /{w=substr($0,10)} /^branch refs\/heads\/gh-pages$/{print w}')
[ -n "$existing" ] && site="$existing"
if [ ! -d "$site" ]; then
  if git show-ref --verify --quiet refs/heads/gh-pages; then
    git worktree add "$site" gh-pages
  elif git ls-remote --exit-code --heads origin gh-pages >/dev/null 2>&1; then
    git fetch origin gh-pages:gh-pages && git worktree add "$site" gh-pages
  else
    git worktree add --orphan -b gh-pages "$site"
  fi
fi

# Start from an empty tree each time so removed screens don't linger.
find "$site" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
# shellcheck disable=SC2086
node "$repo/scripts/site/build.js" --to "$site" $dirs >/dev/null # writes .nojekyll too

git -C "$site" add -A
if git -C "$site" diff --cached --quiet; then
  echo "gh-pages is already up to date."
else
  git -C "$site" commit -q -m "Gallery: $(date +%Y-%m-%d)"
  echo "Committed the gallery to the local gh-pages branch ($(du -sh "$site" --exclude=.git 2>/dev/null | cut -f1 || true))."
fi
echo "Push it with:   git push origin gh-pages"
url=$(git remote get-url origin 2>/dev/null | sed -E 's#(git@github.com:|https://github.com/)([^/]+)/([^/.]+)(\.git)?#https://\2.github.io/\3/#')
[ -n "$url" ] && echo "Then, once GitHub Pages serves the gh-pages branch:   $url"
