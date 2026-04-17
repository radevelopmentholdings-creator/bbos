import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext(null)

function uuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

const STAGES = ['Idea', 'Validation', 'Build', 'Launch', 'Growth', 'Scale/Exit']

const initialState = {
  businesses: [],
  events: [],
  reviews: [],
}

function reducer(state, action) {
  switch (action.type) {

    case 'LOAD':
      return { ...state, ...action.payload }

    case 'ADD_BUSINESS': {
      const biz = {
        id: uuid(),
        name: action.name,
        stage: 'Idea',
        metricLabel: 'Revenue',
        metricValue: '0',
        goals: [],
        tasks: [],
        notes: '',
        createdAt: new Date().toISOString(),
        killed: false,
        killReason: '',
      }
      return { ...state, businesses: [biz, ...state.businesses] }
    }
    case 'UPDATE_BUSINESS': {
      return {
        ...state,
        businesses: state.businesses.map(b =>
          b.id === action.id ? { ...b, ...action.updates } : b
        ),
      }
    }
    case 'KILL_BUSINESS': {
      return {
        ...state,
        businesses: state.businesses.map(b =>
          b.id === action.id ? { ...b, killed: true, killReason: action.reason, stage: 'Killed' } : b
        ),
      }
    }
    case 'DELETE_BUSINESS': {
      return {
        ...state,
        businesses: state.businesses.filter(b => b.id !== action.id),
      }
    }
    case 'MOVE_STAGE': {
      return {
        ...state,
        businesses: state.businesses.map(b =>
          b.id === action.id ? { ...b, stage: action.stage } : b
        ),
      }
    }

    case 'ADD_GOAL': {
      return {
        ...state,
        businesses: state.businesses.map(b => {
          if (b.id !== action.bizId) return b
          if (b.goals.length >= 5) return b
          return {
            ...b,
            goals: [...b.goals, { id: uuid(), text: action.text, done: false }],
          }
        }),
      }
    }
    case 'TOGGLE_GOAL': {
      return {
        ...state,
        businesses: state.businesses.map(b => {
          if (b.id !== action.bizId) return b
          return {
            ...b,
            goals: b.goals.map(g =>
              g.id === action.goalId ? { ...g, done: !g.done } : g
            ),
          }
        }),
      }
    }
    case 'DELETE_GOAL': {
      return {
        ...state,
        businesses: state.businesses.map(b => {
          if (b.id !== action.bizId) return b
          return { ...b, goals: b.goals.filter(g => g.id !== action.goalId) }
        }),
      }
    }

    case 'ADD_TASK': {
      return {
        ...state,
        businesses: state.businesses.map(b => {
          if (b.id !== action.bizId) return b
          return {
            ...b,
            tasks: [
              ...b.tasks,
              { id: uuid(), text: action.text, priority: action.priority || 'Medium', status: 'To-do', createdAt: new Date().toISOString() },
            ],
          }
        }),
      }
    }
    case 'UPDATE_TASK': {
      return {
        ...state,
        businesses: state.businesses.map(b => {
          if (b.id !== action.bizId) return b
          return {
            ...b,
            tasks: b.tasks.map(t =>
              t.id === action.taskId ? { ...t, ...action.updates } : t
            ),
          }
        }),
      }
    }
    case 'DELETE_TASK': {
      return {
        ...state,
        businesses: state.businesses.map(b => {
          if (b.id !== action.bizId) return b
          return { ...b, tasks: b.tasks.filter(t => t.id !== action.taskId) }
        }),
      }
    }

    case 'ADD_EVENT': {
      const ev = {
        id: uuid(),
        title: action.title,
        date: action.date,
        bizId: action.bizId || null,
        reminder: action.reminder || false,
        createdAt: new Date().toISOString(),
      }
      return { ...state, events: [...state.events, ev] }
    }
    case 'DELETE_EVENT': {
      return { ...state, events: state.events.filter(e => e.id !== action.id) }
    }

    case 'ADD_REVIEW': {
      const rev = {
        id: uuid(),
        type: action.reviewType,
        weekOf: action.weekOf || null,
        monthOf: action.monthOf || null,
        entries: action.entries,
        createdAt: new Date().toISOString(),
      }
      return { ...state, reviews: [rev, ...state.reviews] }
    }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bbos-data')
      if (saved) dispatch({ type: 'LOAD', payload: JSON.parse(saved) })
    } catch {}
  }, [])

  useEffect(() => {
    localStorage.setItem('bbos-data', JSON.stringify(state))
  }, [state])

  return (
    <AppContext.Provider value={{ state, dispatch, STAGES }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
