import React, {useEffect, useState} from 'react';
import { View, Text, TextInput, Button, FlatList, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AssignmentsScreen() {
  const [assignments, setAssignments] = useState([]);
  const [submission, setSubmission] = useState('');

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem('assignments');
      if (raw) setAssignments(JSON.parse(raw));
      else {
        const sample = [{id:'A1', title:'Task 1 - Explain computer networking', due:'', description:'Write 200+ words about computer networking.'}];
        setAssignments(sample);
        await AsyncStorage.setItem('assignments', JSON.stringify(sample));
      }
    })();
  }, []);

  const submit = async (id) => {
    if (!submission || submission.length < 20) {
      Alert.alert('Validation','Please type at least 20 characters.');
      return;
    }
    const subsRaw = await AsyncStorage.getItem('submissions');
    const subs = subsRaw ? JSON.parse(subsRaw) : [];
    subs.push({ assignmentId:id, text:submission, date: new Date().toISOString() });
    await AsyncStorage.setItem('submissions', JSON.stringify(subs));
    Alert.alert('Success','Submitted successfully');
    setSubmission('');
  };

  return (
    <View style={{flex:1, padding:16}}>
      <Text style={{fontSize:18, marginBottom:8}}>Assignments</Text>
      <FlatList
        data={assignments}
        keyExtractor={i=>i.id}
        renderItem={({item})=>(
          <View style={styles.card}>
            <Text style={{fontWeight:'bold'}}>{item.title}</Text>
            <Text>{item.description}</Text>
            <TextInput placeholder="Type your answer here..." value={submission} onChangeText={setSubmission} multiline style={styles.input} />
            <Button title="Submit" onPress={() => submit(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding:12, borderWidth:1, borderColor:'#ddd', borderRadius:8, marginBottom:12 },
  input: { minHeight:80, borderWidth:1, borderColor:'#ccc', marginVertical:8, padding:8, borderRadius:6 }
});
