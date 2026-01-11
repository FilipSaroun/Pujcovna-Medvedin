import React, { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { useNavigate } from 'react-router-dom';

const AddTask = () => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.length < 3) {
      setError('Název musí mít aspoň 3 znaky!');
      return;
    }
    addTask({ title, category: 'Obecné', completed: false });
    navigate('/tasks');
  };

  return (
    <div>
      <h2>Přidat nový úkol</h2>
      <form onSubmit={handleSubmit}>
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="Co je třeba udělat?"
        />
        {error && <p style={{color: 'red'}}>{error}</p>}
        <button type="submit">Uložit</button>
      </form>
    </div>
  );
};

export default AddTask;