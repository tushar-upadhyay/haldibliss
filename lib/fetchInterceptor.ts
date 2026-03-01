import { getAuth } from "firebase/auth";

const auth = getAuth();

// Add a global fetch interceptor to include the Firebase ID token in every request
export const setupFetchInterceptor = () => {
  const originalFetch = window.fetch;

  window.fetch = async (input, init = {}) => {
    const idToken = await auth.currentUser?.getIdToken(); // Retrieve Firebase ID token
    if (idToken) {
      init.headers = {
        ...init.headers,
        Authorization: `Bearer ${idToken}`, // Attach Bearer token
      };
    }
    return originalFetch(input, init);
  };

  return () => {
    window.fetch = originalFetch; // Restore original fetch on cleanup
  };
};