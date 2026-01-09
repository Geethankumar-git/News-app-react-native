// import React, { useState, useContext } from 'react';
// import { View, Text, TextInput, Alert } from 'react-native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';

// import AppButton from '../../components/AppButton';
// import commonStyles from '../../styles/common';
// import { RootStackParamList } from '../../../App';
// import { api } from '../../services/api';
// import { AuthContext } from '../../context/AuthContext';

// type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

// const LoginScreen: React.FC<Props> = ({ navigation }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const authContext = useContext(AuthContext);


//   // const handleLogin = async () => {
//   //   if (!email || !password) {
//   //     Alert.alert('Error', 'Email & Password required');
//   //     return;
//   //   }

//   //   if (!authContext) return;

//   //   try {
//   //     setLoading(true);

//   //     const res = await api.post('/login', {
//   //       email,
//   //       password,
//   //     });

//   //     //  save user + token in context
//   //     await authContext.login(res.data);


//   //     //  go to main app (Tabs)
//   //     navigation.replace('Dashboard');

//   //   } catch (error: any) {
//   //     Alert.alert(
//   //       'Login Failed',
//   //       error.response?.data?.message || 'Invalid credentials'
//   //     );
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };


//   const handleLogin = async () => {
//   console.log('👉 Login button clicked');

//   if (!email || !password) {
//     Alert.alert('Error', 'Email & Password required');
//     return;
//   }

//   if (!authContext) return;

//   try {
//     setLoading(true);

//     console.log('request', { email, password });

//     // const res = await api.post('/login', {
//     //   email,
//     //   password,
//     // });

//     // console.log('success', res.data);
//     const res = await api.post('/login', payload);

//     // setUser(res.data.user); // MUST be response user

//      console.log('LOGIN USER 👉', res.data.user);



//     await authContext.login(res.data);

//     console.log('✅ User saved in context');

//     // navigation.replace('BottomTabs');

//   } catch (error: any) {
//     console.log('❌ Login API error:', error.response?.data);

//     Alert.alert(
//       'Login Failed',
//       error.response?.data?.message || 'Invalid credentials'
//     );
//   } finally {
//     setLoading(false);
//   }
// };



//   return (
//     <View style={commonStyles.container}>
//       <Text style={commonStyles.title}>Login</Text>

//       <TextInput
//         placeholder="Email"
//         style={commonStyles.input}
//         value={email}
//         onChangeText={setEmail}
//         autoCapitalize="none"
//       />

//       <TextInput
//         placeholder="Password"
//         style={commonStyles.input}
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//       />

//       <AppButton title="Login" onPress={handleLogin} loading={loading} />

//     </View>
//   );
// };

// export default LoginScreen;


import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Alert, TouchableOpacity } from 'react-native';
import AppButton from '../../components/AppButton';
import commonStyles from '../../styles/common';
import { api } from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import Background from '../../Background';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const { login } = useContext(AuthContext);
  const navigation = useNavigation<any>();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!identifier || !password) {
      Alert.alert('Error', 'Enter email/phone and password');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/login', {
        identifier,
        password,
      });

      const user = res.data.user;
      login(user); // navigation AuthContext la handle aagum

    } catch (err: any) {
      Alert.alert(
        'Login Failed',
        err.response?.data?.message || 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Background>
      <View style={commonStyles.container}>
        <Text style={commonStyles.title}>Login</Text>

        <TextInput
          placeholder="Email or Phone"
          style={commonStyles.input}
          value={identifier}
          onChangeText={setIdentifier}
        />

        <TextInput
          placeholder="Password"
          style={commonStyles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Login Button */}
        <AppButton
          title="Login"
          onPress={handleLogin}
          loading={loading}
        />

        {/* Register Message */}
        <View style={{ marginTop: 20, flexDirection: 'row', justifyContent: 'center' }}>
          <Text style={{ fontWeight:'900'}}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={{ color: 'blue', fontWeight: 'bold' }}>
              Create a new account
            </Text>
          </TouchableOpacity>
        </View>


      </View>
    </Background>
  );
};

export default LoginScreen;
