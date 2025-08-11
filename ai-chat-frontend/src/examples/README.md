# React 入门学习示例

这个目录包含了 React 前端开发的核心概念和实用示例，帮助你快速掌握 React 开发技能。

## 📁 文件结构

```
examples/
├── ReactBasics.tsx      # React 基础概念示例
├── AdvancedHooks.tsx    # 高级 Hooks 示例
├── ExampleApp.tsx       # 主示例应用
└── README.md           # 说明文档
```

## 🎯 学习内容

### 1. JSX 基础语法 (`ReactBasics.tsx`)

- **变量插值**: `{name}` - 在 JSX 中显示 JavaScript 变量
- **条件渲染**: `{condition && <Component />}` 和三元表达式
- **列表渲染**: `array.map()` 方法渲染数组数据
- **事件处理**: `onClick`, `onChange` 等事件绑定
- **样式处理**: className 和内联样式

```jsx
// 基本示例
const name = "React"
const items = ["苹果", "香蕉", "橙子"]

return (
  <div>
    <h1>Hello, {name}!</h1>
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </div>
)
```

### 2. useState Hook

管理组件内部状态的核心 Hook：

```jsx
const [count, setCount] = useState(0)
const [user, setUser] = useState({ name: "", age: 0 })

// 更新状态
setCount(count + 1)
setUser({ ...user, name: "张三" })
```

**要点**:
- 状态更新是异步的
- 对象状态需要使用展开运算符保持不可变性
- 函数式更新: `setCount(prev => prev + 1)`

### 3. useEffect Hook

处理副作用（API 调用、订阅、定时器等）：

```jsx
// 组件挂载时执行一次
useEffect(() => {
  console.log('组件已挂载')
  return () => console.log('组件将卸载') // 清理函数
}, [])

// 依赖项变化时执行
useEffect(() => {
  fetchData()
}, [dependency])
```

**要点**:
- 依赖数组控制执行时机
- 返回清理函数避免内存泄漏
- 空依赖数组 `[]` 表示只在挂载时执行一次

### 4. 父子组件通信

**父传子 (Props)**:
```jsx
// 父组件
<ChildComponent title="标题" count={count} />

// 子组件
interface Props {
  title: string
  count: number
}

const ChildComponent: React.FC<Props> = ({ title, count }) => {
  return <div>{title}: {count}</div>
}
```

**子传父 (回调函数)**:
```jsx
// 父组件
const handleMessage = (message: string) => {
  console.log(message)
}

<ChildComponent onMessage={handleMessage} />

// 子组件
const ChildComponent = ({ onMessage }) => {
  const sendMessage = () => {
    onMessage("来自子组件的消息")
  }
  
  return <button onClick={sendMessage}>发送消息</button>
}
```

### 5. 高级 Hooks (`AdvancedHooks.tsx`)

#### useCallback
缓存函数，避免不必要的重渲染：

```jsx
const memoizedCallback = useCallback(() => {
  doSomething(a, b)
}, [a, b])
```

#### useMemo
缓存计算结果，优化性能：

```jsx
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b)
}, [a, b])
```

#### useRef
访问 DOM 元素或保存可变值：

```jsx
const inputRef = useRef<HTMLInputElement>(null)
const countRef = useRef(0)

const focusInput = () => {
  inputRef.current?.focus()
}
```

#### useContext
跨组件共享状态：

```jsx
const ThemeContext = createContext()

// 提供者
<ThemeContext.Provider value={{ theme, toggleTheme }}>
  <App />
</ThemeContext.Provider>

// 消费者
const { theme, toggleTheme } = useContext(ThemeContext)
```

### 6. 自定义 Hooks

抽取可复用的状态逻辑：

```jsx
// 自定义计数器 Hook
const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue)
  
  const increment = useCallback(() => setCount(c => c + 1), [])
  const decrement = useCallback(() => setCount(c => c - 1), [])
  const reset = useCallback(() => setCount(initialValue), [initialValue])
  
  return { count, increment, decrement, reset }
}

// 使用自定义 Hook
const { count, increment, decrement, reset } = useCounter(10)
```

## 🚀 如何运行示例

1. 在聊天应用中点击顶部的 "React 示例" 按钮
2. 或者直接导入组件到你的应用中：

```jsx
import ExampleApp from '@/examples/ExampleApp'

function App() {
  return <ExampleApp />
}
```

## 💡 最佳实践

### 性能优化
- 合理使用 `useCallback` 和 `useMemo`，避免过度优化
- 使用 `React.memo` 包装纯组件
- 列表渲染时提供稳定的 `key` 属性

### 代码组织
- 保持组件单一职责
- 使用 TypeScript 提供类型安全
- 抽取自定义 Hook 复用逻辑

### 状态管理
- 状态尽可能靠近使用的地方
- 避免不必要的状态提升
- 复杂状态考虑使用 useReducer

### 副作用处理
- 在 useEffect 中正确处理清理逻辑
- 避免在 useEffect 中直接修改状态
- 合理设置依赖数组

## 🔗 相关资源

- [React 官方文档](https://react.dev/)
- [React Hooks 文档](https://react.dev/reference/react)
- [TypeScript React 类型](https://react-typescript-cheatsheet.netlify.app/)

## 📝 练习建议

1. **基础练习**: 创建一个简单的 Todo 应用，练习状态管理和事件处理
2. **进阶练习**: 实现一个购物车功能，练习复杂状态管理和组件通信
3. **性能优化**: 优化一个包含大量列表项的组件，练习 memo 和 callback
4. **自定义 Hook**: 封装常用功能（如 API 调用、本地存储）为自定义 Hook

通过这些示例和练习，你将能够熟练掌握 React 开发的核心技能！