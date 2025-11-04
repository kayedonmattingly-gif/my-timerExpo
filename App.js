import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  Switch,
} from 'react-native';

export default function App() {
  const systemScheme = useColorScheme(); // 'light' or 'dark'
  const [isDarkMode, setIsDarkMode] = useState(systemScheme === 'dark');

  const [minutes, setMinutes] = useState('10');
  const [seconds, setSeconds] = useState('30');
  const [timeLeft, setTimeLeft] = useState(630);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = (totalSeconds) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleStart = () => {
    const total = parseInt(minutes) * 60 + parseInt(seconds);
    setTimeLeft(total);
    setIsRunning(true);
  };

  const handlePause = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setTimeLeft(parseInt(minutes) * 60 + parseInt(seconds));
  };

  const theme = isDarkMode ? darkStyles : lightStyles;

  return (
    <View style={theme.container}>
      <View style={theme.toggleRow}>
        <Text style={theme.toggleLabel}>Dark Mode</Text>
        <Switch
          value={isDarkMode}
          onValueChange={setIsDarkMode}
        />
      </View>

      <Text style={theme.header}>🕒 Beautiful Timer</Text>

      <View style={theme.inputRow}>
        <View style={theme.inputGroup}>
          <Text style={theme.label}>Min</Text>
          <TextInput
            style={theme.input}
            keyboardType="numeric"
            value={minutes}
            onChangeText={setMinutes}
          />
        </View>
        <View style={theme.inputGroup}>
          <Text style={theme.label}>Sec</Text>
          <TextInput
            style={theme.input}
            keyboardType="numeric"
            value={seconds}
            onChangeText={setSeconds}
          />
        </View>
      </View>

      <View style={theme.timerCircle}>
        <Text style={theme.timerText}>{formatTime(timeLeft)}</Text>
      </View>

      <View style={theme.buttonRow}>
        <TouchableOpacity style={theme.button} onPress={handlePause}>
          <Text style={theme.buttonText}>Pause</Text>
        </TouchableOpacity>
        <TouchableOpacity style={theme.button} onPress={handleReset}>
          <Text style={theme.buttonText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={theme.startButton} onPress={handleStart}>
        <Text style={theme.startText}>Start</Text>
      </TouchableOpacity>

      <Text style={theme.instructions}>
        Adjust the inputs and tap Start to see it in action!
      </Text>
    </View>
  );
}

const baseStyles = {
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  toggleLabel: {
    fontSize: 16,
    marginRight: 10,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  inputGroup: {
    marginHorizontal: 10,
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    width: 60,
    height: 40,
    textAlign: 'center',
    fontSize: 18,
    borderRadius: 8,
    borderWidth: 1,
  },
  timerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 30,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  button: {
    padding: 10,
    marginHorizontal: 10,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 18,
  },
  startButton: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  startText: {
    fontSize: 20,
  },
  instructions: {
    fontSize: 14,
    textAlign: 'center',
  },
};

const lightStyles = StyleSheet.create({
  ...baseStyles,
  container: {
    ...baseStyles.container,
    backgroundColor: '#fff',
  },
  toggleLabel: {
    ...baseStyles.toggleLabel,
    color: '#000',
  },
  header: {
    ...baseStyles.header,
    color: '#000',
  },
  label: {
    ...baseStyles.label,
    color: '#000',
  },
  input: {
    ...baseStyles.input,
    borderColor: '#ccc',
    color: '#000',
    backgroundColor: '#f9f9f9',
  },
  timerCircle: {
    ...baseStyles.timerCircle,
    borderColor: '#4CAF50',
  },
  timerText: {
    ...baseStyles.timerText,
    color: '#000',
  },
  button: {
    ...baseStyles.button,
    backgroundColor: '#f44336',
  },
  buttonText: {
    ...baseStyles.buttonText,
    color: '#fff',
  },
  startButton: {
    ...baseStyles.startButton,
    backgroundColor: '#2196F3',
  },
  startText: {
    ...baseStyles.startText,
    color: '#fff',
  },
  instructions: {
    ...baseStyles.instructions,
    color: '#666',
  },
});

const darkStyles = StyleSheet.create({
  ...baseStyles,
  container: {
    ...baseStyles.container,
    backgroundColor: '#121212',
  },
  toggleLabel: {
    ...baseStyles.toggleLabel,
    color: '#fff',
  },
  header: {
    ...baseStyles.header,
    color: '#fff',
  },
  label: {
    ...baseStyles.label,
    color: '#fff',
  },
  input: {
    ...baseStyles.input,
    borderColor: '#555',
    color: '#fff',
    backgroundColor: '#333',
  },
  timerCircle: {
    ...baseStyles.timerCircle,
    borderColor: '#BB86FC',
  },
  timerText: {
    ...baseStyles.timerText,
    color: '#fff',
  },
  button: {
    ...baseStyles.button,
    backgroundColor: '#CF6679',
  },
  buttonText: {
    ...baseStyles.buttonText,
    color: '#000',
  },
  startButton: {
    ...baseStyles.startButton,
    backgroundColor: '#03DAC6',
  },
  startText: {
    ...baseStyles.startText,
    color: '#000',
  },
  instructions: {
    ...baseStyles.instructions,
    color: '#aaa',
  },
});
