import React, { useState } from "react";
import "./BookingForm.css";
const BookingForm = () => {
  // State for form fields
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    date: "",
    time: "",
    guests: 1,
    occasion: "",
    specialRequests: "",
  });

  // State for errors and submission
  const [errors, setErrors] = useState({});
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Available times (dynamic based on date, but simplified here)
  const availableTimes = ["17:00", "18:00", "19:00", "20:00", "21:00"];

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle guests change (number input)
  const handleGuestsChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (value >= 1 && value <= 6) {
      setFormData((prev) => ({ ...prev, guests: value }));
      if (errors.guests) {
        setErrors((prev) => ({ ...prev, guests: "" }));
      }
    }
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    // Name required and min length
    if (!formData.customerName.trim()) {
      newErrors.customerName = "Name is required.";
    } else if (formData.customerName.trim().length < 2) {
      newErrors.customerName = "Name must be at least 2 characters.";
    }

    // Email required and valid format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Date required and future
    if (!formData.date) {
      newErrors.date = "Date is required.";
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Normalize to start of day
      if (selectedDate <= today) {
        newErrors.date = "Date must be in the future.";
      }
    }

    // Time required
    if (!formData.time) {
      newErrors.time = "Time is required.";
    }

    // Guests 1-6
    if (formData.guests < 1 || formData.guests > 6) {
      newErrors.guests = "Number of guests must be between 1 and 6.";
    }

    // Occasion optional, but if selected, no validation

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate API call (in real app, send to backend)
      console.log("Booking submitted:", formData);
      setSubmitSuccess(true);
      // Reset form after success
      setFormData({
        customerName: "",
        email: "",
        date: "",
        time: "",
        guests: 1,
        occasion: "",
        specialRequests: "",
      });
    } else {
      // Edge case: Focus on first error field for UX
      const firstErrorField = Object.keys(errors)[0];
      if (document.getElementById(firstErrorField)) {
        document.getElementById(firstErrorField).focus();
      }
    }
  };

  // JSX with semantic structure
  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="booking-form-title"
      noValidate
    >
      <fieldset>
        <legend id="booking-form-title">Book a Table</legend>

        {/* Customer Name */}
        <div className="form-group">
          <label htmlFor="customerName" aria-required="true">
            Full Name:
          </label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            aria-describedby={errors.customerName ? "name-error" : undefined}
            required
          />
          {errors.customerName && (
            <span id="name-error" className="error" role="alert">
              {errors.customerName}
            </span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email" aria-required="true">
            Email:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          {errors.email && (
            <span id="email-error" className="error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        {/* Date */}
        <div className="form-group">
          <label htmlFor="date" aria-required="true">
            Date:
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            aria-describedby={errors.date ? "date-error" : undefined}
            min={new Date().toISOString().split("T")[0]} // Prevent past dates
            required
          />
          {errors.date && (
            <span id="date-error" className="error" role="alert">
              {errors.date}
            </span>
          )}
        </div>

        {/* Time */}
        <div className="form-group">
          <label htmlFor="time" aria-required="true">
            Time:
          </label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            aria-describedby={errors.time ? "time-error" : undefined}
            required
          >
            <option value="">Select a time</option>
            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && (
            <span id="time-error" className="error" role="alert">
              {errors.time}
            </span>
          )}
        </div>

        {/* Guests */}
        <div className="form-group">
          <label htmlFor="guests" aria-required="true">
            Number of Guests:
          </label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleGuestsChange}
            min="1"
            max="6"
            aria-describedby={errors.guests ? "guests-error" : undefined}
            required
          />
          {errors.guests && (
            <span id="guests-error" className="error" role="alert">
              {errors.guests}
            </span>
          )}
        </div>

        {/* Occasion */}
        <div className="form-group">
          <label htmlFor="occasion">Occasion:</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
          >
            <option value="">None</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
          </select>
        </div>

        {/* Special Requests */}
        <div className="form-group">
          <label htmlFor="specialRequests">Special Requests:</label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            rows="4"
            placeholder="Any special dietary needs or requests?"
          />
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={submitSuccess}>
          {submitSuccess ? "Booking Confirmed!" : "Make Your Reservation"}
        </button>

        {submitSuccess && (
          <p className="success" role="alert">
            Your booking has been submitted successfully! We'll contact you
            soon.
          </p>
        )}
      </fieldset>
    </form>
  );
};

export default BookingForm;
