export const options = {
  products: ['B2B SaaS', 'B2C', 'AI', 'developer tool', 'marketplace', 'other'],
  stages: ['idea', 'mvp', 'early traction', 'growth'],
  audiences: ['businesses', 'developers', 'consumers', 'creators'],
  budget: ['zero', 'limited', 'flexible'],
  objectives: ['10', '100', '1000'],
  capacity: ['solo founder', 'small team']
}

const matches = (values, value) => values.includes('*') || values.includes(value)

export function recommend(strategies, input) {
  if (!Object.entries(options).every(([key, values]) => values.includes(input[key]))) return []
  return strategies.filter(row =>
    matches(row.products, input.products) && matches(row.audiences, input.audiences) &&
    row.stages.includes(input.stages) &&
    options.budget.indexOf(row.budget) <= options.budget.indexOf(input.budget) &&
    options.capacity.indexOf(row.capacity) <= options.capacity.indexOf(input.capacity)
  ).map(row => {
    const objective = row.objectives.includes(input.objectives)
    const product = row.products.includes(input.products)
    const audience = row.audiences.includes(input.audiences)
    return {
      row,
      score: 4 * objective + 2 * product + 2 * audience,
      reason: [
        `Feasible at ${label(input.stages)} with your budget and team capacity.`,
        `Applicable to ${input.products} targeting ${input.audiences}${product || audience ? ' with a specific product or audience match' : ''}.`,
        objective ? `Designed for the first ${Number(input.objectives).toLocaleString('en')} customers.`
          : 'Use this as a supporting experiment for your milestone.'
      ].join(' ')
    }
  }).sort((a, b) => b.score - a.score || a.row.id.localeCompare(b.row.id, 'en')).slice(0, 3)
}

export function label(value) {
  if (value === 'mvp') return 'MVP'
  if (options.objectives.includes(value)) return `First ${Number(value).toLocaleString('en')}`
  return value[0].toUpperCase() + value.slice(1)
}

export function plan(row) {
  return [
    `Write one customer segment and define the outcome to count. Set an hours cap and a decision date for ${row.title.toLowerCase()}.`,
    `Gather these resources: ${row.resources}.`,
    row.steps[0],
    row.steps[1],
    row.steps[2],
    `Record the counts and denominator. Review these signals: ${row.kpis}`,
    'Choose whether to repeat, change one variable, or pause. Set a follow-up date for slower signals.'
  ]
}

// Enhance the generated cards in place. The complete directory stays visible.
if (typeof document !== 'undefined') {
  const form = document.querySelector('#finder')
  const results = document.querySelector('#results')
  const cards = [...document.querySelectorAll('[data-record]')]
  const strategies = cards.map(card => JSON.parse(card.dataset.record))

  form.addEventListener('submit', event => {
    event.preventDefault()
    const matches = recommend(strategies, Object.fromEntries(new FormData(form)))
    const items = matches.map(({ row, reason }) => {
      const card = document.getElementById(row.id).cloneNode(true)
      card.removeAttribute('id')
      card.removeAttribute('data-record')
      card.classList.add('strong')
      card.querySelector('[data-reason]').textContent = reason
      return card
    })
    results.querySelector('.cards').replaceChildren(...items)
    results.querySelector('[role=status]').textContent = items.length
      ? `${items.length} compatible ${items.length === 1 ? 'strategy' : 'strategies'}`
      : 'No compatible strategies. Browse the directory and review your constraints.'
    const list = results.querySelector('ol[data-plan]')
    list.replaceChildren(...(matches.length ? plan(matches[0].row).map(task => {
      const item = document.createElement('li')
      item.textContent = task
      return item
    }) : []))
    list.parentElement.hidden = !matches.length
    results.hidden = false
  })
  form.addEventListener('reset', () => { results.hidden = true })
  form.hidden = false
}
