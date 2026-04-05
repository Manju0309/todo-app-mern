import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
  console.log("AUTH HEADER 👉", req.headers.authorization);

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    console.log("❌ No auth header");
    return res.sendStatus(401);
  }

  const token = authHeader.split(" ")[1];
  console.log("TOKEN 👉", token);

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      console.log("❌ JWT VERIFY ERROR 👉", err.message);
      return res.sendStatus(403);
    }

    console.log("✅ DECODED USER 👉", decoded);
    req.userId = decoded.id;
    next();
  });
};

export default verifyToken;
