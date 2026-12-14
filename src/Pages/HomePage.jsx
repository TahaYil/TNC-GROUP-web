import { Link } from 'react-router-dom'
import { ArrowRight, Flame, ListTodo, Sparkles } from 'lucide-react'
import StatCards from '../Components/StatCards'
import TaskList from '../Components/TaskList'
import { computeTaskStats } from '../Interfaces/taskInterface'

export default function HomePage({
  tasks,
  onToggleComplete,
  onIncrementStreak,
}) {
  const stats = computeTaskStats(tasks)
  const pendingPreview = tasks
    .filter((t) => !t.completed)
    .slice(0, 4)

  return (
    <div className="space-y-8">
      {/* Hero section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-50 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Günlük Planlayıcı &amp; Alışkanlık Takibi</span>
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Gününüzü organize edin, alışkanlıklarınızı seriye dönüştürün.
            </h1>
            <p className="text-sm leading-relaxed text-indigo-100 sm:text-base">
              Görevlerinizi kategorilere ayırın, öncelik belirleyin, alışkanlık serilerinizi
              takip edin. Tüm verileriniz tarayıcınızda güvenle saklanır.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/tasks"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-sm transition-colors hover:bg-indigo-50"
            >
              <ListTodo className="h-4 w-4" />
              <span>Görevleri Yönet</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              <span>Proje Yapısı</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Summary stat cards */}
      <StatCards stats={stats} />

      {/* Category breakdown + Active preview grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Category progress */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">Kategori Dağılımı</h2>
            <span className="text-xs font-medium text-slate-500">Tamamlanan / Toplam</span>
          </div>
          <div className="space-y-3.5">
            {stats.byCategory.map((cat) => {
              const pct = cat.total > 0 ? Math.round((cat.completed / cat.total) * 100) : 0
              return (
                <div key={cat.value} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">{cat.label}</span>
                    <span className="text-slate-500">
                      {cat.completed} / {cat.total}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Active / Pending Tasks preview */}
        <section className="space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-semibold text-slate-900">
                Bekleyen Görevler &amp; Alışkanlıklar
              </h2>
            </div>
            <Link
              to="/tasks"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              <span>Tümünü Gör</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <TaskList
            tasks={pendingPreview}
            onToggleComplete={onToggleComplete}
            onIncrementStreak={onIncrementStreak}
            emptyTitle="Bekleyen görev kalmadı!"
            emptyDescription="Harika gidiyorsunuz. Yeni bir görev veya alışkanlık eklemek için Görev & Alışkanlıklar sayfasına geçebilirsiniz."
          />
        </section>
      </div>
    </div>
  )
}
