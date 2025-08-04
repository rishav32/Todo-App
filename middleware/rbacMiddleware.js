
export const permitRoles = (...allowedRoles) => {  //it take multiple role useing allowedRoles using spread operator
  return (req, res, next) => {  // return middleware function using exp
    console.log("userRole1",req.user)
    const userRole = req.user.role;
    console.log("userRole",userRole)
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ message: "Access denied: insufficient role" });
    }
    next();  // it continue next middleware
  };
};

/*
export const checkPermission = (permission) => {
  return (req, res, next) => {
     console.log("userPermissions1",req.user)
    const userPermissions = req.user.permissions || [];
console.log("userPermissions",userPermissions)
    if (!userPermissions.includes(permission)) {
      return res.status(403).json({ message: "Access denied: missing permission" });
    }
    next();
  };
};
*/