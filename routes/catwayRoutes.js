const express = require("express");
const router = express.Router();
const Catway = require("../models/Catway");
const protect = require("../middlewares/authMiddleware");

const { 
  createCatway,
  updateCatway,
  deleteCatway,
  getCatwayById,
  getAllCatways
} = require("../services/catwayService");

// Create catway
router.post("/catways/create", protect, async (req, res) => {
  try {
    const { catwayNumber, type, catwayState } = req.body;

    await createCatway({
      catwayNumber,
      type,
      catwayState
    });

    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de la création du catway.");
  }
});

// Update catway
router.post("/catways/update", protect, async (req, res) => {
  try {
    const { id, catwayState } = req.body;

    await updateCatway(id, catwayState);

    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de la modification du catway.");
  }
});

// Delete catway
router.post("/catways/delete", protect, async (req, res) => {
  try {
    const { id } = req.body;

    await deleteCatway(id);

    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de la suppression du catway.");
  }
});

// Show one catway details
router.get("/catways/details", protect, async (req, res) => {
  try {
    const { id } = req.query;

    const catway = await getCatwayById(id);

    res.render("catway-details", { catway });
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de l'affichage du catway.");
  }
});

// List all catways
router.get("/catways", protect, async (req, res) => {
  try {
    const catways = await getAllCatways();

    res.render("catways", { catways });
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de l'affichage des catways.");
  }
});

router.get("/catway/:id", protect, async (req, res) => {
  try {
    const catway = await getCatwayById(req.params.id);
    res.render("catway-details", { catway });
  } catch (error) {
    console.error(error);
    res.send("Erreur lors de l'affichage du catway.");
  }
});

module.exports = router;
