import User from "./auth.module.js";

export const createUser = (data) => {
  User.create(data);
};

export const findUserByEmail = (email, fields = "") => {
  return User.findOne({ email }).select(fields);
};
