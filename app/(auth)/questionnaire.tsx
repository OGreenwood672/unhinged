
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, Button, Alert } from 'react-native';

export default function QuestionnaireScreen() {
  const router = useRouter();
  const [doorColor, setDoorColor] = useState('');
  const [doorMaterial, setDoorMaterial] = useState('');
  const [doorFeatures, setDoorFeatures] = useState('');

  const handleSubmit = () => {
    // Here you would typically save the user's answers
    Alert.alert('Thank you!', 'Your door has been registered.', [
      { text: 'OK', onPress: () => router.replace('/(tabs)/explore') },
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Tell us about your door</ThemedText>
      <TextInput
        style={styles.input}
        placeholder="What color is your door?"
        value={doorColor}
        onChangeText={setDoorColor}
      />
      <TextInput
        style={styles.input}
        placeholder="What material is your door made of?"
        value={doorMaterial}
        onChangeText={setDoorMaterial}
      />
      <TextInput
        style={styles.input}
        placeholder="Does it have any special features (e.g., a knocker, a window)?"
        value={doorFeatures}
        onChangeText={setDoorFeatures}
      />
      <Button title="Submit" onPress={handleSubmit} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: '100%',
  },
});
