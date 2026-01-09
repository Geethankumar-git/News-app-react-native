// src/screens/news/CreateNewsScreen.tsx
import React, { useState } from 'react';
import { View, TextInput, Text, Alert } from 'react-native';
import AppButton from '../../components/AppButton';
import commonStyles from '../../styles/common';
import { api } from '../../services/api';
import Background from '../../Background';

const CreateNewsScreen = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const submitNews = async () => {
    if (!title || !description) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setLoading(true);

    try {
      const res = await api.post('/articles', {
        title,
        description,
        status: 'pending', // initially pending
      });

      Alert.alert('Success', 'News submitted successfully');
      setTitle('');
      setDescription('');
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Failed to submit news');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Background>
    <View style={commonStyles.container}>
      <Text style={commonStyles.title}>Create News</Text>

      <TextInput
        placeholder="News Title"
        style={commonStyles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Description"
        style={commonStyles.input}
        multiline
        value={description}
        onChangeText={setDescription}
      />

      <AppButton
        title="Publish News"
        onPress={submitNews}
        loading={loading}
      />
    </View>
    </Background>
  );
};

export default CreateNewsScreen;
