import { userRepository } from "../repositories/user.repository";

export const adminService = {
  listUsers: () => userRepository.listAll(),
};
