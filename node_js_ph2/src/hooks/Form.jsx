import React, { useState } from 'react'
import './form.css'

function FormComponent() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: '',
    departureDate: '',
    numberOfPersons: '',
    budget: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form Data:', formData)
    setSubmitted(true)
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        destination: '',
        departureDate: '',
        numberOfPersons: '',
        budget: '',
        message: ''
      })
      setSubmitted(false)
    }, 2000)
  }

  return (
    <div className="form-container">
      <h2>Travel Booking Form</h2>
      
      {submitted ? (
        <div className="success-message">
          <p>✓ Your booking request has been submitted successfully!</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Phone *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
            />
          </div>

          <div className="form-group">
            <label>Destination *</label>
            <select
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              required
            >
              <option value="">Select a destination</option>
              <option value="leh-ladakh">Leh Ladakh</option>
              <option value="paris">Paris</option>
              <option value="london">London</option>
              <option value="dubai">Dubai</option>
              <option value="bali">Bali</option>
            </select>
          </div>

          <div className="form-group">
            <label>Departure Date *</label>
            <input
              type="date"
              name="departureDate"
              value={formData.departureDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Number of Persons *</label>
            <input
              type="number"
              name="numberOfPersons"
              value={formData.numberOfPersons}
              onChange={handleChange}
              required
              min="1"
              placeholder="Enter number of persons"
            />
          </div>

          <div className="form-group">
            <label>Budget</label>
            <input
              type="text"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="Enter your budget (optional)"
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Any special requests or messages"
              rows="4"
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">Submit Booking</button>
        </form>
      )}
    </div>
  )
}

export default FormComponent
