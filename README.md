# Customer Acquisition Toolkit

Find an acquisition strategy for your first 10, 100 or 1,000 customers. Compare channels by product, audience, startup stage, cash and capacity, then run one measurable seven-day experiment.

## Quick start

- [Open the Acquisition Strategy Finder](https://mr-arbab.github.io/customer-acquisition-toolkit/).
- [Read the PhynixClub playbook draft](publication.md) or [browse PhynixClub Explore](https://joinphynixclub.com/explore).
- Run locally with `node scripts/build.mjs`, then serve `docs/` with any static HTTP server. Run `node --test` for the focused checks. No dependencies are required.

**Example** — Choose B2B SaaS, MVP, businesses, zero budget, first 10 and solo founder. The Finder surfaces founder-led demos plus compatible discovery and community strategies. For a demo, recruit one willing prospect, test one real workflow with approved data and record whether they accept a dated pilot.

## Download the templates

- [Ideal Customer Profile](https://mr-arbab.github.io/customer-acquisition-toolkit/templates/ideal-customer-profile.md)
- [Customer Discovery Interview](https://mr-arbab.github.io/customer-acquisition-toolkit/templates/customer-discovery-interview.md)
- [Channel Experiment Tracker](https://mr-arbab.github.io/customer-acquisition-toolkit/templates/channel-experiment-tracker.csv)
- [Seven-Day Acquisition Plan](https://mr-arbab.github.io/customer-acquisition-toolkit/templates/seven-day-acquisition-plan.md)
- [Customer Feedback Tracker](https://mr-arbab.github.io/customer-acquisition-toolkit/templates/customer-feedback-tracker.csv)

The same files are in [templates/](templates/).

## Use the Agent Skill

Read [SKILL.md](skills/customer-acquisition/SKILL.md) with the agent or follow your agent’s instructions for adding a local skill. Keep the strategy dataset available for reference. Provide your product, stage, audience, objective, time and cash caps, and measured results if available. Review every draft yourself.

## Methodology and limitations

[The canonical strategy dataset](data/strategies.json) contains 15 strategies and their reference sources. The build renders all strategies into HTML. JavaScript filters by eligibility, then scores objective, product and audience fit. The weekly plans and effort ranges are editorial estimates. Validate feasibility and lagging results with your own cohorts. See [the distribution package](distribution.md) for demand research and launch drafts.

The toolkit is available without registration. [Create a free PhynixClub account](https://joinphynixclub.com) if you want to participate in the community.

[MIT license](LICENSE).
