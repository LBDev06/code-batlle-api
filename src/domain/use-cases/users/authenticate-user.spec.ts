import assert from 'node:assert/strict'
import { beforeEach, describe, it } from 'node:test'
import { InvalidCredentialsError } from '../../../errors/invalid-credentials-error'
import { FakeHashComparer } from '../../../test/cryptography/fake-hash-comparer'
import { FakeHashGenerator } from '../../../test/cryptography/fake-hash-generator'
import { InMemoryUsersRepository } from '../../../test/repositories/in-memory-users-repository'
import { AuthenticateUserUseCase } from './authenticate-user'

describe('AuthenticateUserUseCase', () => {
  let usersRepository: InMemoryUsersRepository
  let hashGenerator: FakeHashGenerator
  let hashComparer: FakeHashComparer
  let sut: AuthenticateUserUseCase

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    hashGenerator = new FakeHashGenerator()
    hashComparer = new FakeHashComparer()
    sut = new AuthenticateUserUseCase(usersRepository, hashComparer)
  })

  it('should be able to authenticate a user', async () => {
    const createdUser = await usersRepository.create({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: await hashGenerator.hash('password123'),
    })

    const { user } = await sut.execute({
      email: 'johndoe@example.com',
      password: 'password123',
    })

    assert.equal(user.id, createdUser.id)
    assert.equal(user.email, 'johndoe@example.com')
  })

  it('should not be able to authenticate with wrong email', async () => {
    await assert.rejects(
      () =>
        sut.execute({
          email: 'johndoe@example.com',
          password: 'password123',
        }),
      (err) => {
        assert.ok(err instanceof InvalidCredentialsError)
        assert.equal(err.message, 'Invalid credentials.')
        return true
      },
    )
  })

  it('should not be able to authenticate with wrong password', async () => {
    await usersRepository.create({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: await hashGenerator.hash('password123'),
    })

    await assert.rejects(
      () =>
        sut.execute({
          email: 'johndoe@example.com',
          password: 'wrong-password',
        }),
      (err) => {
        assert.ok(err instanceof InvalidCredentialsError)
        assert.equal(err.message, 'Invalid credentials.')
        return true
      },
    )
  })
})
