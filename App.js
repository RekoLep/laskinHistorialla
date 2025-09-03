import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, ScrollView } from 'react-native';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  const [historyNum1, setHistoryNum1] = useState([]);
  const [historyNum2, setHistoryNum2] = useState([]);
  const [historyOp, setHistoryOp] = useState([]);
  const [historyResult, setHistoryResult] = useState([]);

  const addNumbers = () => {
    const sum = parseFloat(num1) + parseFloat(num2);
    setResult(sum);
    setHistoryNum1([...historyNum1, num1]);
    setHistoryNum2([...historyNum2, num2]);
    setHistoryOp([...historyOp, '+']);
    setHistoryResult([...historyResult, sum]);
  };

  const subtractNumbers = () => {
    const diff = parseFloat(num1) - parseFloat(num2);
    setResult(diff);
    setHistoryNum1([...historyNum1, num1]);
    setHistoryNum2([...historyNum2, num2]);
    setHistoryOp([...historyOp, '-']);
    setHistoryResult([...historyResult, diff]);
  };

  return (
    <View style={styles.container}>
      {result !== null && (
        <Text style={styles.result}>Result: {result}</Text>
      )}

      <TextInput
        placeholder="Enter first number"
        value={num1}
        onChangeText={text => setNum1(text)}
        keyboardType="numeric"
        style={styles.input}
      />
      <TextInput
        placeholder="Enter second number"
        value={num2}
        onChangeText={text => setNum2(text)}
        keyboardType="numeric"
        style={styles.input}
      />

      <View style={styles.buttonContainer}>
        <Button title="+" onPress={addNumbers} />
        <Button title="-" onPress={subtractNumbers} />
      </View>

      <View style={styles.historyContainer}>
        <Text style={styles.historyTitle}>History:</Text>
        <ScrollView>
          {historyNum1.map((n1, index) => (
            <Text key={index} style={styles.historyItem}>
              {n1} {historyOp[index]} {historyNum2[index]} = {historyResult[index]}
            </Text>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  input: {
    width: '80%',
    marginBottom: 15,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '50%',
    marginBottom: 20,
  },
  result: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  historyContainer: {
    marginTop: 20,
    width: '80%',
    maxHeight: 200,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  historyItem: {
    fontSize: 16,
    marginVertical: 2,
  },
});
