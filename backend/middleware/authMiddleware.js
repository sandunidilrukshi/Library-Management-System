import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  // Get Authorization header
  const authHeader = req.get("Authorization");
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Expect format: Bearer <token>
  const [scheme, token] = authHeader.split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Malformed token" });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token payload:", decoded);
    req.user = decoded; // attach payload (id, email, role, etc.)
    next(); // continue to next middleware/route
  } catch (error) {
    console.error("Auth Error:", error.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

export default auth;


