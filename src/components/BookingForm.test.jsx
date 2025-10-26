import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import BookingForm from "./BookingForm";

/**
 * Unit tests for BookingForm.
 * Tests: Rendering, validation (required, invalid email, past date, guests out of range),
 * submit success, error messages, accessibility.
 */

describe("BookingForm", () => {
  test("renders form with all fields", () => {
    render(<BookingForm />);
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/special requests/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /make your reservation/i })
    ).toBeInTheDocument();
  });

  test("shows error for required name on submit", async () => {
    render(<BookingForm />);
    fireEvent.click(
      screen.getByRole("button", { name: /make your reservation/i })
    );
    await waitFor(() => {
      expect(screen.getByText("Name is required.")).toBeInTheDocument();
    });
  });

  test("shows error for invalid email", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);
    const emailInput = screen.getByLabelText(/email/i);
    await user.type(emailInput, "invalid-email");
    fireEvent.click(
      screen.getByRole("button", { name: /make your reservation/i })
    );
    await waitFor(() => {
      expect(
        screen.getByText("Please enter a valid email address.")
      ).toBeInTheDocument();
    });
  });

  test("shows error for past date", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);
    const dateInput = screen.getByLabelText(/date/i);
    // Set to yesterday (mock date for test)
    fireEvent.change(dateInput, { target: { value: "2025-10-25" } }); // Assuming today is 2025-10-26
    fireEvent.click(
      screen.getByRole("button", { name: /make your reservation/i })
    );
    await waitFor(() => {
      expect(
        screen.getByText("Date must be in the future.")
      ).toBeInTheDocument();
    });
  });

  test("shows error for guests out of range", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);
    const guestsInput = screen.getByLabelText(/number of guests/i);
    await user.type(guestsInput, "7");
    fireEvent.click(
      screen.getByRole("button", { name: /make your reservation/i })
    );
    await waitFor(() => {
      expect(
        screen.getByText("Number of guests must be between 1 and 6.")
      ).toBeInTheDocument();
    });
  });

  test("submits successfully with valid data", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);

    // Fill valid data
    await user.type(screen.getByLabelText(/full name/i), "John Doe");
    await user.type(screen.getByLabelText(/email/i), "john@example.com");
    fireEvent.change(screen.getByLabelText(/date/i), {
      target: { value: "2025-10-27" },
    });
    fireEvent.change(screen.getByLabelText(/time/i), {
      target: { value: "18:00" },
    });
    fireEvent.change(screen.getByLabelText(/number of guests/i), {
      target: { value: "2" },
    });
    await user.type(screen.getByLabelText(/special requests/i), "Window seat");

    fireEvent.click(
      screen.getByRole("button", { name: /make your reservation/i })
    );

    await waitFor(() => {
      expect(screen.getByText("Booking Confirmed!")).toBeInTheDocument();
      expect(
        screen.getByText("Your booking has been submitted successfully!")
      ).toBeInTheDocument();
    });
  });

  test("clears errors on input change", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);
    fireEvent.click(
      screen.getByRole("button", { name: /make your reservation/i })
    ); // Trigger errors
    await waitFor(() =>
      expect(screen.getByText("Name is required.")).toBeInTheDocument()
    );

    await user.type(screen.getByLabelText(/full name/i), "Test");
    await waitFor(() =>
      expect(screen.queryByText("Name is required.")).not.toBeInTheDocument()
    );
  });

  test("accessibility: labels and aria-required", () => {
    render(<BookingForm />);
    const nameInput = screen.getByLabelText(/full name/i);
    expect(nameInput).toHaveAttribute("aria-required", "true");
    expect(nameInput).toHaveAttribute("id", "customerName");
  });
});
