/**
 * @typedef {'task' | 'habit'} TaskType
 * @typedef {'high' | 'medium' | 'low'} TaskPriority
 * @typedef {'İş' | 'Kişisel' | 'Sağlık' | 'Eğitim' | 'Alışveriş'} TaskCategory
 *
 * @typedef {Object} TaskItem
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {TaskType} type
 * @property {TaskCategory} category
 * @property {TaskPriority} priority
 * @property {boolean} completed
 * @property {string} dueDate - YYYY-MM-DD format or empty string
 * @property {number} streak - Habit streak count (0+ for habits)
 * @property {number} targetStreak - Habit weekly/monthly goal
 * @property {string} createdAt - ISO timestamp
 * @property {string} updatedAt - ISO timestamp
 */

export const STORAGE_KEY = 'rutinplan_tasks_v1'

export const TASK_TYPES = [
  { value: 'task', label: 'Görev' },
  { value: 'habit', label: 'Alışkanlık' },
]

export const TASK_CATEGORIES = [
  { value: 'İş', label: 'İş', badgeClass: 'bg-blue-50 text-blue-700 ring-blue-200' },
  { value: 'Eğitim', label: 'Eğitim', badgeClass: 'bg-violet-50 text-violet-700 ring-violet-200' },
  { value: 'Sağlık', label: 'Sağlık', badgeClass: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  { value: 'Kişisel', label: 'Kişisel', badgeClass: 'bg-amber-50 text-amber-700 ring-amber-200' },
  { value: 'Alışveriş', label: 'Alışveriş', badgeClass: 'bg-pink-50 text-pink-700 ring-pink-200' },
]

export const TASK_PRIORITIES = [
  { value: 'high', label: 'Yüksek', weight: 3, badgeClass: 'bg-rose-50 text-rose-700 ring-rose-200' },
  { value: 'medium', label: 'Orta', weight: 2, badgeClass: 'bg-amber-50 text-amber-700 ring-amber-200' },
  { value: 'low', label: 'Düşük', weight: 1, badgeClass: 'bg-slate-100 text-slate-700 ring-slate-200' },
]

export const CATEGORY_MAP = Object.fromEntries(TASK_CATEGORIES.map((c) => [c.value, c]))
export const PRIORITY_MAP = Object.fromEntries(TASK_PRIORITIES.map((p) => [p.value, p]))

/**
 * Generates a unique task ID.
 * @returns {string}
 */
export function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

/**
 * Factory function to construct a valid TaskItem object.
 * @param {Partial<TaskItem>} input
 * @returns {TaskItem}
 */
export function createTaskItem(input = {}) {
  const now = new Date().toISOString()
  const type = input.type === 'habit' ? 'habit' : 'task'
  return {
    id: input.id || generateTaskId(),
    title: (input.title || '').trim(),
    description: (input.description || '').trim(),
    type,
    category: CATEGORY_MAP[input.category] ? input.category : 'Kişisel',
    priority: PRIORITY_MAP[input.priority] ? input.priority : 'medium',
    completed: Boolean(input.completed),
    dueDate: input.dueDate || '',
    streak: type === 'habit' ? Math.max(0, Number(input.streak) || 0) : 0,
    targetStreak: type === 'habit' ? Math.max(1, Number(input.targetStreak) || 7) : 1,
    createdAt: input.createdAt || now,
    updatedAt: input.updatedAt || now,
  }
}

/**
 * Default seed tasks so first-time users see a rich example workspace.
 * @returns {TaskItem[]}
 */
export function getInitialSeedTasks() {
  const today = new Date().toISOString().slice(0, 10)
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10)

  return [
    createTaskItem({
      id: 'seed-1',
      title: 'React & Tailwind bileşen yapısını tamamla',
      description: 'Components, Pages ve Interfaces klasörlerindeki modülleri son kez gözden geçir.',
      type: 'task',
      category: 'İş',
      priority: 'high',
      completed: false,
      dueDate: today,
    }),
    createTaskItem({
      id: 'seed-2',
      title: 'Günde 30 dakika teknik okuma yap',
      description: 'React dokümantasyonu veya algoritma pratikleri üzerine düzenli okuma rutini.',
      type: 'habit',
      category: 'Eğitim',
      priority: 'medium',
      completed: false,
      dueDate: today,
      streak: 4,
      targetStreak: 7,
    }),
    createTaskItem({
      id: 'seed-3',
      title: '2 litre su iç ve kısa yürüyüş yap',
      description: 'Gün boyu masa başı çalışırken saat başı esneme ve su tüketimi.',
      type: 'habit',
      category: 'Sağlık',
      priority: 'high',
      completed: true,
      dueDate: today,
      streak: 6,
      targetStreak: 7,
    }),
    createTaskItem({
      id: 'seed-4',
      title: 'Haftalık market listesini hazırla',
      description: 'Kahve, meyve, yulaf ve çalışma atıştırmalıklarını listeye ekle.',
      type: 'task',
      category: 'Alışveriş',
      priority: 'low',
      completed: false,
      dueDate: tomorrow,
    }),
  ]
}

/**
 * Reads tasks from localStorage; initializes seed data on first visit.
 * @returns {TaskItem[]}
 */
export function loadTasksFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const seeds = getInitialSeedTasks()
      saveTasksToStorage(seeds)
      return seeds
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return getInitialSeedTasks()
    }
    return parsed.map((item) => createTaskItem(item))
  } catch {
    return getInitialSeedTasks()
  }
}

/**
 * Persists tasks array to localStorage.
 * @param {TaskItem[]} tasks
 */
export function saveTasksToStorage(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Ignore storage quota errors cleanly
  }
}

/**
 * Computes summary statistics for dashboard and filter views.
 * @param {TaskItem[]} tasks
 */
export function computeTaskStats(tasks) {
  const total = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const pending = total - completed
  const habits = tasks.filter((t) => t.type === 'habit').length
  const regularTasks = total - habits
  const highPriorityPending = tasks.filter((t) => !t.completed && t.priority === 'high').length
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

  const byCategory = TASK_CATEGORIES.map((cat) => {
    const items = tasks.filter((t) => t.category === cat.value)
    const done = items.filter((t) => t.completed).length
    return {
      ...cat,
      total: items.length,
      completed: done,
    }
  })

  return {
    total,
    completed,
    pending,
    habits,
    regularTasks,
    highPriorityPending,
    completionRate,
    byCategory,
  }
}
