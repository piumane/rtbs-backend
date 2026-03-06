const db = require("../config/db");

// ================= CREATE =================
exports.createBooking = (req, res) => {
  const {
    customer_name,
    contact_number,
    email,
    table_number,
    number_of_guests,
    booking_date,
    booking_time,
    special_request,
    advance_payment,
    status
  } = req.body;

  if (
    !customer_name ||
    !contact_number ||
    !table_number ||
    !number_of_guests ||
    !booking_date ||
    !booking_time ||
    advance_payment === undefined
  ) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  const today = new Date().toISOString().split("T")[0];

  if (booking_date < today) {
    return res.status(400).json({
      message: "Booking date cannot be in the past"
    });
  }

  const query = `
    INSERT INTO table_booking 
    (customer_name, contact_number, email, table_number, number_of_guests, booking_date, booking_time, special_request, advance_payment, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      customer_name,
      contact_number,
      email,
      table_number,
      number_of_guests,
      booking_date,
      booking_time,
      special_request,
      advance_payment,
      status || "Booked"
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Database error" });
      }

      res.status(201).json({
        message: "Booking created successfully",
        booking_id: result.insertId
      });
    }
  );
};

// ================= GET ALL =================
exports.getAllBookings = (req, res) => {
  const query = "SELECT * FROM table_booking ORDER BY booking_date, booking_time";

  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.status(200).json(results);
  });
};

// ================= GET BY ID =================
exports.getBookingById = (req, res) => {
  const { id } = req.params;

  const query = "SELECT * FROM table_booking WHERE booking_id = ?";

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(results[0]);
  });
};

// ================= UPDATE =================
exports.updateBooking = (req, res) => {
  const { id } = req.params;

  const {
    customer_name,
    contact_number,
    email,
    table_number,
    number_of_guests,
    booking_date,
    booking_time,
    special_request,
    advance_payment,
    status
  } = req.body;

  const query = `
    UPDATE table_booking SET
    customer_name = ?,
    contact_number = ?,
    email = ?,
    table_number = ?,
    number_of_guests = ?,
    booking_date = ?,
    booking_time = ?,
    special_request = ?,
    advance_payment = ?,
    status = ?
    WHERE booking_id = ?
  `;

  db.query(
    query,
    [
      customer_name,
      contact_number,
      email,
      table_number,
      number_of_guests,
      booking_date,
      booking_time,
      special_request,
      advance_payment,
      status,
      id
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Database error" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Booking not found" });
      }

      res.status(200).json({ message: "Booking updated successfully" });
    }
  );
};

// ================= DELETE =================
exports.deleteBooking = (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM table_booking WHERE booking_id = ?";

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ message: "Booking deleted successfully" });
  });
};