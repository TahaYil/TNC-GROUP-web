import { useMemo, useRef, useState } from 'react'
import { CheckCheck, ListTodo } from 'lucide-react'
import ConfirmModal from '../Components/ConfirmModal'
import TaskFilters from '../Components/TaskFilters'
import TaskForm from '../Components/TaskForm'
import TaskList from '../Components/TaskList'
import { PRIORITY_MAP } from '../Interfaces/taskInterface'

const DEFAULT_FILTERS = {
  search: '',
  status: 'all',
  type: 'all',
  category: 'all',
  priority: 'all',
  sortBy: 'newest',
}

export default function TasksPage({
  tasks,
  onCreateTask,
  onUpdateTask,
  onDeleteTask,
  onToggleComplete,
  onIncrementStreak,
  onClearCompleted,
}) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [editingTask, setEditingTask] = useState(null)
  const [taskToDelete, setTaskToDelete] = useState(null)
  const formSectionRef = useRef(null)

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  }

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS)
  }

  const handleStartEdit = (task) => {
    setEditingTask(task)
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleConfirmDelete = () => {
    if (taskToDelete) {
      onDeleteTask(taskToDelete.id)
      if (editingTask?.id === taskToDelete.id) {
        setEditingTask(null)
      }
      setTaskToDelete(null)
    }
  }

  const completedCount = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks],
  )

  const filteredTasks = useMemo(() => {
    const searchLower = filters.search.trim().toLowerCase()

    const result = tasks.filter((task) => {
      if (searchLower) {
        const matchesTitle = task.title.toLowerCase().includes(searchLower)
        const matchesDesc = task.description.toLowerCase().includes(searchLower)
        if (!matchesTitle && !matchesDesc) return false
      }
      if (filters.status === 'pending' && task.completed) return false
      if (filters.status === 'completed' && !task.completed) return false
      if (filters.type !== 'all' && task.type !== filters.type) return false
      if (filters.category !== 'all' && task.category !== filters.category) return false
      if (filters.priority !== 'all' && task.priority !== filters.priority) return false
      return true
    })

    return [...result].sort((a, b) => {
      if (filters.sortBy === 'priority') {
        const weightA = PRIORITY_MAP[a.priority]?.weight || 0
        const weightB = PRIORITY_MAP[b.priority]?.weight || 0
        return weightB - weightA
      }
      if (filters.sortBy === 'dueDate') {
        const dateA = a.dueDate || '9999-12-31'
        const dateB = b.dueDate || '9999-12-31'
        return dateA.localeCompare(dateB)
      }
      if (filters.sortBy === 'title') {
        return a.title.localeCompare(b.title, 'tr')
      }
      return b.createdAt.localeCompare(a.createdAt)
    })
  }, [tasks, filters])

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-indigo-600">
            <ListTodo className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Yönetim Paneli</span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Görevler &amp; Alışkanlıklar
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Yeni kayıt ekleyin, mevcut kayıtları güncelleyin, filtreleyin veya silin.
          </p>
        </div>

        {completedCount > 0 && (
          <button
            type="button"
            onClick={onClearCompleted}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 hover:text-rose-600 sm:self-auto"
          >
            <CheckCheck className="h-4 w-4" />
            <span>Tamamlananları Temizle ({completedCount})</span>
          </button>
        )}
      </div>

      {/* Create / Update Form */}
      <div ref={formSectionRef}>
        <TaskForm
          onCreate={onCreateTask}
          onUpdate={onUpdateTask}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />
      </div>

      {/* Filters & Search */}
      <TaskFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        totalCount={tasks.length}
        filteredCount={filteredTasks.length}
      />

      {/* Task List */}
      <TaskList
        tasks={filteredTasks}
        onToggleComplete={onToggleComplete}
        onIncrementStreak={onIncrementStreak}
        onEdit={handleStartEdit}
        onRequestDelete={(task) => setTaskToDelete(task)}
      />

      {/* Delete confirmation modal */}
      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        title="Kaydı Sil"
        message={
          taskToDelete
            ? `"${taskToDelete.title}" kaydını silmek istediğinize emin misiniz?`
            : ''
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  )
}
