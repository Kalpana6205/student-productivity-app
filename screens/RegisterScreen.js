import React, {useState} from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [roll, setRoll] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [role, setRole] = useState('Student');

  const register = async () => {
    if (!fullName || !email || !password || !confirm) {
      Alert.alert('Validation', 'Please fill required fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Validation', 'Passwords do not match.');
      return;
    }
    const usersRaw = await AsyncStorage.getItem('users');
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    if (users.find(u=>u.email===email)) {
      Alert.alert('Error','Email already registered.');
      return;
    }
    const newUser = { fullName, email, phone, roll, password, role };
    users.push(newUser);
    await AsyncStorage.setItem('users', JSON.stringify(users));
    Alert.alert('Success','Registration successful');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <TextInput placeholder="Full Name" style={styles.input} value={fullName} onChangeText={setFullName}/>
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none"/>
      <TextInput placeholder="Phone" style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad"/>
      <TextInput placeholder="Roll Number (students)" style={styles.input} value={roll} onChangeText={setRoll}/>
      <TextInput placeholder="Password" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry/>
      <TextInput placeholder="Confirm Password" style={styles.input} value={confirm} onChangeText={setConfirm} secureTextEntry/>
      <View style={{flexDirection:'row', marginBottom:12}}>
        <Button title="Student" onPress={()=>setRole('Student')} color={role==='Student' ? undefined : '#999'} />
        <View style={{width:12}} />
        <Button title="Teacher" onPress={()=>setRole('Teacher')} color={role==='Teacher' ? undefined : '#999'} />
      </View>
      <Button title="Register" onPress={register} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, justifyContent:'center' },
  title: { fontSize:24, marginBottom:12, textAlign:'center' },
  input: { borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:10, borderRadius:6 }
});
