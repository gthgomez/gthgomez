"""Run manually after a release. Read-only, anonymous GitHub API. Exit 1 for drift, 2 for unknown."""
import json
from pathlib import Path
import re
import sys
from urllib.request import Request, urlopen

STUDIES = Path(__file__).resolve().parents[1] / "docs" / "case-studies"


def review(folder, get_head):
    files = sorted(folder.glob("*.md"))
    if len(files) != 6:
        print("Review the flagship list. Expected six case studies.")
        return 2
    code = 0
    for file in files:
        links = re.findall(r"https://github.com/gthgomez/([\w.-]+)/commit/([a-f0-9]{40})\)", file.read_text(encoding="utf-8"))
        if len(links) != 1:
            print(file.name, "missing or ambiguous reference")
            code = 2
            continue
        repo, reviewed = links[0]
        try:
            current = get_head(repo)
            if not re.fullmatch("[0-9a-f]{40}", current):
                raise ValueError("invalid revision")
        except (OSError, ValueError, KeyError, TypeError) as error:
            print(repo, "unknown", error)
            code = 2
            continue
        if current != reviewed:
            print(repo, "review source and media", reviewed, current)
            code = max(1, code)
        else:
            print(repo, "matches reviewed source", reviewed)
    return code


def head(repo):
    req = Request(f"https://api.github.com/repos/gthgomez/{repo}/commits?per_page=1",
                  headers={"User-Agent": "gthgomez-portfolio-review"})
    with urlopen(req, timeout=12) as response:
        rows = json.load(response)
        if not rows:
            raise ValueError("missing history")
        return rows[0]["sha"]


if __name__ == "__main__":
    sys.exit(review(STUDIES, head))
