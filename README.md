# Little Lemon Restaurant - Table Booking App

A React-based web application for booking tables at Little Lemon Restaurant. This project demonstrates form handling, validation, accessibility, responsiveness, unit testing, and clean code structure.

## Features

- **Form Validation**: Required fields, email format, future dates, guest limits (1-6).
- **Accessibility**: Semantic HTML, ARIA attributes, labels, error announcements.
- **Responsiveness**: Mobile-first design with CSS media queries.
- **Unit Tests**: Comprehensive tests with Jest and React Testing Library.
- **Error Handling**: Meaningful messages for edge cases (e.g., invalid input, past dates).
- **UX/UI**: Clean design using Little Lemon colors (green #495E57, yellow #F4CE14).

## Setup Instructions

1. **Clone the Repository**:
   git clone https://github.com/yourusername/little-lemon-booking.git
   cd little-lemon-booking
2. **Install Dependencies**:
   npm install
   text3. **Run the Development Server**:
   npm start
   textThe app will open at `http://localhost:3000`.

3. **Run Tests**:
   npm test
   textThis runs Jest tests. Coverage: All validation, submit, and rendering cases.

4. **Build for Production**:
   npm run build
   textBuilds to the `build/` folder.

## Project Structure

- `src/components/BookingForm.jsx`: Main form component.
- `src/components/BookingForm.test.jsx`: Unit tests.
- `src/App.jsx`: App wrapper.
- `src/App.css` & `src/components/BookingForm.css`: Styles.

## Known Edge Cases Handled

- Empty form submission → Shows all required errors.
- Invalid email → Regex validation.
- Past date → Blocks and errors.
- Guests >6 or <1 → Limits input and errors.
- Successful submit → Shows confirmation, resets form.

## Git Commit History

- Initial setup.
- Form implementation and validation.
- Tests and accessibility.
- Responsiveness and docs.

Built with ❤️ for Meta Front-End Developer Course.
