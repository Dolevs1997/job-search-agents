"""Stable job id, shared by every agent and by the dashboard.

The same company + title always gives the same id, so two agents that find
the same job on different sites update one document instead of creating two.

Usage: python3 scripts/job_id.py "<company>" "<title>"
"""
import hashlib
import re
import sys


def normalize(text: str) -> str:
    text = text.lower().replace("ltd", "").replace('בע"מ', "")
    return re.sub(r"[^0-9a-z֐-׿]+", "", text)


def job_id(company: str, title: str) -> str:
    key = f"{normalize(company)}|{normalize(title)}"
    return hashlib.sha1(key.encode()).hexdigest()[:16]


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    print(job_id(sys.argv[1], sys.argv[2]))
