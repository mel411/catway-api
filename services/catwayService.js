const Catway = require("../models/Catway");

/**
 * Create a new catway.
 * @param {Object} data
 * @param {number} data.catwayNumber
 * @param {string} data.type
 * @param {string} data.catwayState
 * @returns {Promise<Object>}
 */
const createCatway = async ({ catwayNumber, type, catwayState }) => {
  return await Catway.create({
    catwayNumber,
    type,
    catwayState
  });
};

/**
 * Update a catway state by id.
 * @param {string} id
 * @param {string} catwayState
 * @returns {Promise<Object|null>}
 */
const updateCatway = async (id, catwayState) => {
  return await Catway.findByIdAndUpdate(id, { catwayState }, { new: true });
};

/**
 * Delete a catway by id.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
const deleteCatway = async (id) => {
  return await Catway.findByIdAndDelete(id);
};

/**
 * Get one catway by id.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
const getCatwayById = async (id) => {
  return await Catway.findById(id);
};

/**
 * Get all catways.
 * @returns {Promise<Array>}
 */
const getAllCatways = async () => {
  return await Catway.find();
};

module.exports = {
  createCatway,
  updateCatway,
  deleteCatway,
  getCatwayById,
  getAllCatways
};
