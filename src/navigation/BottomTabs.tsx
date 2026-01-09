// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { useContext } from 'react';
// import DashboardScreen from '../screens/dashboard/DashboardScreen';
// import CreateNewsScreen from '../screens/reporter/CreateNewsScreen';
// import ApproveNewsScreen from '../screens/editor/ApproveNewsScreen';
// import ProfileScreen from '../screens/profile/ProfileScreen';
// import { AuthContext } from '../context/AuthContext';

// const Tab = createBottomTabNavigator();

// export default function BottomTabs() {
//   const authContext = useContext(AuthContext);

//   if (!authContext) {
//     return null;
//   }

//   const { user } = authContext;

//   return (
//     <Tab.Navigator>
//       <Tab.Screen name="Dashboard" component={DashboardScreen} />
//       {user?.role === 'reporter' && (
//         <Tab.Screen name="CreateNews" component={CreateNewsScreen} />
//       )}

//       {user?.role === 'editor' && (
//         <Tab.Screen name="ApproveNews" component={ApproveNewsScreen} />
//       )}


//       <Tab.Screen name="Profile" component={ProfileScreen} />
//     </Tab.Navigator>
//   );
// }


import React, { useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AuthContext } from '../context/AuthContext';
import Ionicons from 'react-native-vector-icons/Ionicons'; // 👈 Icon import

import DashboardScreen from '../screens/dashboard/DashboardScreen';
import ApproveNewsScreen from '../screens/editor/ApproveNewsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import CreateNewsScreen from '../screens/reporter/CreateNewsScreen';

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  const { user } = useContext(AuthContext);

  console.log('👤 USER ROLE:', user?.role);

  return (
    
      <Tab.Navigator 
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#007bff', // Active-ah irukura icon color
          tabBarInactiveTintColor: 'gray',   // Inactive icon color
          tabBarStyle: { height: 60, paddingBottom: 10 }, // Tab height konjam correct panna
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Dashboard') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Reporter') {
              iconName = focused ? 'add-circle' : 'add-circle-outline';
            } else if (route.name === 'Approve') {
              iconName = focused ? 'checkmark-done-circle' : 'checkmark-done-circle-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            }

            // Icons-ah thiruppi anuppuvom
            return <Ionicons name={iconName || 'help'} size={size} color={color} />;
          },
        })}
      >
        
        <Tab.Screen name="Dashboard" component={DashboardScreen} />

        {/* Role based tabs */}
        {user?.role === 'reporter' && (
          <Tab.Screen name="Reporter" component={CreateNewsScreen} />
        )}

        {user?.role === 'editor' && (
          <Tab.Screen name="Approve" component={ApproveNewsScreen} />
        )}

        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
   
  );
};

export default BottomTabs;