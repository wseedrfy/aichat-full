import React, { useState } from 'react'
import ReactBasics from './ReactBasics'
import AdvancedHooks from './AdvancedHooks'

const ExampleApp = () => {
  const [activeTab, setActiveTab] = useState<'basics' | 'advanced'>('basics')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">React 学习示例</h1>
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab('basics')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'basics'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              基础概念
            </button>
            <button
              onClick={() => setActiveTab('advanced')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'advanced'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              高级 Hooks
            </button>
          </div>
        </div>
      </nav>

      {/* 内容区域 */}
      <main className="py-6">
        {activeTab === 'basics' && <ReactBasics />}
        {activeTab === 'advanced' && <AdvancedHooks />}
      </main>

      {/* 说明文档 */}
      <footer className="bg-white border-t mt-8">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <h2 className="text-xl font-bold mb-4">学习要点总结</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">基础概念</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• <strong>JSX</strong>: JavaScript XML，允许在 JS 中写 HTML</li>
                <li>• <strong>useState</strong>: 管理组件状态</li>
                <li>• <strong>useEffect</strong>: 处理副作用（API 调用、订阅等）</li>
                <li>• <strong>Props</strong>: 父组件向子组件传递数据</li>
                <li>• <strong>事件处理</strong>: onClick、onChange 等</li>
                <li>• <strong>条件渲染</strong>: && 操作符、三元表达式</li>
                <li>• <strong>列表渲染</strong>: map 方法渲染数组</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-2">高级概念</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• <strong>useCallback</strong>: 缓存函数，避免不必要的重渲染</li>
                <li>• <strong>useMemo</strong>: 缓存计算结果，优化性能</li>
                <li>• <strong>useRef</strong>: 访问 DOM 元素或保存可变值</li>
                <li>• <strong>useContext</strong>: 跨组件共享状态</li>
                <li>• <strong>自定义 Hook</strong>: 复用状态逻辑</li>
                <li>• <strong>React.memo</strong>: 组件记忆化，避免不必要渲染</li>
                <li>• <strong>组件通信</strong>: 父子、兄弟组件数据传递</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">最佳实践提示</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• 使用 TypeScript 提供类型安全</li>
              <li>• 合理使用 useCallback 和 useMemo，避免过度优化</li>
              <li>• 保持组件单一职责，拆分复杂组件</li>
              <li>• 使用自定义 Hook 抽取可复用逻辑</li>
              <li>• 避免在 useEffect 中直接修改状态，使用依赖数组</li>
              <li>• 使用 key 属性优化列表渲染性能</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default ExampleApp