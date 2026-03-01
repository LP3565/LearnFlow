import { useState } from 'react'

const DashboardPage = () => {
  const [shouldThrow, setShouldThrow] = useState(false)

  if (shouldThrow) {
    throw new Error('Dashboard component failed')
  }

  return (
    <div>
      <p>Dashboard</p>
      <button onClick={() => setShouldThrow(true)}>Trigger error</button>
    </div>
  )
}

export default DashboardPage
