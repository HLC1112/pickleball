export const getGoogleAuthUrlApi = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // In a real application, this URL would be fetched from the backend.
      const googleAuthUrl = 'https://accounts.google.com/o/oauth2/v2/auth?' +
        new URLSearchParams({
          client_id: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
          redirect_uri: 'https://yourapp.com/auth/google/callback',
          response_type: 'code',
          scope: 'openid email profile',
          access_type: 'offline',
          prompt: 'consent',
        });
      
      if (googleAuthUrl) {
        resolve(googleAuthUrl);
      } else {
        reject(new Error('Could not construct Google Auth URL.'));
      }
    }, 500);
  });
};