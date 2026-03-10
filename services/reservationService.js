const Reservation = require("../models/Reservation");

/**
 * Create a new reservation.
 * @param {Object} data
 * @param {number} data.catwayNumber
 * @param {string} data.clientName
 * @param {string} data.boatName
 * @param {Date|string} data.checkIn
 * @param {Date|string} data.checkOut
 * @returns {Promise<Object>}
 */
const createReservation = async ({
  catwayNumber,
  clientName,
  boatName,
  checkIn,
  checkOut
}) => {
  return await Reservation.create({
    catwayNumber,
    clientName,
    boatName,
    checkIn,
    checkOut
  });
};

/**
 * Delete a reservation by id.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
const deleteReservation = async (id) => {
  return await Reservation.findByIdAndDelete(id);
};

/**
 * Get one reservation by id.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
const getReservationById = async (id) => {
  return await Reservation.findById(id);
};

/**
 * Get all reservations.
 * @returns {Promise<Array>}
 */
const getAllReservations = async () => {
  return await Reservation.find();
};

module.exports = {
  createReservation,
  deleteReservation,
  getReservationById,
  getAllReservations
};
