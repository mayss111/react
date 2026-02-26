import { useState } from 'react'

type CounterProps = {
  initialCount?: number
  step?: number
}

function Counter({ initialCount = 0, step = 1 }: CounterProps) {
  const [count, setCount] = useState(initialCount)

  return (
    <div style={{ textAlign: 'center', border: '1px solid #ccc', padding: '2rem' }}>
      <h1>Compteur : {count}</h1>
      <button onClick={() => setCount(count + step)}>+{step}</button>
      <button onClick={() => setCount(count - step)}>-{step}</button>
      <button onClick={() => setCount(initialCount)}>Reset</button>
    </div>
  )
}

export default Counter