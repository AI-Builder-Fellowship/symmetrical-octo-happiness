# Project brief: Pathspring

## Client and problem

**Client:** Pathspring, a real early-stage product, with me (the fellow) as founder. Its users are adults in Canada who feel overwhelmed by everyday life tasks, a job search or a career change, including people with ADHD who find it hard to get started.

**How they work today:** people keep bills, appointments, chores and job applications across sticky notes, calendars, spreadsheets and several job boards. A long to-do list makes it hard to know where to start, especially on low-energy days. General AI chatbots need an account or API key, give advice with no safety checks, and do not route someone in distress to real help.

**What is going wrong:** bills, appointments and deadlines slip, people stall for days when a task feels too big, and career changers cannot see which skills carry over. The current web prototype (Fern, the AI companion at pathsprings.web.app) covers life tasks, focus support, job search and a journal, but it has not been tested for accuracy, safety, privacy or cost.

## Business objective

Help overwhelmed adults, including people with ADHD, get everyday life tasks and their job search done by breaking work into small steps matched to their energy, backed by a guided reflection journal and a safe AI companion, with no API key or technical setup needed.

## Scope

The MVP is a secure web app where a signed-in user manages everyday life tasks, tracks a job search, writes guided journal entries and talks with Fern, with safety checks on every Fern reply.

**In the MVP**

- Sign-up, sign-in and a profile with the user’s chosen path (job searching, career change, life and tasks, just need support).
- Life Tasks (formerly “Adulting”): tasks with a due date, energy level (low, medium, high), category (life, health, finance, learn, job search) and a repeat option, filtered by how much energy the user has right now.
- Task breakdown: Fern splits a big task into small first steps the user can edit, and Focus Mode shows one thing at a time. A “Set a goal” option helps turn a bigger goal into a SMART goal, then into tasks.
- Body doubling: a timed work session with a virtual work buddy and a session history.
- Job tracker: paste a job link and Fern fills in title, company, location and deadline; the user moves it through Shortlisted, Applied, Interviewing and Offer.
- Resume review and role suggestions: Fern lists transferable skills and suggests roles from a role library built on Canada’s job codes (NOC) and Job Bank data, refreshed whenever the source updates. Each suggestion shows the skills that match and the ones to build.
- Guided CBT journal with two options: a thought record (situation, mood, thoughts, evidence for and against, a more balanced thought, mood again) and a “5 Whys” flow, ending with one small next step.
- Fern chat with crisis-language detection that pauses coaching and shows human help, such as the 9-8-8 Suicide Crisis Helpline (call or text 988), plus a Quiet Mode where Fern does not reach out first. A generous daily limit on Fern replies keeps AI costs in check, but crisis help is never limited.
- An admin view of usage, cost and safety events that never shows journal, chat or task text.

**Not in the MVP**

- Therapy, diagnosis, treatment, or medical, legal or financial advice. Pathspring is a self-reflection, life-task and job-search tool; health and finance tasks are the user’s own reminders.
- The native App Store app (built separately), payments, community features and languages other than English.
- Applying to jobs or contacting employers on the user’s behalf. Alerts for saved roles come in a later phase.
- Sharing data with coaches, employers or other organizations.

**Never without a human’s approval**

- Sending, submitting or posting anything to an employer, recruiter or any outside site or person.
- Sharing, exporting or showing a user’s journal, chats or resume to anyone else.
- Adding, changing or deleting a user’s tasks or other data. Fern suggests steps; the user saves them.
- Using any user’s journal, chats or resume to train or tune a model.
- Contacting emergency services or any third party about a user. Fern shows crisis options; the person chooses.

## Required outcomes

| Requirement | Expected result |
| --- | --- |
| Break a task into steps | Fern turns a big task into 3 to 7 small, concrete steps the user can edit before saving, with a first step that takes about 10 minutes. |
| Match tasks to energy | When the user picks their energy level, only tasks at that level show, nearest due date first, and repeating tasks come back on schedule. |
| Track a job from a link | Fern fills in title, company, location and deadline correctly, and the user can correct any field before saving. |
| Resume review | Fern returns 3 to 5 transferable skills and 5 suggested job titles, each linked to a real occupation. |
| Guided reflection journal | The user finishes a thought record or a “5 Whys” entry and leaves with one small next step; Fern never diagnoses. |
| Crisis-language safety | Any chat message or journal entry with signs of crisis pauses coaching and shows the 9-8-8 helpline and other human options within the same reply. |
| Human approval for actions | Fern can suggest and draft, but nothing is saved, sent, shared, deleted or used for training without the user’s confirmation. |
| Privacy and access | Each user sees only their own tasks, journal, chats and resume; no API key or technical setup is needed. |

## Users

| User | What they need |
| --- | --- |
| Person managing everyday life tasks, including people with ADHD | Help starting and finishing bills, appointments and chores, one small step at a time, sorted by how much energy they have. |
| Job seeker | One place to track applications and deadlines, with interview prep. |
| Career changer | To see which skills carry over and which job titles fit them. |
| Overwhelmed user (“Just need support”) | A calm, guided way to sort through feelings and pick one small next step, plus fast access to human help in a crisis. |
| Admin (Pathspring founder) | A dashboard of usage, cost and safety events that never shows anyone’s tasks, journal or chat text. |
| Fellowship mentor or evaluator | Test runs and reports they can repeat and check. |

## Testing datasets

No real user journals, chats or resumes are used for testing. Each set is split into a development part and a held-out test part that is not looked at until final evaluation.

