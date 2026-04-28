import { Request, Response, NextFunction } from "express";

export const roleMiddleware = (...allowedRoles: ("admin" | "member")[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const userRole = req.user?.role;

      if (!userRole) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized"
        });
      }

      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: "Access denied"
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error"
      });
    }
  };
};