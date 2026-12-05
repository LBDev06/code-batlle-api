import { AuthenticateUserUseCase } from '../../../domain/use-cases/users/authenticate-user'
import { PrismaUsersRepository } from '../../../infra/database/prisma/repositories/prisma-users-repository'
import { BcryptHashComparer } from '../../../services/cryptography/bcrypt-hash-comparer'

export function makeAuthenticateUserUseCase() {
  const usersRepository = new PrismaUsersRepository()
  const hashComparer = new BcryptHashComparer()
  const authenticateUserUseCase = new AuthenticateUserUseCase(
    usersRepository,
    hashComparer,
  )

  return authenticateUserUseCase
}
