import argon2 from 'argon2';

// Verified when the email does not exist, so both cases take the same time
// and the response does not reveal which emails have an account.
const dummyHash = await argon2.hash('dummy-password');

export function hashPassword(password: string): Promise<string> {
  return argon2.hash(password);
}

export function verifyPassword(
  hash: string | undefined,
  password: string
): Promise<boolean> {
  return argon2.verify(hash ?? dummyHash, password);
}
