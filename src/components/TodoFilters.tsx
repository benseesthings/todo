import type { Filter } from '../types'

const FILTERS: Filter[] = ['all', 'active', 'completed']

type Props = {
  value: Filter
  onChange: (filter: Filter) => void
}

export default function TodoFilters({ value, onChange }: Props) {
  return (
    <div className="filters" role="group" aria-label="Filter todos">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          className={filter === value ? 'filter active' : 'filter'}
          aria-pressed={filter === value}
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}
