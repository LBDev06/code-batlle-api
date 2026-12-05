import type { HashComparer } from '../../services/cryptography/hash-comparer'

export class FakeHashComparer implements HashComparer {
  async compare(plain: string, hash: string): Promise<boolean> {
    return `${plain}-hashed` === hash
  }
}
