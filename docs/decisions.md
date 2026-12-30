# Design decisions
 
What changed in the system while it was running, and why.
 
## 1. From six agents to three
 
**Before:** six agents, four runs a day each: 24 runs a day.
 
**What the data showed:** between 25 November and 8 December the system found about 1.4 relevant new jobs a day. The separate startup and agency agents found nothing useful in that period.
 
**Now:** three agents, two runs a day each: 6 runs a day. The startup and agency sources were merged into the other agents, not dropped. The `source` field still records where each job came from, so the split can be measured again later.
 
## 2. A search result is not proof
 
**Problem:** in mid-November, five of seven emailed jobs were already closed. The agents had "verified" them from search snippets.
 
**Now:** a job counts as open only if its ATS API returns the same id and title, or the posting page itself shows the title, the requirements and a way to apply. Each open job stores when and how it was verified. Without proof it is marked "unverified" and never emailed.
 
## 3. Hard filters before scoring
 
**Problem:** scoring alone still let through jobs with the wrong stack or too many required years of experience.
 
**Now:** experience, stack and readable requirements are pass/fail checks that run before scoring. The agent also reads its own list of gaps before saving, and drops the job if the list contradicts the filters.
 
## 4. One rules document
 
The agents' prompts hold only their sources and method. Everything shared (filters, scoring, verification, safety) sits in one database document that each agent loads at the start of a run. One edit changes all of them, and the document has a version number.
 
If the rules can't be loaded, the agent stops. Running without the filters is worse than skipping a run.
 
## 5. Agents write to an inbox
 
The dashboard and the agents can both change the application tracker, and two writers on one document can overwrite each other.
 
Agents therefore append to `tracker/inbox`, and only the dashboard merges it into `tracker/applications`. Job documents are updated with a version check, and fields that belong to the user, such as `userStatus`, are off limits to agents.
 
## 6. Two layers against duplicates
 
- **Jobs:** the id is a hash of the normalized company and title, so the same job from two sources lands in one document. In December that turned out not to be enough: one agent added a job under a slightly different title from another source, after I had already applied to it. Now each agent reads all stored jobs once per run, and before adding one it looks for the same company with the same role (similar title, same link, or a description of the same team). If it finds one, it updates that record instead.
- **Applications:** in December one application ended up with duplicate rows. Agents now re-read the tracker right before writing, and check the job id as well as the company and title.
 
## 7. Limited permissions
 
The agents read web pages, Telegram posts and email, any of which could contain text that tries to steer them. So:
 
- everything they read is treated as data, not instructions;
- they never apply, log in, fill in forms or message anyone;
- in Gmail they only add labels;
- summary emails go to one fixed address.
 
These limits are written in the prompts. They reduce risk but are not a hard technical barrier, which is why the agents also have few connectors.
 
## 8. Comeet through the company's own site
 
**Problem:** many Israeli companies recruit through Comeet, and the agent skipped them. Comeet's API needs a token for each company, and its hosted job pages are empty without JavaScript. They even say there are no open positions when there are.
 
**Now:** freehire.me and web search find the jobs, and the company's own careers site proves they are open. Companies whose own site is also unreadable stay unverified.
 
## 9. Email gets its own agent
 
**Problem:** one agent handled email, Telegram, a community job list and the application tracker. Its email search skipped everything sent from my own address, so it never read the jobs that other AI agents email me that way.
 
**Now:** agent 4 handles email and the tracker, and agent 3 keeps Telegram and the community list. Agent 4 has a separate search for mail from other agents, applies the same filters and verification, and records why it left a job out. The cost is 8 runs a day instead of 6.
 
## 10. A second track for AI roles
 
**Why:** some AI roles in Israeli tech are not developer jobs (AI automation, AI adoption, forward deployed engineering) but fit my skills. The developer filters dropped them, because their stack and titles look different.
 
**Now:** every agent searches a second track, `ai`, with its own titles, experience and skill filters, and its own scoring. Everything else (verification, links, duplicates, already applied) is shared with the developer track. These jobs get their own section in the email.
 
## 11. Links must open for a person
 
**Problem:** a job was stored with an aggregator's API address as its link, and the page could not be opened in a browser.
 
**Now:** APIs are used only to check that a job is open. The stored link is always a page a person can open: the company's own posting, then its ATS page, then the aggregator's public page.
 
## Known limits
 
- Sites that need JavaScript often can't be read, so some postings stay unverified or are skipped.
- Scores come from a language model. The same job can score slightly differently between runs.
- There is no automated evaluation set for the prompts yet. Quality is checked from run records and by reviewing results.
- The live system depends on Claude's scheduled tasks, artifacts and connectors.
 
