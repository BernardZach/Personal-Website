Job boards are a firehose. The listings I actually wanted were spread across thousands of company career pages, and the big aggregators buried them under reposts, mismatched titles, and roles that said "junior" in the title and "5+ years" in the body. So I built Scout: a pipeline on my home server that finds new listings every night, throws most of them away for free, and asks an LLM to rank what's left against my own profile.

It's been running for months now. This is how it works, and the four things it taught me that I didn't expect.

## How it works

Scout's watchlist holds **15,867 companies** that hire through Greenhouse, Lever, Ashby, or SmartRecruiters, and about 9,000 of them still have a live job board. All four have public job-board APIs, so there's no scraping and nothing touches LinkedIn or Indeed. Every night at 2am it fetches each company's open roles, normalizes them into one shape, and dedupes them. It has seen about **750,000 listings** so far, and around 260,000 are open at any given time.

Nobody can read that, and paying an LLM to read it would be silly, so scoring happens in two tiers:

1. **A rule-based prefilter (free).** Plain Python checks: does the listing mention my stack, is the title a role I'd take, is it too senior, is it remote and US-based. Every verdict is saved with its reasons, pass or fail, so "why didn't I see this job?" always has an answer.
2. **LLM scoring (paid).** Survivors go to Claude Haiku with my profile and get back a structured result: a 0–100 score and a short written rationale. The dashboard sorts by score, and I read the rationale before I read the listing.

Nothing auto-applies. Scout decides what's worth my time to read, and I decide everything else.

The stack is deliberately boring: FastAPI, SQLite, APScheduler, and a React dashboard, all in one Docker container on a Proxmox box in my house.

## Lesson 1: the cost cap is part of the design

The first version scored every prefilter survivor on every run. That was fine with 20 companies. Then I bulk-imported about 15,000 more from an open dataset, and the next run had a backlog of roughly **43,600 listings** to score. At that pace it projected to about 49 hours and $73 for a single run, and I only caught it because the progress bar looked wrong.

Now each run has a hard cap on LLM calls. Newest listings go first, and leftover budget works backward through the backlog, so a big backlog drains over several nights instead of landing in one bill. Cost scales with the number of calls, not with time, so "it's running in the background, it's fine" is exactly how you get a surprise invoice.

## Lesson 2: "succeeded" isn't the same as "worked"

In August the API key Scout uses stopped being valid. Every scoring call failed with a 401. Scout logged each failure, finished the run, and marked it **succeeded**, because the run itself hadn't crashed.

It stayed that way for about three months. Discovery kept working, so the dashboard kept filling with new listings and nothing looked wrong. Meanwhile the unscored backlog quietly grew to **37,000**.

The fix was one rule: if a run tried to score listings and *every* call failed, the run is marked **failed**. The general lesson stuck with me more than the fix did: a status should describe whether the job did its job, not whether the process exited cleanly.

## Lesson 3: a filter is a statement of what you want

In December I changed direction, toward applied AI and product engineering, and took a hard look at what the prefilter was letting through. Among the survivors were **286 "Account Executive" roles** and **211 with "Mechanical" in the title**, from Battery Mechanical Engineer to HVAC technician. They passed because the description mentioned Python or SQL somewhere.

The prefilter only looked at whether the description mentioned my stack. It never asked whether the *title* was a job I'd take. I added two title checks: the title has to contain a role word (engineer, developer, full stack, AI, and so on), and it can't contain an excluded one (manager, sales, hardware, QA, and so on).

Before changing anything I dry-ran the new rules against real data. The backlog dropped from 37,392 to about 11,500. Of the 576 listings that had scored highly in the past, **530 still passed (92%)**, and about 60% of the past low scorers were now filtered out. That was the trade I wanted: much less noise without losing the good ones.

After re-running the prefilter for real, **5,659** listings were worth scoring. Scoring 5,513 of them cost **$13.28**, about a quarter of a cent each.

## Lesson 4: the unglamorous parts are most of the work

- **Dead companies.** In one early run, 6,025 of the watchlisted companies failed with "board not found": renamed companies, moved boards, typos in the dataset. They failed again the next night, and every night after, each one a wasted HTTP call. Scout now marks a company dead the first time its board comes back "not found." That response is unambiguous, unlike a timeout.
- **Rate limits.** Greenhouse started pushing back in late November, and one run skipped about 1,500 boards. All fetches now retry on 429s and timeouts, respect the `Retry-After` header, and never retry a 404, since a 404 is how a company gets marked dead.
- **Blocking the server.** The prefilter is a plain loop over every unscored listing. Over a large backlog it pins the CPU and blocks the same process that serves the dashboard, so the site stops answering. My uptime monitor dutifully reported Scout as down. The fix, yielding every few hundred listings and committing in batches, is next on the list.

## What's next

The scores need calibrating. Haiku is generous: plenty of listings land at 92, and a few roles in other countries slip through because their ATS marks them "remote." The real fix isn't a better prompt. It's an **eval set**: label a hundred listings myself, measure how often the scorer agrees with me, and only change the prompt or model when the number goes up.

That's the part I've come to like most about building with LLMs. The model call is one line. Everything around it, the filtering, the cost ceiling, the failure modes, and knowing whether it's actually right, is the engineering.
