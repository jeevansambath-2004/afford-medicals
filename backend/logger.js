export function logger(req, res, next) {
  const time = new Date().toISOString();
  const message = `[${time}] ${req.method} ${req.originalUrl} from ${req.ip}`;
  console.log(message);
  next();
}
