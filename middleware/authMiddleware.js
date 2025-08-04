
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ message: "Access token required" });
//   }

//   const token = authHeader.split(" ")[1];

//   jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
//     if (err) return res.status(403).json({ message: "Invalid token" });

//     req.user = decoded; // decoded contains { id: userId, iat, exp }
//     next();
//   });
// };


import jwt from "jsonwebtoken";
import User from "../models/userModels.js";

export const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;  // verify token
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access token required" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

  
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });

   
    req.user = user;

    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid token", error });
  }
};
