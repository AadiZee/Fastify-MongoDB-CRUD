import { genSalt, hash } from "bcrypt";

export const hashPassword = async (password) => {
  const salt = await genSalt(10);
  const hashPass = await hash(password, salt);
  return hashPass;
};
