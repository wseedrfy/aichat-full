import React, { useState, useEffect, use } from 'react'

// ========== 接口定义 ==========
interface User {
    name: string
    age: number
}

// ts 基本使用
interface AvType {
    av: string
}
// 水果
type ShuiGuo = string[]

// 新水果接口
interface NewFruit {
    name: string
    category: string
    addedAt: string
}

// ========== 1. JSX 基础语法示例 ==========
const JSXBasics = () => {
    const name = "React"
    // 第一个变量 ， 第二个是改变变量的函数
    const [isVisible, setIsVisible] = useState(true)
    const [items, setItem] = useState<ShuiGuo>([])
    const [newFruitName, setNewFruitName] = useState("")
    // useRef 怎么用
    // 变量要渲染就用useState，不渲染要改变用useRef
    // const items: ShuiGuo = ["苹果", "香蕉", "橙子"]

    const fun = (av: AvType) => {
        console.log("我要看黄片:", av.av);
    }

    const handleIsVisible = () => {
        setIsVisible(false)
        let a = 1
        a=2
    }

    // POST 请求示例 - 添加新水果
    const addFruit = async (fruitName: string) => {
        try {
            const response = await fetch('/api/fruits', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // "token":"xxxxx"
                },
                body: JSON.stringify({
                    name: fruitName,
                    category: '水果',
                    addedAt: new Date().toISOString()
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const newFruit = await response.json();
            console.log('添加成功:', newFruit);

            // 更新本地状态，添加新水果到列表
            setItem(prevItems => [...prevItems, fruitName]);
        } catch (error) {
            console.error('POST请求失败:', error);
            // 即使请求失败，也可以在本地添加（模拟成功）
            setItem(prevItems => [...prevItems, fruitName]);
        }
    }

    // GET 请求示例 - 获取水果列表
    const fetchFruits = async () => {
        try {
            const response = await fetch('/api/fruits?a=xxx&b=xxx', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            setItem(data);
        } catch (error) {
            console.error('GET请求失败:', error);
            // 如果请求失败，使用模拟数据
            setTimeout(() => {
                console.log("请求完毕");
                setItem(["苹果", "香蕉", "橙子"])
                
            }, 1000);
        }
    };

    const handleAddFruit = () => {
        const newFruit = "葡萄";
        addFruit(newFruit);
    }

    // 用户输入的POST请求
    const handleAddCustomFruit = () => {
        if (newFruitName.trim()) {
            addFruit(newFruitName.trim());
            setNewFruitName(""); // 清空输入框
        }
    }

    // 常用hooks： usestate ， useEffect
    // 依赖空数组，组件第一次加载
    useEffect(() => {
        console.log("第一次加载");
        // 一般请求都写这里
        // 接口请求

        fetchFruits();
    }, [])

    // 依赖变量，这个变量变化的时候触发
    useEffect(()=>{
        console.log("item变量",items);
    },items)


    // 在里面去return函数,在组件卸载的时候触发
    useEffect(()=>{
        return ()=>{
            console.log("在组件卸载的时候触发");
        }
    },[])


    // 变量{}表示
    return (
        <div className="p-4 border rounded-lg mb-4">
            <h2 className="text-xl font-bold mb-2">JSX 基础语法</h2>
            <div onClick={() => { fun({ av: '仓进空' }) }}>点击观看 仓井空 </div>
            <div onClick={handleIsVisible}>改变 isVisible</div>
            <button
                onClick={handleAddFruit}
                className="bg-blue-500 text-white px-4 py-2 rounded mr-2 mb-2"
            >
                添加水果 (POST请求示例)
            </button>

            {/* 用户输入添加水果 */}
            <div className="mb-4">
                <input
                    type="text"
                    value={newFruitName}
                    onChange={(e) => setNewFruitName(e.target.value)}
                    placeholder="输入新水果名称"
                    className="border px-2 py-1 mr-2"
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCustomFruit()}
                />
                <button
                    onClick={handleAddCustomFruit}
                    className="bg-green-500 text-white px-4 py-2 rounded"
                >
                    添加自定义水果 (POST)
                </button>
            </div>
            {/* 变量插值 */}
            <p>Hello, {name}!</p>

            {/* 条件渲染 */}
            // 且
            // 或 || 
            {isVisible && <p className="text-green-600">这段文字是条件渲染的</p>}
            // 三元运算符
            // true ? "显示" : "隐藏" 返回 显示
            // false ? "显示" : "隐藏" 返回 隐藏
            {isVisible ? <p>显示</p> : <p>隐藏</p>}

            {/* 列表渲染 */}
            <ul className="list-disc list-inside">
                {items.map(
                    (item, index) => {
                        return <li key={index}>{item}</li>
                    }
                )}
            </ul>

            {/* 内联样式 */}
            <p style={{ color: 'blue', fontSize: '16px' }}>内联样式文本</p>
        </div>
    )
}

// ========== 2. useState Hook 示例 ==========
const UseStateExample = () => {
    const [count, setCount] = useState(0)
    const [text, setText] = useState("")
    const [user, setUser] = useState<User>({ name: "", age: 0 })

    const increment = () => setCount(count + 1)
    const decrement = () => setCount(count - 1)

    const updateUser = () => {
        setUser({ ...user, name: "张三", age: 25 })
    }

    return (
        <div className="p-4 border rounded-lg mb-4">
            <h2 className="text-xl font-bold mb-2">useState Hook</h2>

            {/* 数字状态 */}
            <div className="mb-4">
                <p>计数器: {count}</p>
                <button onClick={increment} className="bg-blue-500 text-white px-2 py-1 mr-2 rounded">+</button>
                <button onClick={decrement} className="bg-red-500 text-white px-2 py-1 rounded">-</button>
            </div>

            {/* 字符串状态 */}
            <div className="mb-4">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="输入文本"
                    className="border px-2 py-1 mr-2"
                />
                <p>输入的内容: {text}</p>
            </div>

            {/* 对象状态 */}
            <div>
                <button onClick={updateUser} className="bg-green-500 text-white px-2 py-1 rounded">
                    更新用户信息
                </button>
                <p>用户: {user.name}, 年龄: {user.age}</p>
            </div>
        </div>
    )
}

// ========== 3. useEffect Hook 示例 ==========
const UseEffectExample = () => {
    const [seconds, setSeconds] = useState(0)
    const [windowWidth, setWindowWidth] = useState(window.innerWidth)

    // 组件挂载时执行一次
    useEffect(() => {
        console.log('组件已挂载')
        return () => {
            console.log('组件将卸载')
        }
    }, [])

    // 定时器效果
    useEffect(() => {
        const timer = setInterval(() => {
            setSeconds(prev => prev + 1)
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    // 监听窗口大小变化
    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth)
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div className="p-4 border rounded-lg mb-4">
            <h2 className="text-xl font-bold mb-2">useEffect Hook</h2>
            <p>运行时间: {seconds} 秒</p>
            <p>窗口宽度: {windowWidth}px</p>
        </div>
    )
}

// ========== 4. 子组件示例 ==========
interface ChildProps {
    title: string
    count: number
    onIncrement: () => void
    onMessage: (message: string) => void
}

const ChildComponent: React.FC<ChildProps> = ({ title, count, onIncrement, onMessage }) => {
    const [childMessage, setChildMessage] = useState("")

    const sendMessage = () => {
        onMessage(`来自子组件的消息: ${childMessage}`)
        setChildMessage("")
    }

    return (
        <div className="p-4 border-2 border-blue-200 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <p>从父组件接收的计数: {count}</p>

            <button
                onClick={onIncrement}
                className="bg-purple-500 text-white px-2 py-1 rounded mr-2"
            >
                增加父组件计数
            </button>

            <div className="mt-2">
                <input
                    type="text"
                    value={childMessage}
                    onChange={(e) => setChildMessage(e.target.value)}
                    placeholder="输入消息发送给父组件"
                    className="border px-2 py-1 mr-2"
                />
                <button
                    onClick={sendMessage}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                >
                    发送消息
                </button>
            </div>
        </div>
    )
}

// ========== 5. 父子组件通信示例 ==========
const ParentChildCommunication = () => {
    const [parentCount, setParentCount] = useState(0)
    const [messageFromChild, setMessageFromChild] = useState("")

    const handleIncrement = () => {
        setParentCount(prev => prev + 1)
    }

    const handleChildMessage = (message: string) => {
        console.log("收到message",message);
        setMessageFromChild(message)
    }

    return (
        <div className="p-4 border rounded-lg mb-4">
            <h2 className="text-xl font-bold mb-2">父子组件通信</h2>
            <p className="mb-2">父组件计数: {parentCount}</p>
            {messageFromChild && (
                <p className="mb-4 text-blue-600">收到消息: {messageFromChild}</p>
            )}

            <ChildComponent
                title="子组件"
                count={parentCount}
                onIncrement={handleIncrement}
                onMessage={handleChildMessage}
            />
        </div>
    )
}

// ========== 6. 兄弟组件通信示例 ==========
// 不用看
interface SiblingProps {
    sharedData: string
    onDataChange: (data: string) => void
    name: string
}

const SiblingA: React.FC<SiblingProps> = ({ sharedData, onDataChange, name }) => {
    const [inputValue, setInputValue] = useState("")

    const updateSharedData = () => {
        onDataChange(`${name}: ${inputValue}`)
        setInputValue("")
    }

    return (
        <div className="p-3 border border-green-300 rounded">
            <h4 className="font-semibold">{name}</h4>
            <p>共享数据: {sharedData}</p>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="border px-2 py-1 mr-2 text-sm"
                placeholder="输入数据"
            />
            <button
                onClick={updateSharedData}
                className="bg-green-500 text-white px-2 py-1 rounded text-sm"
            >
                更新
            </button>
        </div>
    )
}

const SiblingCommunication = () => {
    const [sharedData, setSharedData] = useState("初始数据")

    return (
        <div className="p-4 border rounded-lg mb-4">
            <h2 className="text-xl font-bold mb-2">兄弟组件通信</h2>
            <div className="grid grid-cols-2 gap-4">
                <SiblingA
                    sharedData={sharedData}
                    onDataChange={setSharedData}
                    name="兄弟组件A"
                />
                <SiblingA
                    sharedData={sharedData}
                    onDataChange={setSharedData}
                    name="兄弟组件B"
                />
            </div>
        </div>
    )
}

// ========== 主组件 ==========
const ReactBasics = () => {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-center mb-6">React 基础概念示例</h1>
            <JSXBasics />
            <UseStateExample />
            <UseEffectExample />
            <ParentChildCommunication />
            <SiblingCommunication />
        </div>
    )
}

export default ReactBasics