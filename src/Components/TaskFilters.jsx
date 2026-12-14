import { ArrowUpDown, FilterX, Search } from 'lucide-react'
import { TASK_CATEGORIES, TASK_PRIORITIES } from '../Interfaces/taskInterface'

const STATUS_TABS = [
  { value: 'all', label: 'Tümü' },
  { value: 'pending', label: 'Bekleyen' },
  { value: 'completed', label: 'Tamamlanan' },
]

export default function TaskFilters({
  filters,
  onFilterChange,
  onResetFilters,
  totalCount,
  filteredCount,
}) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.status !== 'all' ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.priority !== 'all' ||
    filters.sortBy !== 'newest'

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Görev veya alışkanlık ara..."
            aria-label="Görev veya alışkanlık ara"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>

        {/* Status pills */}
        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => onFilterChange('status', tab.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                filters.status === tab.value
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Secondary filter selects */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <select
          value={filters.type}
          onChange={(e) => onFilterChange('type', e.target.value)}
          aria-label="Tür filtresi"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="all">Tüm Türler (Görev &amp; Alışkanlık)</option>
          <option value="task">Sadece Görevler</option>
          <option value="habit">Sadece Alışkanlıklar</option>
        </select>

        <select
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
          aria-label="Kategori filtresi"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="all">Tüm Kategoriler</option>
          {TASK_CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        <select
          value={filters.priority}
          onChange={(e) => onFilterChange('priority', e.target.value)}
          aria-label="Öncelik filtresi"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="all">Tüm Öncelikler</option>
          {TASK_PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label} Öncelik
            </option>
          ))}
        </select>

        <div className="relative flex items-center">
          <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
          <select
            value={filters.sortBy}
            onChange={(e) => onFilterChange('sortBy', e.target.value)}
            aria-label="Sıralama ölçütü"
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
          >
            <option value="newest">Sırala: En Yeni</option>
            <option value="priority">Sırala: Öncelik (Yüksek → Düşük)</option>
            <option value="dueDate">Sırala: Tarihe Göre</option>
            <option value="title">Sırala: Alfabetik (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Results summary & reset */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-500">
        <span>
          Toplam <strong className="text-slate-700">{totalCount}</strong> kayıttan{' '}
          <strong className="text-indigo-600">{filteredCount}</strong> tanesi listeleniyor
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-700"
          >
            <FilterX className="h-3.5 w-3.5" />
            <span>Filtreleri Temizle</span>
          </button>
        )}
      </div>
    </div>
  )
}
