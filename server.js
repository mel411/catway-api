const { exec } = require("child_process");
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 3000;

connectDB();

exec("npm test", (error, stdout, stderr) => {
  console.log("Résultats des tests au lancement :");

  if (stdout) {
    console.log(stdout);
  }

  if (stderr) {
    console.error(stderr);
  }

  if (error) {
    console.error("Erreur lors de l'exécution des tests :", error.message);
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
