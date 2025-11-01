import React, {useState, useEffect} from 'react';
import { View, Text, TextInput, Button, FlatList, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [reminder, setReminder] = useState('');

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem('notes');
      if (raw) setNotes(JSON.parse(raw));
    })();
  }, []);

  const addNote = async () => {
    if (!text) { Alert.alert('Validation','Enter note text'); return; }
    const n = { id: Date.now().toString(), text, reminder, date: new Date().toISOString() };
    const updated = [n, ...notes];
    setNotes(updated);
    await AsyncStorage.setItem('notes', JSON.stringify(updated));
    setText(''); setReminder('');
    Alert.alert('Saved','Note saved.');
  };

  return (
    <View style={{flex:1, padding:16}}>
      <Text style={{fontSize:18}}>Add Study Note / Task</Text>
      <TextInput placeholder="Note text" value={text} onChangeText={setText} style={styles.input} multiline />
      <TextInput placeholder="Reminder date (YYYY-MM-DD) - optional" value={reminder} onChangeText={setReminder} style={styles.input} />
      <Button title="Save Note" onPress={addNote} />
      <View style={{height:12}} />
      <Text style={{fontSize:16}}>Your Notes</Text>
      <FlatList data={notes} keyExtractor={i=>i.id} renderItem={({item})=>(
        <View style={styles.card}>
          <Text>{item.text}</Text>
          <Text style={{fontSize:12, color:'#555'}}>Reminder: {item.reminder || '—'}</Text>
          <Text style={{fontSize:12, color:'#555'}}>Saved: {new Date(item.date).toLocaleString()}</Text>
        </View>
      )} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth:1, borderColor:'#ccc', padding:8, borderRadius:6, marginBottom:8 },
  card: { padding:10, borderWidth:1, borderColor:'#eee', marginTop:8, borderRadius:6 }
});
