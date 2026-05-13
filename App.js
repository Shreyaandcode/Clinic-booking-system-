import React from 'react';
import './App.css';
// Humne jo BookingForm component banaya tha use yahan import kiya hai
import BookingForm from './BookingForm'; 

function App() {
  return (
    <div className="App">
      {/* Container class background styling ke liye use kar sakte hain */}
      <main className="main-content">
        <BookingForm />
      </main>
    </div>
  );
}

export default App;