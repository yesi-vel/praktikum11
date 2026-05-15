// src/App.jsx
import { useState } from 'react';
import ActivityItem from './ActivityItem';

function App() {

  const [activities, setActivities] = useState([
    { id: 1, text: "Belajar React" },
    { id: 2, text: "Mengerjakan Praktikum" }
  ]);


  const [inputText, setInputText] = useState("");

  const handleAddActivity = () => {
    if (inputText.trim() === "") return;
    
    const newActivity = {
      id: Date.now(), 
      text: inputText
    };

    setActivities([...activities, newActivity]);
    setInputText(""); 
  };

  const handleDeleteActivity = (id) => {
    const updatedActivities = activities.filter(act => act.id !== id);
    setActivities(updatedActivities);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '400px', textAlign: 'left' }}>
      <h3>Daftar Aktivitas Mahasiswa</h3>

   
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Input aktivitas baru..."
          style={{ padding: '8px', width: '70%' }}
        />
        <button onClick={handleAddActivity} style={{ padding: '8px', marginLeft: '5px' }}>
          Tambah
        </button>
      </div>
      {activities.length === 0 ? (
        <p style={{ color: 'gray' }}>Belum ada aktivitas</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          
          {activities.map((item) => (
            <ActivityItem 
              key={item.id} 
              item={item} 
              onDelete={handleDeleteActivity} 
            />
          ))}
        </ul>
      )}

      <p>Total: {activities.length} aktivitas</p>
    </div>
  );
}

export default App;