import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { options, label, plan } from '../docs/app.js'

const root = new URL('../', import.meta.url)
export const read = file => readFile(new URL(file, root), 'utf8')
const write = (file, content) => writeFile(new URL(file, root), content)
export const pages = 'https://mr-arbab.github.io/customer-acquisition-toolkit/'
export const github = 'https://github.com/mr-arbab/customer-acquisition-toolkit'
const explore = 'https://joinphynixclub.com/explore'
export const title = 'How to Get Your First 100 Customers: The Startup Customer Acquisition Playbook'
const prior = [
  ['Startup Promotion Directory', explore + '/p/4a4daaae-6075-4c71-917d-4925db4ea697'],
  ['Startup Funding Opportunities', explore + '/p/9f381c80-b83d-4215-8169-9745cfa68983']
]
export const templates = [
  ['ideal-customer-profile.md', 'Ideal Customer Profile'],
  ['customer-discovery-interview.md', 'Customer Discovery Interview'],
  ['channel-experiment-tracker.csv', 'Channel Experiment Tracker'],
  ['seven-day-acquisition-plan.md', 'Seven-Day Acquisition Plan'],
  ['customer-feedback-tracker.csv', 'Customer Feedback Tracker']
]

// Shared escaping and static-first record cards follow the SOURCE 002 builder.
export const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
export function safeUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''
  } catch {
    return ''
  }
}

function href(value, text) {
  const url = safeUrl(value)
  if (!url) throw new Error(`Invalid HTTPS URL: ${value}`)
  return `<a href="${esc(url)}">${esc(text)}</a>`
}
const mdLink = ([text, url]) => `[${text}](${url})`
const numbered = steps => steps.map((step, index) => `${index + 1}. ${step}`).join('\n')
const list = values => values.includes('*') ? 'All listed options' : values.map(label).join(', ')
const terms = {
  products: 'Product type', stages: 'Startup stage', audiences: 'Target customers',
  budget: 'Marketing budget', objectives: 'Primary objective', capacity: 'Team capacity'
}
const definition = (term, value) => `<dt>${esc(term)}</dt><dd>${esc(value)}</dd>`

function card(row, sources) {
  return `<article class="card" id="${esc(row.id)}" data-record="${esc(JSON.stringify(row))}">
<h3>${esc(row.title)}</h3>
<p data-reason></p>
<dl>
${Object.entries(terms).map(([field, term]) => definition(term, Array.isArray(row[field]) ? list(row[field]) : label(row[field]))).join('\n')}
${definition('Setup effort (editorial estimate)', row.effort)}
${definition('Required resources', row.resources)}
${definition('Success indicators', row.kpis)}
${definition('Risks and limitations', row.limitations)}
</dl>
<h4>Execution steps</h4>
<ol>${row.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
${row.references.length ? `<p class="links">${row.references.map(id => href(sources[id][1], sources[id][0])).join(' ')}</p>` : ''}
</article>`
}

const description = 'Find customer acquisition strategies for your first 10, 100 or 1,000 customers. Compare channels by product, audience, team capacity and budget.'
export function makeHtml({ strategies, sources }, resource) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Customer Acquisition Strategy Finder | PhynixClub</title>
<meta name="description" content="${description}">
<meta property="og:title" content="Customer Acquisition Strategy Finder | PhynixClub">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${pages}">
<link rel="canonical" href="${pages}">
<link rel="stylesheet" href="styles.css">
<script type="module" src="app.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar"><a href="./">PhynixClub</a><nav aria-label="Project links">
<a href="#directory">Strategies</a> <a href="#templates">Templates</a>
${href(github, 'GitHub')} ${href(github + '/tree/main/skills/customer-acquisition', 'Agent Skill')}
</nav></div></header>
<main id="main" class="wrap">
<section class="intro">
<h1>Customer Acquisition Strategy Finder</h1>
<p>${description}</p>
</section>
<section aria-labelledby="finder-title">
<h2 id="finder-title">Find a strategy for your startup</h2>
<p>Choose your constraints to see up to three options. Budget tiers describe incremental cash needs. Every strategy takes time.</p>
<details><summary>How matching works</summary><p>Product, audience, stage, budget and team capacity determine eligibility. Eligible strategies earn four points for matching the objective, two for an explicit product match and two for an explicit audience match. Strategy IDs break ties alphabetically. Results are hypotheses to test.</p></details>
<form id="finder" hidden>
${Object.entries(terms).map(([field, term]) => `<label>${term}<select name="${field}" required><option value="">Choose one</option>${options[field].map(value => `<option value="${esc(value)}">${esc(label(value))}</option>`).join('')}</select></label>`).join('\n')}
<div><button type="submit">Find strategies</button> <button type="reset">Reset</button></div>
</form>
<noscript><p>Browse the complete strategy directory below. Enable JavaScript for personalized matching.</p></noscript>
<section id="results" aria-labelledby="results-title" hidden>
<h2 id="results-title">Your recommended strategies</h2><p role="status"></p><div class="cards"></div>
<section><h3>Seven days with your first match</h3><ol data-plan></ol></section>
</section>
</section>
<section id="templates"><h2>Download the growth templates</h2>
<ul>${templates.map(([name, text]) => `<li><a href="templates/${name}" download>${text} (${name.split('.').at(-1).toUpperCase()})</a></li>`).join('')}</ul></section>
<section id="directory"><h2>Compare ${strategies.length} customer acquisition strategies</h2>
<div class="cards">${strategies.map(row => card(row, sources)).join('\n')}</div></section>
</main>
<footer class="wrap">
${href(resource || 'https://joinphynixclub.com/explore', resource ? 'Read the PhynixClub playbook' : 'Browse PhynixClub Resources')}
${href('https://joinphynixclub.com', 'Join PhynixClub with a free account')}
<a href="data/strategies.json">Strategy data</a>
</footer>
</body>
</html>
`
}

function publication({ strategies, sources }) {
  const interviews = strategies.find(row => row.id === 'interviews')
  return `# ${title}

