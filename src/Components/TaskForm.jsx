import { useEffect, useState } from 'react'
import { Flame, PencilLine, PlusCircle, RotateCcw, Save } from 'lucide-react'
import {
  TASK_CATEGORIES,
  TASK_PRIORITIES,
  TASK_TYPES,
} from '../Interfaces/taskInterface'

const DEFAULT_FORM = {
  title: '',
  description: '',
  type: 'task',
  category: 'İş',
  priority: 'medium',
  dueDate: new Date().toISOString().slice(0, 10),
  targetStreak: 7,
}

export default function TaskForm({
  onCreate,
  onUpdate,
  editingTask = null,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState(DEFAULT_FORM)
  const [error, setError] = useState('')

  const isEditing = Boolean(editingTask)

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        type: editingTask.type || 'task',
        category: editingTask.category || 'İş',
        priority: editingTask.priority || 'medium',
        dueDate: editingTask.dueDate || '',
        targetStreak: editingTask.targetStreak || 7,
      })
      setError('')
    } else {
      setFormData({
        ...DEFAULT_FORM,
        dueDate: new Date().toISOString().slice(0, 10),
      })
      setError('')
    }
  }, [editingTask])

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (field === 'title' && error) {
      setError('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedTitle = formData.title.trim()
    if (!trimmedTitle) {
      setError('Lütfen görev veya alışkanlık başlığı girin.')
      return
    }

    if (isEditing && onUpdate) {
      onUpdate(editingTask.id, {
        ...formData,
        title: trimmedTitle,
        description: formData.description.trim(),
        targetStreak: Number(formData.targetStreak) || 7,
      })
      if (onCancelEdit) onCancelEdit()
    } else if (onCreate) {
      onCreate({
        ...formData,
        title: trimmedTitle,
        description: formData.description.trim(),
        targetStreak: Number(formData.targetStreak) || 7,
      })
      setFormData({
        ...DEFAULT_FORM,
        dueDate: new Date().toISOString().slice(0, 10),
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border p-5 shadow-xs transition-colors ${
        isEditing
          ? 'border-indigo-300 bg-indigo-50/40'
          : 'border-slate-200 bg-white'
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {isEditing ? (
            <PencilLine className="h-5 w-5 text-indigo-600" />
          ) : (
            <PlusCircle className="h-5 w-5 text-indigo-600" />
          )}
          <h2 className="text-base font-semibold text-slate-900">
            {isEditing ? 'Kaydı Güncelle' : 'Yeni Görev veya Alışkanlık Ekle'}
          </h2>
        </div>

        {isEditing && onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>İptal Et</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Title */}
        <div className="md:col-span-2">
          <label htmlFor="task-title" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Başlık *
          </label>
          <input
            id="task-title"
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Örn: Günde 20 sayfa kitap oku veya API entegrasyonunu bitir"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
          {error && <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>}
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label htmlFor="task-description" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Açıklama / Notlar
          </label>
          <textarea
            id="task-description"
            rows={2}
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Kısa bir detay veya alt adım notu ekleyin..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>

        {/* Type */}
        <div>
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Kayıt Türü
          </span>
          <div className="grid grid-cols-2 gap-2">
            {TASK_TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => handleChange('type', t.value)}
                className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-all ${
                  formData.type === t.value
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {t.value === 'habit' && <Flame className="h-4 w-4" />}
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <label htmlFor="task-category" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Kategori
          </label>
          <select
            id="task-category"
            value={formData.category}
            onChange={(e) => handleChange('category', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          >
            {TASK_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Priority */}
        <div>
          <label htmlFor="task-priority" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Öncelik Seviyesi
          </label>
          <select
            id="task-priority"
            value={formData.priority}
            onChange={(e) => handleChange('priority', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          >
            {TASK_PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {/* Due Date or Target Streak */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="task-due-date" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Tarih
            </label>
            <input
              id="task-due-date"
              type="date"
              value={formData.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
            />
          </div>

          {formData.type === 'habit' && (
            <div>
              <label htmlFor="task-target-streak" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Seri Hedefi (Gün)
              </label>
              <input
                id="task-target-streak"
                type="number"
                min={1}
                max={365}
                value={formData.targetStreak}
                onChange={(e) => handleChange('targetStreak', e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-end gap-2.5">
        {isEditing && onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Vazgeç
          </button>
        )}
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700"
        >
          {isEditing ? <Save className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
          <span>{isEditing ? 'Değişiklikleri Kaydet' : 'Listeye Ekle'}</span>
        </button>
      </div>
    </form>
  )
}
