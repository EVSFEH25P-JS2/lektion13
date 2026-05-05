import { useState, useEffect } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1)
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>Auto-counter</h2>
      <p>Expected: increments by 1 every second.</p>
      <p>Actual: stops at 1.</p>
      <p style={{ fontSize: 32 }}>{count}</p>
    </div>
  )
}
