import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Background from '../../Background';

const ProfileScreen = () => {
  const { user, logout } = useContext(AuthContext);

  const renderOption = (icon: string, title: string, onPress: () => void, color: string = '#333') => (
    <TouchableOpacity style={styles.optionItem} onPress={onPress}>
      <View style={styles.optionLeft}>
        <Ionicons name={icon} size={22} color={color} />
        <Text style={[styles.optionText, { color }]}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    </TouchableOpacity>
  );

  return (
    <Background>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* 1. Header Section: User Avatar & Basic Info */}
        <View style={styles.headerCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'email@example.com'}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>{user?.role?.toUpperCase()}</Text>
          </View>
        </View>

        {/* 2. Additional Options Section */}
        <View style={styles.optionsCard}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          
          {renderOption('person-outline', 'Edit Profile', () => Alert.alert('Coming Soon', 'Profile edit features are coming soon.'))}
          
          {/* Role Based Option: Reporter-ku mattum "My Articles" kaatum */}
          {user?.role === 'reporter' && 
            renderOption('newspaper-outline', 'My News Articles', () => {})}

          {/* Role Based Option: Editor-ku mattum "Pending List" kaatum */}
          {user?.role === 'editor' && 
            renderOption('time-outline', 'Pending Approvals', () => {})}

          {renderOption('notifications-outline', 'Notifications', () => {})}
          {renderOption('shield-checkmark-outline', 'Privacy Policy', () => {})}
          {renderOption('help-circle-outline', 'Help & Support', () => {})}
        </View>

        {/* 3. Logout Section */}
        <View style={styles.logoutCard}>
          {renderOption('log-out-outline', 'Logout Account', logout, '#FF3B30')}
        </View>

        <Text style={styles.versionText}>Version 1.0.0</Text>
      </ScrollView>
    </Background>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  headerCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 5,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  roleBadge: {
    backgroundColor: '#e1f0ff',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
  },
  roleBadgeText: {
    color: '#007bff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  optionsCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#999',
    marginBottom: 15,
    marginLeft: 5,
    textTransform: 'uppercase',
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 16,
    marginLeft: 15,
    fontWeight: '500',
  },
  logoutCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  versionText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#eee',
    fontSize: 12,
  },
});

export default ProfileScreen;