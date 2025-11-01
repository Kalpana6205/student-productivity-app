import React, {useEffect, useState} from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Dashboard({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem('currentUser');
      setUser(raw ? JSON.parse(raw) : null);
    })();
  }, []);

  const logout = async () => {
    await AsyncStorage.removeItem('currentUser');
    navigation.replace('Login');
  };

  if (!user) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, {user.fullName}</Text>
      <Text>Role: {user.role}</Text>
      <View style={{height:12}} />
      <Button title="Mark Attendance" onPress={() => navigation.navigate('Attendance')} />
      <View style={{height:8}} />
      <Button title="Assignments" onPress={() => navigation.navigate('Assignments')} />
      <View style={{height:8}} />
      <Button title="Study Notes / Tasks" onPress={() => navigation.navigate('Notes')} />
      <View style={{height:8}} />
      <Button title="Performance Reports" onPress={() => navigation.navigate('Reports')} />
      <View style={{height:20}} />
      <Button title="Logout" onPress={logout} color="#b00" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, justifyContent:'center' },
  title: { fontSize:22, marginBottom:8 }
});
