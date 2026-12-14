import { ClipboardList } from 'lucide-react'
import TaskCard from './TaskCard'

export default function TaskList({
  tasks,
  onToggleComplete,
  onIncrementStreak,
  onEdit,
  onRequestDelete,
  emptyTitle = 'Kayıt bulunamadı',
  emptyDescription = 'Arama kriterlerinize uygun görev yok veya henüz yeni bir kayıt eklemediniz.',
}) {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <ClipboardList className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-base font-semibold text-slate-900">{emptyTitle}</h3>
        <p className="mt-1 max-w-sm text-sm text-slate-500">{emptyDescription}</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onIncrementStreak={onIncrementStreak}
          onEdit={onEdit}
          onRequestDelete={onRequestDelete}
        />
      ))}
    </div>
  )
}
