import React, {useState, useEffect} from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student');

  useEffect(() => {
    // If no users exist, create a sample teacher and student
    (async () => {
      const users = await AsyncStorage.getItem('users');
      if (!users) {
        const sample = [
          { fullName: 'Student One', email: 'student1@example.com', phone: '9999999999', roll: 'S001', password: 'pass123', role: 'Student' },
          { fullName: 'Teacher One', email: 'teacher1@example.com', phone: '8888888888', password: 'teach123', role: 'Teacher' }
        ];
        await AsyncStorage.setItem('users', JSON.stringify(sample));
      }
    })();
  }, []);

  const login = async () => {
    const usersRaw = await AsyncStorage.getItem('users');
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    const user = users.find(u => u.email === email && u.password === password && u.role === role);
    if (user) {
      await AsyncStorage.setItem('currentUser', JSON.stringify(user));
      navigation.replace('Dashboard');
    } else {
      Alert.alert('Login failed', 'Incorrect credentials or role. Please register or try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none"/>
      <TextInput placeholder="Password" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />
      <View style={{flexDirection:'row', marginBottom:12}}>
        <Button title="Student" onPress={() => setRole('Student')} color={role === 'Student' ? undefined : '#999'} />
        <View style={{width:12}} />
        <Button title="Teacher" onPress={() => setRole('Teacher')} color={role === 'Teacher' ? undefined : '#999'} />
      </View>
      <Button title="Login" onPress={login} />
      <View style={{height:12}} />
      <Button title="Register" onPress={() => navigation.navigate('Register')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, justifyContent:'center' },
  title: { fontSize:28, marginBottom:20, textAlign:'center' },
  input: { borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:10, borderRadius:6 }
});
