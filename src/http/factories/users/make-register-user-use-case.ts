import { RegisterUserUseCase } from '../../../domain/use-cases/users/register-user'
import { BcryptHashGenerator } from '../../../services/cryptography/bcrypt-hash-generator'
import { PrismaUsersRepository } from '../../../infra/database/prisma/repositories/prisma-users-repository'

export function makeRegisterUserUseCase() {
  const usersRepository = new PrismaUsersRepository()
  const hashGenerator = new BcryptHashGenerator()
  const registerUserUseCase = new RegisterUserUseCase(
    usersRepository,
    hashGenerator,
  )

  return registerUserUseCase
}
