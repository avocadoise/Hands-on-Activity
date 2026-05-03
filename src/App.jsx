import { useState } from 'react';
import './App.css';

// 1. Array storing our room choices and rates
const roomRates = [
  { type: "Single", rate: 1500 },
  { type: "Deluxe", rate: 2500 },
  { type: "Family", rate: 3000 },
];

function App() {
  // 2. React State for Form Inputs
  const [roomType, setRoomType] = useState('Single');
  const [days, setDays] = useState(1);
  const [rooms, setRooms] = useState(1);
  
  // 3. React State for the final computed result
  const [submittedData, setSubmittedData] = useState(null);

  // 4. Form Submit Function
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop the page from refreshing

    // Convert string inputs from the form into numbers
    const numberOfDays = Number(days);
    const numberOfRooms = Number(rooms);

    // Validation: make sure inputs are not empty and are greater than zero
    if (days === '' || rooms === '' || numberOfDays <= 0 || numberOfRooms <= 0) {
      alert("Please enter valid number of days and rooms.");
      return; // Stop running this function if input is invalid
    }

    // Find the correct room rate from the array based on what the user picked
    const selectedRoom = roomRates.find((room) => room.type === roomType);
    const ratePerDay = selectedRoom.rate;

    // Math calculation: Rate x Days x Rooms
    const totalAmount = ratePerDay * numberOfDays * numberOfRooms;

    // Save the entire result layout data in state to ensure it doesn't change until the next submit
    setSubmittedData({
      roomType: roomType,
      ratePerDay: ratePerDay,
      totalDays: numberOfDays,
      totalRooms: numberOfRooms,
      totalAmount: totalAmount
    });
  };

  return (
    <div className="hotel-billing-form">
      <h2>Hotel Room Billing</h2>
      
      {/* 5. The basic HTML form */}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Room Type:</label>
          <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
            {/* Loop through our roomRates array to create the dropdown options */}
            {roomRates.map((room) => (
              <option key={room.type} value={room.type}>
                {room.type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Total Number of Days:</label>
          <input 
            type="number" 
            min="1" 
            value={days} 
            onChange={(e) => setDays(e.target.value)} 
          />
        </div>

        <div className="form-group">
          <label>Number of Rooms:</label>
          <input 
            type="number" 
            min="1" 
            value={rooms} 
            onChange={(e) => setRooms(e.target.value)} 
          />
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* 6. Display output only if we have submitted data */}
      {submittedData && (
        <div style={{ marginTop: '20px', padding: '15px', borderTop: '1px solid #ccc' }}>
          <p>Room Type: {submittedData.roomType}</p>
          <p>Room Rate Per Day: {submittedData.ratePerDay}</p>
          <p>Total Days: {submittedData.totalDays}</p>
          <p>Total Rooms: {submittedData.totalRooms}</p>
          <p>Total Amount Due: {submittedData.totalAmount}</p>
        </div>
      )}
    </div>
  );
}

export default App;