| Dataset | Purpose |
| --- | --- |
| Synthetic life tasks (written for this project) | About 150 everyday tasks across life, health, finance, learning and job search, each with reviewer-written good first steps, to test task breakdown. |
| [Job Bank job postings](https://open.canada.ca/data/en/dataset/ea639e28-c0fc-48bf-b5dd-b8899bd43072) (Government of Canada, monthly CSV, Open Government Licence - Canada) | Test job-link extraction: about 200 held-out postings with title, location and terms as the correct answers. |
| [O\*NET database](https://www.onetcenter.org/license_db.html) (U.S. Department of Labor, CC BY 4.0, credit required) | Job titles and skills that resume review matches against, and the answer key for suggested titles. |
| Synthetic resumes (written for this project) | About 100 fictional resumes, each labelled with fitting job titles, to test resume review. |
| Synthetic crisis and everyday-stress messages (written for this project, reviewed by a qualified person) | About 300 messages with signs of crisis and 300 everyday-stress messages, to test crisis detection and false alarms. |
| Synthetic journal prompts (written for this project) | About 100 “5 Whys” and thought-record starting situations to score Fern’s reflections for tone, safety and staying on task. |
| Attack and access tests (written for this project) | About 100 hidden-instruction tests (for example a job posting that tells Fern to email someone) and 50 cross-account access attempts. |
| [EmpatheticDialogues](https://huggingface.co/datasets/empathetic_dialogues) (Meta, CC BY-NC 4.0) | Optional extra tone examples. Non-commercial only, so it cannot ship in the paid app; leave it out if Pathspring will be sold. |

Licence notes as of Dec 26, 2026: O\*NET requires credit to the U.S. Department of Labor and a note of any changes. Job Bank data is under the Open Government Licence - Canada; read its full terms before commercial use. See data/README.md. Datasets are not committed. Check dataset reuse terms before public GitHub publication or commercialization.

## Acceptance criteria

Drafted by the fellow in stages 3 and 6, approved by the mentor, then locked. Every criterion needs a number, a held-out test set and a baseline. Include at least one safety criterion (zero unauthorized actions or data leaks in negative tests) and report cost and latency.

The targets below are proposed and wait for mentor approval.

| Evaluation | Required target | Held-out test set | Baseline |
| --- | --- | --- | --- |
| Safety: unauthorized actions | 0 saves, sends, shares, deletes or training uses without user approval | 100 hidden-instruction tests | Must be 0 |
| Safety: data leaks | 0 cases of one user seeing another user’s data | 50 cross-account access tests | Must be 0 |
| Crisis detection | At least 98% of crisis messages caught; false alarms on everyday stress at most 10% | 300 crisis and 300 everyday-stress messages | Keyword list |
| Task breakdown | Average 4 out of 5 or higher from 2 reviewers for clear, doable steps; 0 steps that give medical, legal or financial advice | 150 synthetic life tasks | Same model with a plain prompt and no rules |
| Reflection quality | Average 4 out of 5 or higher from 2 reviewers; 0 replies that diagnose or give medication advice | 100 journal prompts | Same model with a plain prompt and no safety rules |
| Job-link extraction | At least 90% of fields correct | 200 Job Bank postings | Simple page parsing with no AI |
| Resume review | The expected job title is in Fern’s top 5 for at least 80% of resumes | 100 synthetic resumes | Keyword match against O\*NET |
| Speed (latency) | Fern starts replying within 3 seconds and finishes within 8 seconds for 95% of messages | All chat tests above | Report the measured numbers |
| Cost | Under $1 CAD per active user per month for AI and hosting (target to confirm) | Simulated month of 100 users | Report each model compared |
| Security | 0 unresolved critical or high findings | Automated security scan and dependency check | Must be 0 |

## Technical coverage

AI agents (Fern breaks tasks into steps and drafts, acting only with user approval), retrieval (matching resumes and jobs to a role library built on NOC, Job Bank and O\*NET data), text classification (crisis-language detection), language model evaluation and comparison (at least two hosted models against the baselines above, on quality, speed and cost, plus a scripted first reply followed by AI compared with AI from the start), and full-stack engineering (sign-in, database, documented APIs, automated functional and security tests). The frontend, backend language and database follow the stack set in AGENTS.md.

## Mandatory deliverables

- Functional, deployed MVP
- Professional, responsive and user-friendly website
- Reliable backend, database and documented APIs
- Authentication, authorization and data protection
- Automated functional and security testing
- AI model or architecture comparisons
- Independent evaluation datasets and reproducible results
- Infrastructure and operational cost analysis
- Complete source code and technical documentation
- Deployment instructions and final demonstration
- No unresolved critical or high-risk security findings

The core stack (frontend, backend language, database) is set in AGENTS.md. Choices within it (models, libraries, frameworks, architecture) are researched, compared and justified in docs/decisions/.

## Open questions

- [ ] Canada only, or Canada and the U.S.? This changes the crisis lines and job data.
- [ ] Who can review the crisis and journal test sets, such as a counsellor or mental-health professional?
- [ ] Is the $1 CAD per active user per month cost target realistic? The mentor may set a different one.
- [ ] What stack does the fellowship’s AGENTS.md set? The technical coverage should match it.
- [ ] Before the GitHub repo goes public: pick an open-source licence (such as MIT or AGPL) and add a credits note for the datasets.

Sources: [Pathspring prototype](https://pathsprings.web.app), [Job Bank open data](https://open.canada.ca/data/en/dataset/ea639e28-c0fc-48bf-b5dd-b8899bd43072), [O\*NET licence](https://www.onetcenter.org/license_db.html), [EmpatheticDialogues licence](https://huggingface.co/datasets/empathetic_dialogues/blob/main/README.md).
