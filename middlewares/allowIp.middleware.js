import { ALLOWED_IP } from "../config/env.js";

export const allowIp = (req, res, next) => {
  if (!ALLOWED_IP) {
    return res.status(500).json({
      code: 500,
      message: "ALLOWED_IP is not configured.",
    });
  }

  const forwardedFor = req.headers["x-forwarded-for"];
  const rawIp = Array.isArray(forwardedFor)
    ? forwardedFor[0]
    : typeof forwardedFor === "string"
      ? forwardedFor.split(",")[0].trim()
      : req.ip;
  const normalizedIp = rawIp?.startsWith("::ffff:")
    ? rawIp.slice(7)
    : rawIp;

  if (normalizedIp !== ALLOWED_IP) {
    return res.status(403).json({
      code: 403,
      message: "Forbidden.",
    });
  }

  return next();
};
