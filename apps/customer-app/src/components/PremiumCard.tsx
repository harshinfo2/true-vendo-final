import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

export const PremiumCard = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <View style={styles.card}><Text style={styles.title}>{title}</Text><Text>{subtitle}</Text></View>
);
const styles = StyleSheet.create({ card:{backgroundColor:'#fff',borderRadius:theme.radius,padding:16,marginBottom:12,...theme.shadow}, title:{fontSize:16,fontWeight:'700',marginBottom:6,color:theme.colors.text} });
