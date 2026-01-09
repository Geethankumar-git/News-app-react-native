// import { StyleSheet, Text, View, FlatList, ActivityIndicator, Image} from 'react-native';
// import React, { useEffect, useState } from 'react';

// interface NewsItem {
//   id: number;
//   name: string;
//   content: string;
//   image: string;
//   dateTime: string;
// }

// const App = () => {
//   const [news, setNews] = useState<NewsItem[]>([]);
//   const [loading, setLoading] = useState(true);

//   const BASE_URL = 'http://10.0.2.2:3001/';

//   useEffect(() => {
//     fetch(`${BASE_URL}news`)
//       .then(res => res.json())
//       .then(data => {
//         setNews(data.breakingNews);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.log(err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" />
//         <Text>Loading...</Text>
//       </View>
//     );
//   }

//   return (
//     <FlatList
//       data={news}
//       keyExtractor={item => item.id.toString()}
//       renderItem={({ item }) => (
//         <View style={styles.card}>
//           <Image
//             source={{ uri: BASE_URL + item.image }}
//             style={styles.image}
//           />
//           <Text style={styles.title}>{item.name}</Text>
//           <Text>{item.content}</Text>
//           <Text style={styles.time}>{item.dateTime}</Text>
//         </View>
//       )}
//     />
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: '#fff',
//     margin: 10,
//     borderRadius: 10,
//     elevation: 3,
//     padding: 10,
//   },
//   image: {
//     width: '100%',
//     height: 180,
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   time: {
//     fontSize: 12,
//     color: 'gray',
//   },
//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });


// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import LoginScreen from './src/screens/auth/LoginScreen';
// import BottomTabs from './src/navigation/BottomTabs';

// export type RootStackParamList = {
//   Login: undefined;
//   BottomTabs: undefined;
//   Register : undefined;
// };

// const Stack = createNativeStackNavigator<RootStackParamList>();

// const App = () => {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Login">
//         <Stack.Screen
//           name="Login"
//           component={LoginScreen}
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen
//           name="BottomTabs"
//           component={BottomTabs}
//           options={{ headerShown: false }}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };

// export default App;

import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import Background from './src/Background';




export type RootStackParamList = {
  Login: undefined;
  BottomTabs: undefined;
  Register : undefined;
  CreateNewsScreen : undefined;
  ApproveNewsScreen : undefined;
  Background : undefined;

};
export default function App() {
  return (
    <Background>
    <AuthProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>
    </Background>
  );
}
