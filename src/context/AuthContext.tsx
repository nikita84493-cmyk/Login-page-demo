import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth';
import { getFirebaseAuth, isFirebaseConfigured } from '../lib/firebase';
import { AuthUser } from '../types';

interface StoredDemoAccount {
  uid: string;
  name: string;
  email: string;
  password: string;
}

const DEMO_USERS_KEY = 'luxora_demo_users_v1';
const DEMO_SESSION_KEY = 'luxora_demo_session_v1';

export const DEMO_DEFAULT_CREDENTIALS = {
  name: 'Ananya Sharma',
  email: 'demo@luxora.in',
  password: 'Luxora@2026',
};

function loadDemoUsers(): StoredDemoAccount[] {
  try {
    const raw = localStorage.getItem(DEMO_USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredDemoAccount[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore storage parse error
  }
  const seeded: StoredDemoAccount[] = [
    {
      uid: 'demo-user-01',
      name: DEMO_DEFAULT_CREDENTIALS.name,
      email: DEMO_DEFAULT_CREDENTIALS.email,
      password: DEMO_DEFAULT_CREDENTIALS.password,
    },
  ];
  try {
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(seeded));
  } catch {
    // ignore storage write error
  }
  return seeded;
}

function loadDemoSession(): AuthUser | null {
  try {
    const raw = localStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  authMode: 'firebase' | 'demo';
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() =>
    isFirebaseConfigured ? null : loadDemoSession()
  );
  const [isLoading, setIsLoading] = useState<boolean>(isFirebaseConfigured);

  useEffect(() => {
    const fbAuth = getFirebaseAuth();
    if (!fbAuth) {
      loadDemoUsers();
      setIsLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(fbAuth, (fbUser) => {
      if (fbUser) {
        setUser({
          uid: fbUser.uid,
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Member',
          email: fbUser.email || '',
          provider: 'firebase',
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const fbAuth = getFirebaseAuth();

    if (fbAuth) {
      const cred = await signInWithEmailAndPassword(fbAuth, normalizedEmail, password);
      setUser({
        uid: cred.user.uid,
        name:
          cred.user.displayName || cred.user.email?.split('@')[0] || 'Member',
        email: cred.user.email || normalizedEmail,
        provider: 'firebase',
      });
      return;
    }

    // Clearly labelled Demo Authentication flow
    await new Promise((resolve) => setTimeout(resolve, 350));
    const users = loadDemoUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (!matched || matched.password !== password) {
      throw new Error(
        'Invalid email or password. Try the demo credentials or create a new account.'
      );
    }

    const sessionUser: AuthUser = {
      uid: matched.uid,
      name: matched.name,
      email: matched.email,
      provider: 'demo',
    };
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);
  }, []);

  const signup = useCallback(
    async (name: string, email: string, password: string) => {
      const cleanName = name.trim();
      const normalizedEmail = email.trim().toLowerCase();
      const fbAuth = getFirebaseAuth();

      if (fbAuth) {
        const cred = await createUserWithEmailAndPassword(
          fbAuth,
          normalizedEmail,
          password
        );
        await updateProfile(cred.user, { displayName: cleanName });
        setUser({
          uid: cred.user.uid,
          name: cleanName,
          email: normalizedEmail,
          provider: 'firebase',
        });
        return;
      }

      // Clearly labelled Demo Registration flow
      await new Promise((resolve) => setTimeout(resolve, 400));
      const users = loadDemoUsers();
      if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        throw new Error(
          'An account with this email already exists in the demo registry. Please sign in instead.'
        );
      }

      const newAccount: StoredDemoAccount = {
        uid: `demo-user-${Date.now()}`,
        name: cleanName,
        email: normalizedEmail,
        password,
      };
      const updatedUsers = [...users, newAccount];
      localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(updatedUsers));

      const sessionUser: AuthUser = {
        uid: newAccount.uid,
        name: newAccount.name,
        email: newAccount.email,
        provider: 'demo',
      };
      localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(sessionUser));
      setUser(sessionUser);
    },
    []
  );

  const logout = useCallback(async () => {
    const fbAuth = getFirebaseAuth();
    if (fbAuth) {
      await firebaseSignOut(fbAuth);
      setUser(null);
      return;
    }
    localStorage.removeItem(DEMO_SESSION_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        authMode: isFirebaseConfigured ? 'firebase' : 'demo',
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
