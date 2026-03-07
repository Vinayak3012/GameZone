const admin = require("../config/firebase");

const verifyUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    // Check if header exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ status: "failure", message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ status: "failure", message: "Invalid token" });
  }
};

module.exports = { verifyUser };
