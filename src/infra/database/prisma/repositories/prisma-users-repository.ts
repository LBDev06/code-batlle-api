import type { User } from '../../../../domain/entities/user'
import type {
  CreateUserData,
  UsersRepository,
} from '../../../../repositories/users-repository'
import type { PrismaClient } from '../../../../generated/prisma/client'
import { prisma } from '../client'

export class PrismaUsersRepository implements UsersRepository {
  constructor(private readonly prismaClient: PrismaClient = prisma) {}

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prismaClient.user.findUnique({
      where: {
        email,
      },
    })

    return user
  }

  async create(data: CreateUserData): Promise<User> {
    const user = await this.prismaClient.user.create({
      data,
    })

    return user
  }
}
