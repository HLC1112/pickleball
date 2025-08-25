interface User {
  authToken: string;
  userId: string;
  userName: string;
}

export const loginApi = (account: string, password: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (account === 'test@example.com' && password === 'password') {
        const user: User = {
          authToken: 'fake-auth-token-12345',
          userId: 'user-001',
          userName: 'Test User',
        };
        resolve(user);
      } else {
        reject(new Error('Invalid account or password'));
      }
    }, 1000);
  });
};