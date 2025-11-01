import React, {useState, useEffect} from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';

const SAMPLE = Array.from({length:10}).map((_,i)=>({
  id: `S${100+i}`,
  name: `Student ${i+1}`,
  present: false
}));

export default function AttendanceScreen() {
  const [list, setList] = useState(SAMPLE);
  const [locationText, setLocationText] = useState('unknown');

  useEffect(() => {
    (async () => {
      let perm = await Location.requestForegroundPermissionsAsync();
      if (perm.status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setLocationText(`${loc.coords.latitude.toFixed(4)}, ${loc.coords.longitude.toFixed(4)}`);
      } else {
        setLocationText('permission denied');
      }
    })();
  }, []);

  const toggle = (id) => {
    setList(l => l.map(item => item.id===id ? {...item, present: !item.present} : item));
  };

  const save = async () => {
    const date = new Date().toISOString();
    const recordsRaw = await AsyncStorage.getItem('attendanceRecords');
    const records = recordsRaw ? JSON.parse(recordsRaw) : [];
    records.push({ date, location: locationText, students: list });
    await AsyncStorage.setItem('attendanceRecords', JSON.stringify(records));
    Alert.alert('Saved','Attendance saved successfully');
  };

  return (
    <View style={{flex:1, padding:16}}>
      <Text style={{marginBottom:8}}>Location: {locationText}</Text>
      <FlatList
        data={list}
        keyExtractor={i=>i.id}
        renderItem={({item})=>(
          <View style={styles.row}>
            <Text>{item.name} ({item.id})</Text>
            <TouchableOpacity style={[styles.badge, item.present ? styles.present : styles.absent]} onPress={()=>toggle(item.id)}>
              <Text style={{color:'#fff'}}>{item.present ? 'Present' : 'Absent'}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <View style={{height:12}} />
      <Button title="Save Attendance (with GPS & timestamp)" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection:'row', justifyContent:'space-between', padding:12, borderBottomWidth:1, borderColor:'#eee' },
  badge: { padding:8, borderRadius:6 },
  present: { backgroundColor:'green' },
  absent: { backgroundColor:'gray' }
});
