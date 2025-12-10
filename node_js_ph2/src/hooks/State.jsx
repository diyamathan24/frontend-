import React, { useState } from 'react'
import './state.css'

function StateComponent() {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [input, setInput] = useState('')
  const [items, setItems] = useState(['React', 'Node.js', 'Travel'])

  const handleAddItem = () => {
    if (input.trim()) {
      setItems([...items, input])
      setInput('')
    }
  }

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const handleClearAll = () => {
    setCount(0)
    setInput('')
    setItems([])
    setIsVisible(true)
  }

  return (
    <div className="state-container">
      <h2>React State Management Demo</h2>

      <div className="state-section">
        <h3>Counter</h3>
        <div className="counter">
          <button onClick={() => setCount(count - 1)}>-</button>
          <span className="count-display">{count}</span>
          <button onClick={() => setCount(count + 1)}>+</button>
        </div>
        <button 
          className="reset-btn"
          onClick={() => setCount(0)}
        >
          Reset Counter
        </button>
      </div>

      <div className="state-section">
        <h3>Toggle Visibility</h3>
        <button 
          className="toggle-btn"
          onClick={() => setIsVisible(!isVisible)}
        >
          {isVisible ? 'Hide' : 'Show'} Content
        </button>
        {isVisible && (
          <div className="content-box">
            <p>This content is now visible! Toggle the button to hide/show.</p>
          </div>
        )}
      </div>

      <div className="state-section">
        <h3>Add Items</h3>
        <div className="input-group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddItem()}
            placeholder="Enter item name"
          />
          <button onClick={handleAddItem}>Add Item</button>
        </div>

        <ul className="items-list">
          {items.map((item, index) => (
            <li key={index}>
              <span>{item}</span>
              <button 
                className="remove-btn"
                onClick={() => handleRemoveItem(index)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>

      <button 
        className="clear-all-btn"
        onClick={handleClearAll}
      >
        Clear All
      </button>
    </div>
  )
}

export default StateComponent
