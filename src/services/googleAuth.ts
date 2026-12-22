import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const SLIDES_SCOPE = 'https://www.googleapis.com/auth/presentations';

const provider = new GoogleAuthProvider();
provider.addScope(SLIDES_SCOPE);

let isSigningIn = false;
// Keep OAuth access token strictly in memory — never in localStorage or sessionStorage
let cachedAccessToken: string | null = null;

export function initGoogleAuth(
  onAuthSuccess: (user: User, token: string) => void,
  onAuthCleared: () => void
) {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthCleared();
      }
    } else {
      cachedAccessToken = null;
      onAuthCleared();
    }
  });
}

export async function signInWithGoogleForSlides(): Promise<{
  user: User;
  accessToken: string;
}> {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Could not obtain a Google Slides access token.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export function getCachedGoogleToken(): string | null {
  return cachedAccessToken;
}

export function clearCachedGoogleToken(): void {
  cachedAccessToken = null;
}

export async function signOutGoogle(): Promise<void> {
  await auth.signOut();
  cachedAccessToken = null;
}
