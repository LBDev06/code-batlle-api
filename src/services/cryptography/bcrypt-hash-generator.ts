import { hash } from 'bcryptjs'
import type { HashGenerator } from './hash-generator'

export class BcryptHashGenerator implements HashGenerator {
  private readonly HASH_SALT_LENGTH = 6

  async hash(plain: string): Promise<string> {
    return hash(plain, this.HASH_SALT_LENGTH)
  }
}
