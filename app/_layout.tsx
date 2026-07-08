import React, { createContext, useState, useContext } from 'react';
import { Stack } from 'expo-router';

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  usersTable: User[];
  setUsersTable: (users: User[]) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}

export default function RootLayout() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [usersTable, setUsersTable] = useState<User[]>([]);

  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser, usersTable, setUsersTable }}>
      <Stack screenOptions={{ headerShown: false }}>
        {!currentUser ? (
          <Stack.Screen name="auth/login" options={{ title: 'Login', presentation: 'card' }} />
        ) : (
          <>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="auth/register" options={{ title: 'Register', presentation: 'card' }} />
          </>
        )}
      </Stack>
    </AuthContext.Provider>
  );
}