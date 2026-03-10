const jwt = require("jsonwebtoken");

/**
 * Protect private routes by checking session token.
 * Redirects to home page if token is missing or invalid.
 * @param {Object} req
 * @param {Object} res
 * @param {Function} next
 * @returns {void}
 */
const protect = (req, res, next) => {
  const token = req.session.token;

  if (!token) {
    return res.redirect("/");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.redirect("/");
  }
};

module.exports = protect;
