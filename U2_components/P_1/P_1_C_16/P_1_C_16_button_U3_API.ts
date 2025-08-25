export const getFacebookAuthUrlApi = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const facebookAuthUrl = 'https://www.facebook.com/v13.0/dialog/oauth?' +
        new URLSearchParams({
          client_id: 'YOUR_FACEBOOK_APP_ID',
          redirect_uri: 'https://yourapp.com/auth/facebook/callback',
          state: 'st=state123abc,ds=123456789',
          scope: 'email,public_profile',
        });

      if (facebookAuthUrl) {
        resolve(facebookAuthUrl);
      } else {
        reject(new Error('Could not construct Facebook Auth URL.'));
      }
    }, 500);
  });
};