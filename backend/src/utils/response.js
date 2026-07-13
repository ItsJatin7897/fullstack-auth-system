import HTTP_STATUS from "../core/constants/httpStatus.js";

export const successResponse = (
  res,
  {
    data = null,
    message = "Success",
    status = HTTP_STATUS.OK,
    meta = null,
  } = {},
) => {
  return res.status(status).json({
    success: true,
    message,
    data,
    ...(meta && { meta }),
  });
};

export const errorResponse = (
  res,
  {
    message = "Something went wrong",
    status = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    error = null,
  } = {},
) => {
  return res.status(status).json({
    success: false,
    message,
    ...(error && { error }),
  });
};
