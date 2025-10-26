import React from "react";
import BookingForm from "./components/BookingForm";
import "./App.css";

function App() {
  return (
    <main role="main" className="app">
      <header role="banner">
        <h1>Little Lemon Restaurant</h1>
        <p>Book your table today!</p>
      </header>
      <BookingForm />
    </main>
  );
}

export default App;
