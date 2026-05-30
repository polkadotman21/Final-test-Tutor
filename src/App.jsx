import { useState } from 'react'

const TABS = ['All', 'Active', 'Completed']

const initialTasks = [
  { id: 1, text: 'Do coding challenges', active: true },
  { id: 2, text: 'Do coding challenges', active: true },
  { id: 3, text: 'Do coding challenges', active: false },
]

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [activeTab, setActiveTab] = useState('All')
  const [inputValue, setInputValue] = useState('')

  const handleAdd = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    setTasks(prev => [...prev, { id: Date.now(), text: trimmed, active: true }])
    setInputValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  const handleToggle = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, active: !t.active } : t)
    )
  }

  const handleDeleteOne = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const handleDeleteAll = () => {
    setTasks(prev => prev.filter(t => t.active))
  }

  const visibleTasks = tasks.filter(t => {
    if (activeTab === 'All') return true
    if (activeTab === 'Active') return t.active
    return !t.active
  })

  const showAddForm = activeTab === 'All' || activeTab === 'Active'
  const showDeleteAll = activeTab === 'Completed'

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-12 px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">#todo</h1>

      <div className="w-full max-w-xl">
        {}
        <div className="flex border-b border-gray-200">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'text-blue-500 border-b-2 border-blue-500'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {}
        {showAddForm && (
          <div className="flex gap-3 mt-5 mb-4">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="add details"
              className="flex-1 border border-gray-300 rounded px-4 py-2 text-sm text-gray-500 placeholder-gray-400 focus:outline-none focus:border-blue-400"
            />
            <button
              onClick={handleAdd}
              className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded transition-colors"
            >
              Add
            </button>
          </div>
        )}

        {}
        <ul className={`flex flex-col gap-3 ${showAddForm ? 'mt-2' : 'mt-5'}`}>
          {visibleTasks.map(task => (
            <li key={task.id} className="flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={!task.active}
                  onChange={() => handleToggle(task.id)}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                />
                <span
                  className={`text-sm font-medium ${
                    !task.active
                      ? 'line-through text-gray-400'
                      : 'text-gray-800'
                  }`}
                >
                  {task.text}
                </span>
              </label>

              {activeTab === 'Completed' && (
                <button
                  onClick={() => handleDeleteOne(task.id)}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                  aria-label="Delete task"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4h6v3M3 7h18" />
                  </svg>
                </button>
              )}
            </li>
          ))}
        </ul>

        {}
        {showDeleteAll && visibleTasks.length > 0 && (
          <div className="flex justify-end mt-8">
            <button
              onClick={handleDeleteAll}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4h6v3M3 7h18" />
              </svg>
              delete all
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
