import React, { useState, useEffect, useCallback, useMemo, useRef, useContext, createContext } from 'react'

// ========== 1. useCallback 示例 ==========
const UseCallbackExample = () => {
  const [count, setCount] = useState(0)
  const [todos, setTodos] = useState<string[]>([])

  // 没有使用 useCallback 的函数，每次渲染都会重新创建
  const expensiveFunction = () => {
    console.log('expensiveFunction 被调用')
    return count * 2
  }

  // 使用 useCallback 优化的函数，只有依赖项变化时才重新创建
  const optimizedFunction = useCallback(() => {
    console.log('optimizedFunction 被调用')
    return count * 2
  }, [count])

  const addTodo = useCallback((todo: string) => {
    setTodos(prev => [...prev, todo])
  }, [])

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">useCallback Hook</h2>
      <p>计数: {count}</p>
      <button 
        onClick={() => setCount(c => c + 1)}
        className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
      >
        增加计数
      </button>
      <p>优化后的计算结果: {optimizedFunction()}</p>
      <TodoList addTodo={addTodo} todos={todos} />
    </div>
  )
}

interface TodoListProps {
  addTodo: (todo: string) => void
  todos: string[]
}

const TodoList: React.FC<TodoListProps> = React.memo(({ addTodo, todos }) => {
  const [inputValue, setInputValue] = useState("")
  
  console.log('TodoList 组件重新渲染')

  const handleAdd = () => {
    if (inputValue.trim()) {
      addTodo(inputValue)
      setInputValue("")
    }
  }

  return (
    <div className="mt-4 p-2 border border-gray-300 rounded">
      <h3 className="font-semibold">Todo 列表</h3>
      <input 
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="border px-2 py-1 mr-2"
        placeholder="添加 todo"
      />
      <button onClick={handleAdd} className="bg-green-500 text-white px-2 py-1 rounded">
        添加
      </button>
      <ul className="mt-2">
        {todos.map((todo, index) => (
          <li key={index} className="list-disc list-inside">{todo}</li>
        ))}
      </ul>
    </div>
  )
})

