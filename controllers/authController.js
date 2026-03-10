const {
  authenticateUser,
  generateToken
} = require("../services/authService");

/**
 * Render the login page.
 * @param {Object} req
 * @param {Object} res
 * @returns {void}
 */
exports.showLoginPage = (req, res) => {
  res.render("index", { error: null });
};

/**
 * Authenticate a user and create session token.
 * @param {Object} req
 * @param {Object} res
 * @returns {Promise<void>}
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await authenticateUser(email, password);

    if (!user) {
      return res.render("index", { error: "Email ou mot de passe incorrect." });
    }

    const token = generateToken(user);
    req.session.token = token;

    return res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    return res.render("index", { error: "Erreur lors de la connexion." });
  }
};

/**
 * Destroy user session and redirect to home page.
 * @param {Object} req
 * @param {Object} res
 * @returns {void}
 */
exports.logout = (req, res) => {
  req.session.destroy(() => {
    return res.redirect("/");
  });
};
