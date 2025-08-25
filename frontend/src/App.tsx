import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

interface ApiResponse {
  message: string;
  status: string;
}

interface HealthResponse {
  status: string;
  service: string;
  version: string;
}

function App() {
  const [message, setMessage] = useState<string>('')
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const fetchHello = async () => {
    try {
      setLoading(true)
      const response = await axios.get<ApiResponse>('/api/hello')
      setMessage(response.data.message)
    } catch (error) {
      console.error('Error fetching hello:', error)
      setMessage('Error connecting to backend')
    } finally {
      setLoading(false)
    }
  }

  const fetchHealth = async () => {
    try {
      const response = await axios.get<HealthResponse>('/api/health')
      setHealth(response.data)
    } catch (error) {
      console.error('Error fetching health:', error)
    }
  }

  useEffect(() => {
    fetchHealth()
  }, [])

  return (
    <div className="App">
      <header className="App-header">
        <h1>Fullstack Template</h1>
        <p>Go Backend + React Frontend Template</p>
        
        <div className="status-section">
          <h2>Backend Status</h2>
          {health ? (
            <div className="health-info">
              <p>Service: {health.service}</p>
              <p>Status: <span className={`status ${health.status}`}>{health.status}</span></p>
              <p>Version: {health.version}</p>
            </div>
          ) : (
            <p>Loading health status...</p>
          )}
        </div>

        <div className="api-section">
          <button onClick={fetchHello} disabled={loading}>
            {loading ? 'Loading...' : 'Test API Connection'}
          </button>
          {message && (
            <div className="message">
              <p>{message}</p>
            </div>
          )}
        </div>
      </header>
    </div>
  )
}

export default App