// ========== 2. useMemo 示例 ==========
const UseMemoExample = () => {
  const [count, setCount] = useState(0)
  const [todos, setTodos] = useState<string[]>(['学习 React', '写代码', '休息'])

  // 昂贵的计算，使用 useMemo 优化
  const expensiveValue = useMemo(() => {
    console.log('执行昂贵的计算...')
    let result = 0
    for (let i = 0; i < 1000000; i++) {
      result += i
    }
    return result + count
  }, [count])

  // 过滤 todos，使用 useMemo 优化
  const filteredTodos = useMemo(() => {
    console.log('过滤 todos...')
    return todos.filter(todo => todo.length > 2)
  }, [todos])

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">useMemo Hook</h2>
      <p>计数: {count}</p>
      <p>昂贵计算结果: {expensiveValue}</p>
      <button 
        onClick={() => setCount(c => c + 1)}
        className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
      >
        增加计数
      </button>
      <button 
        onClick={() => setTodos(prev => [...prev, `新任务 ${Date.now()}`])}
        className="bg-green-500 text-white px-2 py-1 rounded"
      >
        添加任务
      </button>
      <div className="mt-2">
        <h3 className="font-semibold">过滤后的任务 (长度 > 2):</h3>
        <ul>
          {filteredTodos.map((todo, index) => (
            <li key={index} className="list-disc list-inside">{todo}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ========== 3. useRef 示例 ==========
const UseRefExample = () => {
  const [count, setCount] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const countRef = useRef(0)
  const renderCountRef = useRef(0)

  // 每次渲染时增加渲染计数
  renderCountRef.current += 1

  const focusInput = () => {
    inputRef.current?.focus()
  }

  const updateCountRef = () => {
    countRef.current += 1
    console.log('countRef.current:', countRef.current)
  }

  useEffect(() => {
    console.log('组件重新渲染，渲染次数:', renderCountRef.current)
  })

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">useRef Hook</h2>
      
      {/* DOM 引用 */}
      <div className="mb-4">
        <input 
          ref={inputRef}
          type="text" 
          placeholder="点击按钮聚焦我"
          className="border px-2 py-1 mr-2"
        />
        <button onClick={focusInput} className="bg-blue-500 text-white px-2 py-1 rounded">
          聚焦输入框
        </button>
      </div>

      {/* 保存可变值 */}
      <div className="mb-4">
        <p>State 计数: {count}</p>
        <p>Ref 计数: {countRef.current}</p>
        <p>渲染次数: {renderCountRef.current}</p>
        <button 
          onClick={() => setCount(c => c + 1)}
          className="bg-green-500 text-white px-2 py-1 rounded mr-2"
        >
          增加 State 计数
        </button>
        <button 
          onClick={updateCountRef}
          className="bg-purple-500 text-white px-2 py-1 rounded"
        >
          增加 Ref 计数 (不触发重渲染)
        </button>
      </div>
    </div>
  )
}

// ========== 4. useContext 示例 ==========
interface ThemeContextType {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

const ThemedComponent = () => {
  const context = useContext(ThemeContext)
  
  if (!context) {
    throw new Error('ThemedComponent must be used within ThemeProvider')
  }

  const { theme, toggleTheme } = context

  return (
    <div className={`p-4 rounded-lg ${theme === 'light' ? 'bg-white border' : 'bg-gray-800 text-white border-gray-600'}`}>
      <h3 className="font-semibold mb-2">主题化组件</h3>
      <p>当前主题: {theme}</p>
      <button 
        onClick={toggleTheme}
        className={`px-3 py-1 rounded ${theme === 'light' ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}
      >
        切换主题
      </button>
    </div>
  )
}

const UseContextExample = () => {
  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">useContext Hook</h2>
      <ThemeProvider>
        <ThemedComponent />
      </ThemeProvider>
    </div>
  )
}

// ========== 5. 自定义 Hook 示例 ==========
const useCounter = (initialValue: number = 0) => {
  const [count, setCount] = useState(initialValue)

  const increment = useCallback(() => setCount(c => c + 1), [])
  const decrement = useCallback(() => setCount(c => c - 1), [])
  const reset = useCallback(() => setCount(initialValue), [initialValue])

  return { count, increment, decrement, reset }
}

const useLocalStorage = <T,>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return initialValue
    }
  })

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error('Error writing to localStorage:', error)
    }
  }, [key, storedValue])

  return [storedValue, setValue] as const
}

const CustomHooksExample = () => {
  const { count, increment, decrement, reset } = useCounter(10)
  const [name, setName] = useLocalStorage('userName', '')

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">自定义 Hooks</h2>
      
      {/* 自定义计数器 Hook */}
      <div className="mb-4">
        <h3 className="font-semibold">自定义计数器 Hook</h3>
        <p>计数: {count}</p>
        <button onClick={increment} className="bg-green-500 text-white px-2 py-1 rounded mr-2">+</button>
        <button onClick={decrement} className="bg-red-500 text-white px-2 py-1 rounded mr-2">-</button>
        <button onClick={reset} className="bg-gray-500 text-white px-2 py-1 rounded">重置</button>
      </div>

      {/* 自定义 localStorage Hook */}
      <div>
        <h3 className="font-semibold">localStorage Hook</h3>
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="输入姓名 (会保存到 localStorage)"
          className="border px-2 py-1 mr-2"
        />
        <p>保存的姓名: {name}</p>
      </div>
    </div>
  )
}

// ========== 主组件 ==========
const AdvancedHooks = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">React 高级 Hooks 示例</h1>
      
      <UseCallbackExample />
      <UseMemoExample />
      <UseRefExample />
      <UseContextExample />
      <CustomHooksExample />
    </div>
  )
}

export default AdvancedHooks