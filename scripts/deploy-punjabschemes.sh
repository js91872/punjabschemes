#!/usr/bin/env bash
set -euo pipefail
cd /var/www/punjabschemes
app=punjabschemes
exec 9>.git/punjabschemes-deploy.lock
flock -n 9 || { echo "Deployment already running"; exit 1; }
target=$(git rev-parse --verify "${1:?Provide the reviewed commit}^{commit}")
old=$(git rev-parse HEAD)
[[ $(git branch --show-current) == main && -z $(git status --porcelain --untracked-files=no) ]] || {
  echo "Stopped. Expected a clean main branch."; exit 1;
}
git merge-base --is-ancestor "$old" "$target"
[[ -d .next && -d node_modules && ! -L .next && ! -L node_modules ]]
pm2 describe "$app" >/dev/null
root=$(mktemp -d /var/www/.punjabschemes-release.XXXXXXXX)
echo "Release and backup directory $root"
printf '%s\n' "$old" > "$root/previous-commit"
mkdir "$root/build"
git archive "$target" | tar -x -C "$root/build"
for file in .env .env.local .env.production .env.production.local; do
  if [[ -f $file ]]; then cp "$file" "$root/build/"; fi
done
(
  cd "$root/build"
  npm ci --include=dev
  npm run check
)
[[ $(git rev-parse HEAD) == "$old" && -z $(git status --porcelain --untracked-files=no) ]]
rollback() {
  trap - ERR INT TERM
  set +e
  echo "Deployment failed. Restoring $old"
  pm2 stop "$app"
  for dir in .next node_modules; do
    if [[ -d "$root/$dir" ]]; then
      if [[ -d "$dir" ]]; then mv "$dir" "$root/failed-$dir"; fi
      mv "$root/$dir" "$dir"
    fi
  done
  git reset --keep "$old"
  pm2 restart "$app"
  exit 1
}
trap rollback ERR INT TERM
pm2 stop "$app"
git merge --ff-only "$target"
for dir in .next node_modules; do
  mv "$dir" "$root/$dir"
  mv "$root/build/$dir" "$dir"
done
pm2 restart "$app"
for path in /schemes/old-age-pension-punjab /pa/schemes/old-age-pension-punjab; do
  curl -fsS --retry 8 --retry-connrefused --retry-delay 2 --max-time 15 "http://127.0.0.1:3001$path" -o "$root/check.html"
  grep -q 'id="practical-help"' "$root/check.html"
  grep -q '₹60,000' "$root/check.html"
done
trap - ERR INT TERM
echo "Origin verified. Previous build retained at $root"
pm2 status "$app"
curl -fsSL --max-time 25 https://punjabschemes.com/schemes/old-age-pension-punjab -o "$root/public.html" && grep -q 'id="practical-help"' "$root/public.html" && echo "Public page verified" || echo "Check public page and CDN cache. Origin passed."
