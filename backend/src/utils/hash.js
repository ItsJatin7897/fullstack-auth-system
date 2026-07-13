import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;

export const hashedPassword = async (password) => {
  if (!password) {
    throw new Error("Password is required for hashing");
  }
  return await bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (plainPassword, hashedPassword) => {
  if (!plainPassword || !hashedPassword) {
    throw new Error("Both plain and hashed passwords are required");
  }
  return await bcrypt.compare(plainPassword, hashedPassword);
};

