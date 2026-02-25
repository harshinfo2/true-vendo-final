import React from 'react';
import { ScrollView, Text, Switch, View, StyleSheet } from 'react-native';

export const RiderApp = () => {
  const [online, setOnline] = React.useState(false);
  return <ScrollView style={s.page}><Text style={s.h}>Rider Console</Text><View style={s.card}><Text>Go Online/Offline</Text><Switch value={online} onValueChange={setOnline} /></View>{['Available Orders','Map Navigation','Order Status Update','Earnings'].map(x=><View key={x} style={s.card}><Text>{x}</Text></View>)}</ScrollView>;
};
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff',padding:16},h:{fontSize:24,fontWeight:'800',marginBottom:12},card:{backgroundColor:'#fff',borderRadius:16,padding:16,marginBottom:12,shadowColor:'#000',shadowOpacity:.08,shadowRadius:10,elevation:4}})
