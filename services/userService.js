const User = require("../models/User");
const bcrypt = require("bcryptjs");

/**
 * Create a new user with hashed password.
 * @param {Object} data
 * @param {string} data.name
 * @param {string} data.email
 * @param {string} data.password
 * @returns {Promise<Object>}
 */
const createUser = async ({ name, email, password }) => {
  const hashedPassword = await bcrypt.hash(password, 10);

  return await User.create({
    name,
    email,
    password: hashedPassword
  });
};

/**
 * Update a user by id.
 * @param {string} id
 * @param {Object} data
 * @param {string} data.name
 * @param {string} data.email
 * @returns {Promise<Object|null>}
 */
const updateUser = async (id, { name, email }) => {
  return await User.findByIdAndUpdate(id, { name, email }, { new: true });
};

/**
 * Delete a user by id.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

module.exports = {
  createUser,
  updateUser,
  deleteUser
};
