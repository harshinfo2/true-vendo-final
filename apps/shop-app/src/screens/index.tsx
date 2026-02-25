import React from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
export const ShopApp = () => <ScrollView style={s.page}><Text style={s.h}>Shop Dashboard</Text>{['Add Product','Manage Inventory','Incoming Orders','Earnings','Withdrawal Request','Profile'].map(x=><View key={x} style={s.card}><Text>{x}</Text></View>)}</ScrollView>;
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff',padding:16},h:{fontSize:24,fontWeight:'800',marginBottom:12},card:{backgroundColor:'#fff',borderRadius:16,padding:16,marginBottom:12,shadowColor:'#000',shadowOpacity:.08,shadowRadius:10,elevation:4}})
