import React, {useEffect, useState} from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ReportsScreen() {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    (async () => {
      const a = await AsyncStorage.getItem('attendanceRecords');
      const s = await AsyncStorage.getItem('submissions');
      setAttendanceRecords(a ? JSON.parse(a) : []);
      setSubmissions(s ? JSON.parse(s) : []);
    })();
  }, []);

  const calcAttendance = () => {
    if (!attendanceRecords.length) return 'No data';
    const last = attendanceRecords[attendanceRecords.length-1];
    const total = last.students.length;
    const present = last.students.filter(x=>x.present).length;
    return `${present}/${total} present on ${new Date(last.date).toLocaleDateString()}`;
  };

  return (
    <View style={{flex:1, padding:16}}>
      <Text style={{fontSize:18}}>Performance Reports</Text>
      <View style={{marginVertical:12}}>
        <Text style={{fontWeight:'bold'}}>Last Attendance</Text>
        <Text>{calcAttendance()}</Text>
      </View>
      <View style={{marginVertical:12}}>
        <Text style={{fontWeight:'bold'}}>Submissions Count</Text>
        <Text>{submissions.length} submissions</Text>
      </View>
      <Button title="Download Report (placeholder)" onPress={() => alert('Feature: Export to PDF - implement on backend or use a library.')} />
      <FlatList data={attendanceRecords} keyExtractor={(_,i)=>i.toString()} renderItem={({item})=>(
        <View style={{padding:8, borderBottomWidth:1, borderColor:'#eee'}}>
          <Text>{new Date(item.date).toLocaleString()}</Text>
          <Text>Location: {item.location}</Text>
        </View>
      )} />
    </View>
  );
}
