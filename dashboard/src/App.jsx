import React, { useState, useEffect } from 'react';
import './App.css';

// This URL connects to your Spring Boot backend
const WEBSOCKET_URL = 'ws://localhost:8080/ws/session';

function App() {
  const [metrics, setMetrics] = useState({ PushupCount: 0, jumpHeight: 0 });
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');

  useEffect(() => {
    const ws = new WebSocket(WEBSOCKET_URL);

    ws.onopen = () => {
      setConnectionStatus('Connected');
      console.log('Dashboard connected to backend');
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.metrics) {
          setMetrics(data.metrics);
        }
      } catch (error) {
        console.error('Error parsing message:', error);
      }
    };

    ws.onclose = () => {
      setConnectionStatus('Disconnected');
    };

    ws.onerror = (error) => {
      setConnectionStatus('Connection Error');
      console.error('WebSocket Error:', error);
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>SIH Live Athlete Dashboard</h1>
        <p>Status: <span className={connectionStatus.toLowerCase().replace(' ', '-')}>{connectionStatus}</span></p>
      </header>
      <main className="main-content">
        <div className="metric-card">
          <h2>Sit-Up Count</h2>
          <p className="metric-value">{metrics.PushupCount}</p>
        </div>
        <div className="metric-card">
          <h2>Last Jump Height</h2>
          <p className="metric-value">{metrics.jumpHeight.toFixed(1)} cm</p>
        </div>
      </main>
    </div>
  );
}

export default App;