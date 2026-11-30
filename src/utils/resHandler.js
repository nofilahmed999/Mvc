const successRes = (statusCode, status, res, message, data=[]) => {
  return res.status(statusCode).json({
    status: status,
    message: message,
    data: data,
  });
};

const errRes = (statusCode, status, res, message) => {
  return res.status(statusCode).json({
    status: status,
    message: message,
  });
};
export { successRes, errRes };
