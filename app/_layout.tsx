import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { createContext, useContext, useMemo, useState } from 'react';

type CartItem = { name: string; price: number; quantity: number };
type CartContextType = {
  items: CartItem[];
  add: (item: { name: string; price: number }) => void;
  remove: (name: string) => void;
  updateQuantity: (name: string, quantity: number) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart(){
  const ctx = useContext(CartContext);
  if(!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

function CartProvider({ children }: { children: React.ReactNode }){
  const [items, setItems] = useState<CartItem[]>([]);

  const api = useMemo<CartContextType>(() => ({
    items,
    add: ({ name, price }) => {
      setItems(prev => {
        const existing = prev.find(i => i.name === name);
        if (existing) {
          return prev.map(i => i.name === name ? { ...i, quantity: i.quantity + 1 } : i);
        }
        return [...prev, { name, price, quantity: 1 }];
      });
    },
    remove: (name) => setItems(prev => prev.filter(i => i.name !== name)),
    updateQuantity: (name, quantity) => setItems(prev => prev.map(i => i.name === name ? { ...i, quantity: Math.max(1, quantity) } : i)),
  }), [items]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export const unstable_settings = {
  anchor: 'auth',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <CartProvider>
        <Stack>
          <Stack.Screen name="auth" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
          <Stack.Screen name="account" options={{ headerShown: false  }} />
          <Stack.Screen name="notifications" options={{ headerShown: false  }} />
          <Stack.Screen name="payment" options={{ headerShown: false  }} />
          <Stack.Screen name="addresses" options={{ headerShown: false  }} />
          <Stack.Screen name="privacy" options={{ headerShown: false  }} />
          <Stack.Screen name="help" options={{ headerShown: false  }} />
        </Stack>
        <StatusBar style="auto" />
      </CartProvider>
    </ThemeProvider>
  );
}