Pick one group with a recent, costly problem. Learn how they handle it today. Help a few of them complete the task manually and ask for a concrete commitment. Once the same customers buy for the same reason, test one repeatable way to reach more of them. Scale a channel when the people it brings in reach value and come back.

[Find a customer acquisition strategy](${pages}) based on your product, stage, audience, budget and capacity.

## First 10 customers — learn who buys and why

- Describe your ideal customer in one sentence, including role, trigger and task. For example, “Operations leads at small clinics who reconcile appointment changes by hand every Friday.” Find public discussions of the task and ask group moderators or satisfied contacts for permission to recruit interviews.
- Reconstruct the last incident. Ask what triggered it, who had to step in, what it cost, and who approves a change. Record repeated patterns and record contradictory answers.
- Turn the pattern into an offer: “We help [role] complete [task] when [trigger] happens, using [workflow].” Demo one representative task with approved or synthetic inputs. For an AI product, show where a human checks the output and how errors are handled.
- Ask for a dated pilot, a real task and a named decision-maker. Record whether the prospect follows through, reaches the agreed result and pays if payment is the intended model. Ask what they would revert to if you stopped helping.

## First 100 customers — make one channel repeatable

- Pick a channel that already produced qualified conversations. Run it twice for the same buyer segment and record eligible exposures, replies or trials, first-value completions and customers. Keep the offer steady while changing one variable.
- Fix onboarding friction before expanding traffic. Watch a willing customer attempt the first valuable task, record the failure point, and verify whether the next cohort reaches it more often.
- Ask for a referral after a customer reports a result. Let them forward a short invitation to one peer. Publish a tested walkthrough for a question that appears across interviews. Run a small partner workshop only if the partner serves the same segment and both sides agree on distribution and opt-ins.

## First 1,000 customers — expand with retention and cost in view

- Group users by first-touch channel and signup week. Define activation as a completed valuable task and retention as repeating it at the next natural interval. Compare cohorts with the same observation period.
- Track cash spent and founder hours per new customer. If you value time in money, save the hourly assumption alongside the result. Include the sample size, attribution gaps and results from customers still in their evaluation window.
- Turn a genuinely shareable outcome into a user-initiated loop. Measure whether recipients reach value and senders keep using it. For marketplaces, track each side and successful matches in the same niche before expanding geography.
- Assign an owner to each experiment, set a review date and write down a stop rule before increasing effort. Pause a channel when acquisition grows while activation, retention, support capacity or cost moves outside your own bounds.

## Compare acquisition channels

| Strategy | Best-fit milestones | Cash tier | Setup time (editorial estimate) | First signal to measure |
| --- | --- | --- | --- | --- |
${strategies.map(row => `| [${row.title}](${pages}#${row.id}) | ${row.objectives.join(', ')} | ${row.budget} | ${row.effort} | ${row.kpis} |`).join('\n')}

## Run a seven-day acquisition experiment

Start with discovery interviews if you still need to validate demand. For an existing channel, substitute its steps and keep the baseline, effort cap and review date.

${numbered(plan(interviews))}

## Use the toolkit

${templates.map(([file, text]) => `- ${mdLink([text, pages + 'templates/' + file])}`).join('\n')}
- [Interactive Acquisition Strategy Finder](${pages})
- [Customer Acquisition Agent Skill](${github}/tree/main/skills/customer-acquisition)

For distribution venues, use the ${mdLink(prior[0])}. For financing the next milestone, see ${mdLink(prior[1])}.

## Evidence and limits

The sources cover manual discovery, search guidance and channel rules. The effort ranges and matching rules are editorial judgments. Set a baseline and a decision threshold using your own budget, available time and sales cycle. A week can test feasibility and early behavior. Search discovery, paid conversion and retention may need longer windows. Record what you can observe, including failed attempts and missing attribution.

${Object.values(sources).map(source => `- ${mdLink(source)}`).join('\n')}
`
}

const data = JSON.parse(await read('data/strategies.json'))
const { resource } = JSON.parse(await read('release.json'))
if (resource && !/^https:\/\/joinphynixclub\.com\/explore\/p\/[a-f0-9-]+$/.test(resource)) {
  throw new Error('Expected the verified public Explore permalink')
}

if (process.argv[1] && new URL(process.argv[1], 'file:').href === import.meta.url) {
  const destination = resource || explore
  await Promise.all(['docs/templates/', 'docs/data/'].map(path => mkdir(new URL(path, root), { recursive: true })))
  await Promise.all([
    write('docs/index.html', makeHtml(data, resource)),
    write('publication.md', publication(data)),
    write('docs/.nojekyll', ''),
    write('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${pages}</loc></url></urlset>\n`),
    copyFile(new URL('data/strategies.json', root), new URL('docs/data/strategies.json', root)),
    ...templates.map(async ([name]) => {
      const body = await read('templates/' + name)
      await write('docs/templates/' + name, body.replaceAll(explore, destination))
    })
  ])
}
