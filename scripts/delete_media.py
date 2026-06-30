#!/usr/bin/env python3
"""
delete_media.py

ワークスペース内の指定拡張子ファイルを削除するスクリプト。
デフォルトで拡張子: png,jpg,jpeg,gif,pdf
安全機能: --dry-run (表示のみ), --yes (確認をスキップ)

実行例:
  python3 scripts/delete_media.py --dry-run
  python3 scripts/delete_media.py --yes
  python3 scripts/delete_media.py --ext png,jpg --path ./common
"""

import argparse
from pathlib import Path
import sys


def find_files(root: Path, exts):
    for p in root.rglob("*"):
        if p.is_file() and p.suffix.lower().lstrip('.') in exts:
            yield p


def main():
    p = argparse.ArgumentParser(description="Delete media files (png,jpg,gif,pdf) in workspace")
    p.add_argument('--path', '-p', default='.', help='Root path to search')
    p.add_argument('--ext', '-e', default='png,jpg,jpeg,gif,pdf', help='Comma-separated extensions to delete')
    p.add_argument('--dry-run', action='store_true', help='Show files that would be deleted')
    p.add_argument('--yes', '-y', action='store_true', help='Skip confirmation and delete')
    args = p.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"Path does not exist: {root}")
        sys.exit(1)

    exts = {s.strip().lower() for s in args.ext.split(',') if s.strip()}

    files = list(find_files(root, exts))
    if not files:
        print('No matching files found.')
        return

    print(f'Found {len(files)} files to delete (extensions: {",".join(sorted(exts))}).')

    for f in files:
        print(f)

    if args.dry_run:
        print('\nDry run: no files were deleted.')
        return

    if not args.yes:
        ans = input('\nDelete these files? Type YES to confirm: ')
        if ans != 'YES':
            print('Aborted by user.')
            return

    deleted = 0
    for f in files:
        try:
            f.unlink()
            deleted += 1
        except Exception as ex:
            print(f'Failed to delete {f}: {ex}')

    print(f'Deleted {deleted} files.')


if __name__ == '__main__':
    main()
