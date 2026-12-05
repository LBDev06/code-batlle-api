import assert from 'node:assert/strict'
import { beforeEach, describe, it } from 'node:test'
import { FakeHashGenerator } from '../../../test/cryptography/fake-hash-generator'
import { InMemoryUsersRepository } from '../../../test/repositories/in-memory-users-repository'
import { UserAlreadyExistsError } from '../../../errors/user-already-exists-error'
import { RegisterUserUseCase } from './register-user'

describe('RegisterUserUseCase', () => {
  let usersRepository: InMemoryUsersRepository
  let hashGenerator: FakeHashGenerator
  let sut: RegisterUserUseCase

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    hashGenerator = new FakeHashGenerator()
    sut = new RegisterUserUseCase(usersRepository, hashGenerator)
  })

  it('should be able to register a new user', async () => {
    const { user } = await sut.execute({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: 'password123',
    })

    assert.ok(user.id)
    assert.equal(user.name, 'John Doe')
    assert.equal(user.email, 'johndoe@example.com')
    assert.ok(user.created_at instanceof Date)
    assert.equal(usersRepository.items.length, 1)
    assert.equal(usersRepository.items[0].id, user.id)
  })

  it('should hash user password upon registration', async () => {
    const { user } = await sut.execute({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: 'password123',
    })

    assert.notEqual(user.password, 'password123')
    assert.equal(user.password, 'password123-hashed')
  })

  it('should not be able to register with same email twice', async () => {
    const email = 'johndoe@example.com'

    await sut.execute({
      name: 'John Doe',
      email,
      password: 'password123',
    })

    await assert.rejects(
      () =>
        sut.execute({
          name: 'Jane Doe',
          email,
          password: 'other-password',
        }),
      UserAlreadyExistsError,
    )

    assert.equal(usersRepository.items.length, 1)
  })
})
