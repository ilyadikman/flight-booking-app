import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // פנייה לשרת (שכבר ראינו שעובד) כדי לקבל נתונים
    fetch('http://localhost:5000/api/flights')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setFlights(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setError("Could not fetch flights. Make sure Server is running.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>✈️ Flight Booking App</h1>
        
        {/* אזור הצגת הודעות טעינה או שגיאה */}
        {loading && <p>Loading flights...</p>}
        {error && <p style={{color: 'red'}}>{error}</p>}
        
        {/* אזור הצגת הטיסות - יופיע רק כשהמידע הגיע */}
        {!loading && !error && (
          <div style={{ padding: '20px' }}>
            <h2>Available Flights:</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {flights.map(flight => (
                <li key={flight.id} style={{ 
                  background: '#282c34', 
                  color: 'white',
                  margin: '10px', 
                  padding: '15px', 
                  borderRadius: '8px',
                  border: '1px solid white'
                }}>
                  <h3>Destination: {flight.destination}</h3>
                  <p>Price: ${flight.price}</p>
                  <p><small>Time: {new Date(flight.departure_time).toLocaleString()}</small></p>
                  <button style={{
                    padding: '10px 20px', 
                    cursor: 'pointer', 
                    background: '#61dafb', 
                    border: 'none', 
                    borderRadius: '5px',
                    fontWeight: 'bold'
                  }}>
                    Book This Flight
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;