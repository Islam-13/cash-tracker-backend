export const globalErrorHandler = (err, req, res, next) => {
  res
    .status(err.statusCode || 500)
    .json({ status: "error", message: err.message });

  if (req.filePath || req.data) next();
};

export const asyncHandler = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch((err) => next(err));
  };
};
