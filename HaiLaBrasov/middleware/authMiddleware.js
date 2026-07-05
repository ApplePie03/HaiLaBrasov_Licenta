const jwt = require("jsonwebtoken");
const User = require("../models/User");

const checkAuth = async (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.includes("Bearer ")
  ) {
    try {
      const token = req.headers.authorization.split(" ")[1];
      const verifiedToken = jwt.verify(token, process.env.JWT_SECRET);
      const foundUser = await User.findById(verifiedToken.id).select(
        "-password"
      );
      if (foundUser) {
        req.user = foundUser;
        next();
      } else return res.status(401).send("Utilizatorul nu exista");
    } catch (e) {
      res.status(401).send(`Eroare: ${e}`);
    }
  } else res.status(401).send(`Nu exista niciun token de autentificare`);
};

module.exports = checkAuth;
