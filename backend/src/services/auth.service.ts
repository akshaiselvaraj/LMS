import { userRepository } from "../repositories/user.repository";
import { hashPassword, comparePassword } from "../utils/hash";
import { signToken } from "../utils/jwt";
import { ApiError } from "../utils/ApiError";
import type { Role } from "../types";

function publicUser(u: { id: string; name: string; email: string; role: Role }) {
  return { id: u.id, name: u.name, email: u.email, role: u.role };
}

export const authService = {
  async register(input: { name: string; email: string; password: string; role: "STUDENT" | "INSTRUCTOR" }) {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) throw ApiError.conflict("An account with this email already exists");
    const user = await userRepository.create({ ...input, password: await hashPassword(input.password) });
    return { token: signToken({ sub: user.id, role: user.role }), user: publicUser(user) };
  },

  async login(input: { email: string; password: string }) {
    const user = await userRepository.findByEmail(input.email);
    if (!user || !(await comparePassword(input.password, user.password))) {
      throw ApiError.unauthorized("Incorrect email or password");
    }
    return { token: signToken({ sub: user.id, role: user.role }), user: publicUser(user) };
  },

  me(userId: string) {
    return userRepository.findById(userId);
  },
};
