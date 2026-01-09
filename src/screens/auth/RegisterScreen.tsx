import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { api } from '../../services/api';
import commonStyles from '../../styles/common';
import { RootStackParamList } from '../../../App';
import Background from '../../Background';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const register = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    try {
      setLoading(true);

      await api.post('/register', {
        name,
        email,
        password,
        role: 'user',
      });

      Alert.alert('Success', 'Registration successful', [
        {
          text: 'OK',
          onPress: () => navigation.replace('Login'),
        },
      ]);
    } catch (error: any) {
      Alert.alert(
        'Register Failed',
        error.response?.data?.message || 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Background>
    <View style={commonStyles.container}>
      <Text style={commonStyles.title}>Create Account</Text>

      <TextInput
        placeholder="Name"
        style={commonStyles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        style={commonStyles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Password"
        style={commonStyles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Register Button */}
      <TouchableOpacity
        style={commonStyles.button}
        onPress={register}
        disabled={loading}
      >
        <Text style={commonStyles.buttonText}>
          {loading ? 'Registering...' : 'Register'}
        </Text>
      </TouchableOpacity>

      {/* Login link */}
      <View style={{ marginTop: 20, alignItems: 'center' }}>
        <Text>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.replace('Login')}>
          <Text style={{ color: 'blue', fontWeight: 'bold', marginTop: 5 }}>
            Login
          </Text>
        </TouchableOpacity>
      </View>
    </View>
    </Background>
  );
};

export default RegisterScreen;
