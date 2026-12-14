import { Link } from 'react-router-dom'
import {
  Calendar,
  Check,
  Eye,
  Flame,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'
import { CATEGORY_MAP, PRIORITY_MAP } from '../Interfaces/taskInterface'

export default function TaskCard({
  task,
  onToggleComplete,
  onIncrementStreak,
  onEdit,
  onRequestDelete,
}) {
  const categoryInfo = CATEGORY_MAP[task.category] || {
    label: task.category,
    badgeClass: 'bg-slate-100 text-slate-700 ring-slate-200',
  }
  const priorityInfo = PRIORITY_MAP[task.priority] || {
    label: task.priority,
    badgeClass: 'bg-slate-100 text-slate-700 ring-slate-200',
  }

  const todayStr = new Date().toISOString().slice(0, 10)
  const isOverdue = Boolean(task.dueDate && !task.completed && task.dueDate < todayStr)
  const streakProgress =
    task.type === 'habit'
      ? Math.min(100, Math.round((task.streak / Math.max(1, task.targetStreak)) * 100))
      : 0

  return (
    <article
      className={`group rounded-2xl border p-4 transition-all ${
        task.completed
          ? 'border-slate-200 bg-slate-50/70'
          : 'border-slate-200 bg-white shadow-xs hover:border-indigo-200 hover:shadow-md'
      }`}
    >
      <div className="flex items-start gap-3.5">
        {/* Complete checkbox */}
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-label={task.completed ? 'Tamamlandı işaretini kaldır' : 'Tamamlandı olarak işaretle'}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
            task.completed
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-slate-300 bg-white text-transparent hover:border-indigo-500'
          }`}
        >
          <Check className="h-4 w-4" />
        </button>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                task.type === 'habit'
                  ? 'bg-orange-50 text-orange-700 ring-orange-200'
                  : 'bg-slate-100 text-slate-700 ring-slate-200'
              }`}
            >
              {task.type === 'habit' && <Flame className="h-3 w-3" />}
              {task.type === 'habit' ? 'Alışkanlık' : 'Görev'}
            </span>

            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${categoryInfo.badgeClass}`}
            >
              {categoryInfo.label}
            </span>

            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${priorityInfo.badgeClass}`}
            >
              {priorityInfo.label}
            </span>

            {task.dueDate && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-medium ${
                  isOverdue ? 'text-rose-600' : 'text-slate-500'
                }`}
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>{task.dueDate}</span>
                {isOverdue && <span className="font-semibold">(Gecikmiş)</span>}
              </span>
            )}
          </div>

          <h3
            className={`mt-2 text-base font-semibold ${
              task.completed ? 'text-slate-400 line-through' : 'text-slate-900'
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p
              className={`mt-1 text-sm ${
                task.completed ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Habit streak tracker */}
          {task.type === 'habit' && (
            <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl bg-orange-50/70 px-3 py-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-800">
                <Flame className="h-4 w-4 text-orange-500" />
                <span>
                  Seri: {task.streak} / {task.targetStreak} gün
                </span>
              </div>
              <div className="h-2 min-w-[100px] flex-1 overflow-hidden rounded-full bg-orange-100">
                <div
                  className="h-full rounded-full bg-orange-500 transition-all duration-300"
                  style={{ width: `${streakProgress}%` }}
                />
              </div>
              {onIncrementStreak && (
                <button
                  type="button"
                  onClick={() => onIncrementStreak(task.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-orange-700 ring-1 ring-orange-200 transition-colors hover:bg-orange-100"
                >
                  <Plus className="h-3 w-3" />
                  <span>+1 Gün</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex shrink-0 flex-col gap-1 sm:flex-row">
          <Link
            to={`/tasks/${task.id}`}
            title="Detay Görüntüle"
            aria-label={`${task.title} detayları`}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-indigo-600"
          >
            <Eye className="h-4 w-4" />
          </Link>

          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(task)}
              title="Güncelle"
              aria-label={`${task.title} düzenle`}
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
            >
              <Pencil className="h-4 w-4" />
            </button>
          )}

          {onRequestDelete && (
            <button
              type="button"
              onClick={() => onRequestDelete(task)}
              title="Sil"
              aria-label={`${task.title} sil`}
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
