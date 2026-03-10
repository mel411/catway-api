const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");
const protect = require("../middlewares/authMiddleware");

const { 
  createReservation,
  deleteReservation,
  getReservationById,
  getAllReservations
} = require("../services/reservationService");

// Create reservation
router.post("/reservations/create", protect, async (req, res) => {
  try {
    const { catwayNumber, clientName, boatName, checkIn, checkOut } = req.body;

    await createReservation({
      catwayNumber,
      clientName,
      boatName,
      checkIn,
      checkOut
    });

    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de la création de la réservation.");
  }
});

// Delete reservation
router.post("/reservations/delete", protect, async (req, res) => {
  try {
    const { id } = req.body;

    await deleteReservation(id);

    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de la suppression de la réservation.");
  }
});

// Show one reservation details
router.get("/reservations/details", protect, async (req, res) => {
  try {
    const { id } = req.query;

    const reservation = await getReservationById(id);

    res.render("reservation-details", { reservation });
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de l'affichage de la réservation.");
  }
});

// List all reservations
router.get("/reservations", protect, async (req, res) => {
  try {
    const reservations = await getAllReservations();

    res.render("reservations", { reservations });
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de l'affichage des réservations.");
  }
});

router.get("/reservation/:id", protect, async (req, res) => {
  try {
    const reservation = await getReservationById(req.params.id);
    res.render("reservation-details", { reservation });
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de l'affichage de la réservation.");
  }
});

module.exports = router;
