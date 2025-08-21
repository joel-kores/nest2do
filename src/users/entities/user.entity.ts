import { Role } from "../../../generated/prisma";

export class UserEntity {
  id: string;
  email: string;
  username: string;
  password: string;
  firstName?: string;
  lastName?: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;

  getFullName(): string {
    return [this.firstName, this.lastName].filter(Boolean).join(' ') || this.username;
  }

  isAdmin(): boolean {
    return this.role === Role.ADMIN;
  }

  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }
}
