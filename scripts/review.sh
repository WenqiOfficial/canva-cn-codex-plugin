#!/usr/bin/env bash
set -euo pipefail

# Keep one bot-owned review open. Never overwrite a maintainer's edits to that branch.
branch=review/canva-skills
sha=$(jq -er '.revision | select(test("^[a-f0-9]{40}$"))' .cache/review.json)
base=$(git rev-parse HEAD)
parents=(-p "$base")
remote=$(git ls-remote --heads origin "refs/heads/$branch")
if [[ -n "$remote" ]]; then
  git fetch --no-tags origin "refs/heads/$branch"
  previous=$(git rev-parse FETCH_HEAD)
  if [[ "$(git show -s --format=%ae "$previous")" != '41898282+github-actions[bot]@users.noreply.github.com' ]]; then
    echo '审查分支上有人工作，保留现有提交。' >> "$GITHUB_STEP_SUMMARY"
    exit 1
  fi
  parents+=(-p "$previous")
fi

cp .cache/review.json upstream/pending.json
cp .cache/candidate.json upstream/snapshot.json
git add -- upstream/pending.json upstream/snapshot.json
tree=$(git write-tree)
if [[ -z "$remote" || "$tree" != "$(git rev-parse "$previous^{tree}")" ]]; then
  git config user.name 'github-actions[bot]'
  git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
  commit=$(git commit-tree "$tree" "${parents[@]}" -m "Review Canva Skills $sha")
  git push origin "$commit:refs/heads/$branch"
fi
{
  echo "官方提交 [$sha](https://github.com/canva-sdks/canva-skills/tree/$sha) 需要人工适配。已发布版本不受影响。"
  echo
  echo '请核对 `upstream/pending.json` 和快照差异。在独立分支修改适配规则并重新生成，请勿直接合并本草稿。'
  echo
  echo "[官方变更](https://github.com/canva-sdks/canva-skills/compare/$(jq -r .baseline .cache/review.json)...$sha) · [维护指引]($GITHUB_SERVER_URL/$GITHUB_REPOSITORY/blob/main/CONTRIBUTING.md)"
} > "$RUNNER_TEMP/review.md"
number=$(gh pr list --head "$branch" --base main --state open --json number --jq '.[0].number // empty')
title="待适配 · Canva Skills ${sha:0:12}"
if [[ -z "$number" ]]; then
  url=$(gh pr create --draft --base main --head "$branch" --title "$title" --body-file "$RUNNER_TEMP/review.md")
else
  url="$GITHUB_SERVER_URL/$GITHUB_REPOSITORY/pull/$number"
  if [[ "$(gh pr view "$number" --json title --jq .title)" != "$title" ]]; then
    gh api -X PATCH "repos/$GITHUB_REPOSITORY/pulls/$number" -f title="$title" -f body="$(cat "$RUNNER_TEMP/review.md")" >/dev/null
  fi
fi
echo "::notice::上游需要适配，已暂停本次发布。$url"
echo "[等待兼容性审查]($url) · 官方提交 $sha · 现有版本保持不变。" >> "$GITHUB_STEP_SUMMARY"
