# Job Search Agents

Four scheduled AI agents that find junior developer jobs in Israel, check at the source that each one is still open, score it against my CV, and update a shared dashboard.

Built with Claude. The dashboard interface is in Hebrew.

![Dashboard with demo data](docs/img/dashboard.png)

## How it works

```mermaid
flowchart LR
  subgraph Sources
    S1[ATS APIs<br>startup lists]
    S2[Job boards<br>agencies]
    S3[Telegram<br>community job list]
    S4[Gmail alerts<br>other agents' emails]
  end
  S1 --> A1[Agent 1]
  S2 --> A2[Agent 2]
  S3 --> A3[Agent 3]
  S4 --> A4[Agent 4]
  R[(Shared rules)] -.-> A1 & A2 & A3 & A4
  A1 & A2 & A3 & A4 --> F{Filter, verify,<br>score}
  F -->|open and relevant| DB[(Jobs database)]
  DB --> D[Dashboard]
  F -->|verified, 75+| E[Summary email]
```

1. **Load the rules.** Each agent reads one shared rules document. If it can't, it stops.
2. **Collect.** Each agent covers its own sources and remembers where it stopped last time.
3. **Filter.** Wrong stack, too much required experience, or unreadable requirements: the job is dropped.
4. **Verify.** The job must appear in the company's ATS API, or on its own posting page with a way to apply. A search result is not proof.
5. **Score.** 0 to 100, with reasons, gaps, and which CV version to send.
6. **Save and report.** The same job from two sources becomes one record. High matches go into a single email.

The agents never apply to jobs, log in to sites or message anyone.

## Agents

| Agent | Sources | Schedule |
|---|---|---|
| [1. Hiring systems and startups](agents/agent-1-ats.md) | Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, Comeet, freehire.me | Sun–Thu, twice a day |
| [2. Job boards and agencies](agents/agent-2-boards.md) | Drushim, AllJobs, JobMaster, Jobnet, TechMap, recruiting agencies | Sun–Thu, twice a day |
| [3. Telegram and community list](agents/agent-3-telegram.md) | Public Telegram channels, a community job list | Sun–Thu, twice a day |
| [4. Email and tracking](agents/agent-4-email.md) | Gmail alerts, jobs emailed by other agents, application updates | Sun–Thu, twice a day |

All four follow the same [shared rules](agents/shared-rules.md).

## What I learned from running it

- **Six agents became three.** Two of them found nothing useful, so I merged their sources. Runs went from 24 to 6 a day. Email later got its own agent again, which makes 8.
- **Verification needed real proof.** Early on, five of seven emailed jobs were already closed.
- **Filters come before scores.** Scoring alone still let through jobs with the wrong stack or too much required experience.

The full reasoning is in [docs/decisions.md](docs/decisions.md).

## The dashboard

- Jobs from all agents, with filters, stages and charts
- CV library, and a studio that tailors a CV to one job without inventing facts
- Application tracker with CSV and Excel export

![CV tailoring studio with demo data](docs/img/studio.png)

### Try the demo

The demo runs in the browser with made-up data and saves nothing:

```bash
python3 -m http.server 8000
# open http://localhost:8000/dashboard/
```

CV tailoring calls Claude, so in the demo it shows one prepared example.

### Run your own

1. Install the skill in [`skill/job-search-dashboard`](skill/job-search-dashboard/SKILL.md) in Claude.
2. Ask Claude to build a job-search dashboard with agents, and answer its questions.

You need artifacts with a database, scheduled tasks and a Gmail connection. The skill creates the original six-agent layout; the prompts in `agents/` are the later four-agent version.

## Repository

```text
agents/      Prompts and shared rules, with personal details removed
dashboard/   The dashboard, its settings file and the demo data
docs/        Design decisions and screenshots
scripts/     The job-id function used to prevent duplicates, with tests
skill/       A Claude skill that builds the whole system
```

## How it was built

Claude wrote the code and drafted the prompts. I defined what the system should do, set the filtering, verification and safety rules, ran it on my own job search, reported what went wrong, and decided what to change.

## License notes

The dashboard loads [Chart.js](https://github.com/chartjs/Chart.js), [PDF.js](https://github.com/mozilla/pdf.js), [pdf-lib](https://github.com/Hopding/pdf-lib), [xlsx-js-style](https://github.com/gitbrent/xlsx-js-style) and the [Heebo](https://github.com/OdedEzer/heebo) font from public CDNs. Each has its own open-source license.
