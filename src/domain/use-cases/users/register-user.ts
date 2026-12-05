import { HashGenerator } from '../../../services/cryptography/hash-generator'
import type { User } from '../../entities/user'
import type { UsersRepository } from '../../../repositories/users-repository'
import { UserAlreadyExistsError } from '../../../errors/user-already-exists-error'

export interface RegisterUserUseCaseRequest {
  name: string
  email: string
  password: string
}

export interface RegisterUserUseCaseResponse {
  user: User
}

export class RegisterUserUseCase {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly hashGenerator: HashGenerator,
  ) {}

  async execute({
    name,
    email,
    password,
  }: RegisterUserUseCaseRequest): Promise<RegisterUserUseCaseResponse> {
    const userWithSameEmail = await this.usersRepository.findByEmail(email)

    if (userWithSameEmail) {
      throw new UserAlreadyExistsError()
    }

    const passwordHash = await this.hashGenerator.hash(password)

    const user = await this.usersRepository.create({
      name,
      email,
      password: passwordHash,
    })

    return {
      user,
    }
  }
}
