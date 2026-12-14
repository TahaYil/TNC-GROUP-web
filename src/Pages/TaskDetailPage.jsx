import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'
import ConfirmModal from '../Components/ConfirmModal'
import TaskForm from '../Components/TaskForm'
import { CATEGORY_MAP, PRIORITY_MAP } from '../Interfaces/taskInterface'

export default function TaskDetailPage({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onToggleComplete,
  onIncrementStreak,
}) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const task = tasks.find((item) => item.id === id)

  if (!task) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <h1 className="text-xl font-bold text-slate-900">Kayıt Bulunamadı</h1>
        <p className="mt-2 text-sm text-slate-600">
          Aradığınız görev veya alışkanlık silinmiş ya da mevcut değil.
        </p>
        <Link
          to="/tasks"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Görevlere Dön</span>
        </Link>
      </div>
    )
  }

  const categoryInfo = CATEGORY_MAP[task.category] || {
    label: task.category,
    badgeClass: 'bg-slate-100 text-slate-700 ring-slate-200',
  }
  const priorityInfo = PRIORITY_MAP[task.priority] || {
    label: task.priority,
    badgeClass: 'bg-slate-100 text-slate-700 ring-slate-200',
  }

  const handleConfirmDelete = () => {
    onDeleteTask(task.id)
    setShowDeleteModal(false)
    navigate('/tasks')
  }

  const formatDateTime = (isoStr) => {
    if (!isoStr) return '-'
    return new Date(isoStr).toLocaleString('tr-TR', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  return (
    <div className="space-y-6">
      {/* Top navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/tasks"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Tüm Görevlere Dön</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
          >
            <Pencil className="h-4 w-4" />
            <span>{isEditing ? 'Düzenlemeyi Kapat' : 'Düzenle'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100"
          >
            <Trash2 className="h-4 w-4" />
            <span>Sil</span>
          </button>
        </div>
      </div>

      {/* Inline update form */}
      {isEditing && (
        <TaskForm
          editingTask={task}
          onUpdate={onUpdateTask}
          onCancelEdit={() => setIsEditing(false)}
        />
      )}

      {/* Detail card */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
              task.completed
                ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                : 'bg-amber-50 text-amber-700 ring-amber-200'
            }`}
          >
            {task.completed ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <Clock className="h-3.5 w-3.5" />
            )}
            {task.completed ? 'Tamamlandı' : 'Bekliyor'}
          </span>

          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
              task.type === 'habit'
                ? 'bg-orange-50 text-orange-700 ring-orange-200'
                : 'bg-slate-100 text-slate-700 ring-slate-200'
            }`}
          >
            {task.type === 'habit' && <Flame className="h-3.5 w-3.5" />}
            {task.type === 'habit' ? 'Alışkanlık' : 'Görev'}
          </span>

          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${categoryInfo.badgeClass}`}
          >
            {categoryInfo.label}
          </span>

          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${priorityInfo.badgeClass}`}
          >
            {priorityInfo.label} Öncelik
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold text-slate-900">{task.title}</h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {task.description || 'Bu kayıt için açıklama girilmemiş.'}
        </p>

        {/* Habit progress section */}
        {task.type === 'habit' && (
          <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-orange-900">
                <Flame className="h-5 w-5 text-orange-500" />
                <span>
                  Mevcut Seri: {task.streak} / {task.targetStreak} gün
                </span>
              </div>
              <button
                type="button"
                onClick={() => onIncrementStreak(task.id)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-orange-700"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Bugünü İşaretle (+1 Seri)</span>
              </button>
            </div>
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-orange-100">
              <div
                className="h-full rounded-full bg-orange-500 transition-all duration-300"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round((task.streak / Math.max(1, task.targetStreak)) * 100),
                  )}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Metadata & quick action */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 text-xs text-slate-500 sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-slate-400" />
            <span>
              Hedef Tarih: <strong className="text-slate-700">{task.dueDate || 'Belirtilmedi'}</strong>
            </span>
          </div>
          <div>
            Oluşturulma: <strong className="text-slate-700">{formatDateTime(task.createdAt)}</strong>
          </div>
          <div>
            Son Güncelleme: <strong className="text-slate-700">{formatDateTime(task.updatedAt)}</strong>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => onToggleComplete(task.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-xs transition-colors ${
              task.completed
                ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{task.completed ? 'Tekrar Bekleyenlere Al' : 'Tamamlandı Olarak İşaretle'}</span>
          </button>
        </div>
      </article>

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Kaydı Sil"
        message={`"${task.title}" kaydını kalıcı olarak silmek istediğinize emin misiniz?`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  )
}
