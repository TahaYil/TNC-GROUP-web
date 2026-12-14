import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import {
  createTaskItem,
  getInitialSeedTasks,
  loadTasksFromStorage,
  saveTasksToStorage,
} from './Interfaces/taskInterface'
import AboutPage from './Pages/AboutPage'
import HomePage from './Pages/HomePage'
import TaskDetailPage from './Pages/TaskDetailPage'
import TasksPage from './Pages/TasksPage'

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasksFromStorage())

  useEffect(() => {
    saveTasksToStorage(tasks)
  }, [tasks])

  const pendingCount = tasks.filter((t) => !t.completed).length

  const handleCreateTask = (payload) => {
    const newTask = createTaskItem(payload)
    setTasks((prev) => [newTask, ...prev])
  }

  const handleUpdateTask = (id, payload) => {
    const now = new Date().toISOString()
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task
        const nextType = payload.type === 'habit' ? 'habit' : 'task'
        return {
          ...task,
          ...payload,
          type: nextType,
          streak: nextType === 'habit' ? task.streak : 0,
          targetStreak:
            nextType === 'habit'
              ? Math.max(1, Number(payload.targetStreak) || task.targetStreak || 7)
              : 1,
          updatedAt: now,
        }
      }),
    )
  }

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const handleToggleComplete = (id) => {
    const now = new Date().toISOString()
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, updatedAt: now }
          : task,
      ),
    )
  }

  const handleIncrementStreak = (id) => {
    const now = new Date().toISOString()
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id && task.type === 'habit'
          ? { ...task, streak: task.streak + 1, updatedAt: now }
          : task,
      ),
    )
  }

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed))
  }

  const handleResetDemoData = () => {
    setTasks(getInitialSeedTasks())
  }

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar pendingCount={pendingCount} />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  tasks={tasks}
                  onToggleComplete={handleToggleComplete}
                  onIncrementStreak={handleIncrementStreak}
                />
              }
            />
            <Route
              path="/tasks"
              element={
                <TasksPage
                  tasks={tasks}
                  onCreateTask={handleCreateTask}
                  onUpdateTask={handleUpdateTask}
                  onDeleteTask={handleDeleteTask}
                  onToggleComplete={handleToggleComplete}
                  onIncrementStreak={handleIncrementStreak}
                  onClearCompleted={handleClearCompleted}
                />
              }
            />
            <Route
              path="/tasks/:id"
              element={
                <TaskDetailPage
                  tasks={tasks}
                  onUpdateTask={handleUpdateTask}
                  onDeleteTask={handleDeleteTask}
                  onToggleComplete={handleToggleComplete}
                  onIncrementStreak={handleIncrementStreak}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onResetDemoData={handleResetDemoData} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
          RutinPlan · Vite + React + Tailwind CSS ile geliştirildi
        </footer>
      </div>
    </BrowserRouter>
  )
}
