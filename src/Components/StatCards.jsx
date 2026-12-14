import { AlertCircle, CheckCircle2, Clock, Flame, Layers } from 'lucide-react'

export default function StatCards({ stats }) {
  const cards = [
    {
      title: 'Toplam Kayıt',
      value: stats.total,
      subtitle: `${stats.regularTasks} görev · ${stats.habits} alışkanlık`,
      icon: Layers,
      iconBg: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Tamamlanan',
      value: stats.completed,
      subtitle: `%${stats.completionRate} tamamlanma oranı`,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Bekleyen',
      value: stats.pending,
      subtitle: stats.pending === 0 ? 'Tüm işler tamam!' : 'Odaklanılmayı bekliyor',
      icon: Clock,
      iconBg: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Yüksek Öncelikli',
      value: stats.highPriorityPending,
      subtitle: stats.habits > 0 ? `${stats.habits} aktif alışkanlık takibi` : 'Acil bekleyen görev',
      icon: stats.highPriorityPending > 0 ? AlertCircle : Flame,
      iconBg: stats.highPriorityPending > 0 ? 'bg-rose-50 text-rose-600' : 'bg-violet-50 text-violet-600',
    },
  ]

  return (
    <section aria-label="Özet İstatistikler" className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{card.title}</p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                    {card.value}
                  </p>
                </div>
                <div className={`rounded-xl p-2.5 ${card.iconBg}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500">{card.subtitle}</p>
            </div>
          )
        })}
      </div>

      {/* Overall progress bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">Genel İlerleme Durumu</span>
          <span className="font-semibold text-indigo-600">%{stats.completionRate}</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
      </div>
    </section>
  )
}
