import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const createScreen = (title: string) => () => <View style={s.page}><Text style={s.h}>{title}</Text></View>;

export const SplashScreen = createScreen('Splash');
export const OnboardingScreen = createScreen('Onboarding');
export const LoginScreen = createScreen('Login / Register');
export const HomeScreen = createScreen('Home (Nearby Shops)');
export const ShopDetailScreen = createScreen('Shop Detail');
export const CartScreen = createScreen('Cart');
export const CheckoutScreen = createScreen('Checkout');
export const OrderTrackingScreen = createScreen('Order Tracking (Live Map)');
export const ProfileScreen = createScreen('Profile');
export const WalletScreen = createScreen('Wallet');
export const OrderHistoryScreen = createScreen('Order History');

const s = StyleSheet.create({ page: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }, h: { fontSize: 22, fontWeight: '700' } });
