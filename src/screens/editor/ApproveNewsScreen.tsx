import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Alert} from 'react-native';
import AppButton from '../../components/AppButton';
import commonStyles from '../../styles/common';
import { api } from '../../services/api';
import Background from '../../Background';

interface NewsItem {
  id: number;
  title: string;
  approved: boolean;
}

const ApproveNewsScreen = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loadingId, setLoadingId] = useState<number | null>(null);

  // 🔹 Screen load aagum pothu call aagum
  useEffect(() => {
    fetchPendingNews();
  }, []);

  // 🔹 Pending news fetch
  const fetchPendingNews = async () => {
    try {
      const res = await api.get('/articles?approved=false');
      setNews(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // 🔹 Approve function
  const approveNews = async (id: number) => {
    setLoadingId(id);
    try {
      await api.patch(`/articles/${id}`, {
        approved: true,
      });

      Alert.alert('Success', 'News approved successfully');

      // 🔄 Refresh list
      fetchPendingNews();
    } catch {
      Alert.alert('Error', 'Failed to approve news');
    } finally {
      setLoadingId(null);
    }
  };

  // 🔹 EACH ITEM UI — 👉 INTHA IDAM-LA NEENGA KETTA CODE IRUKKU
  const renderItem = ({ item }: { item: NewsItem }) => (
    <View style={commonStyles.card}>
      <Text style={commonStyles.title}>{item.title}</Text>

      {/* 👇 INTHA IDAM-LA AppButton paste pannirukkom */}
      <AppButton
        title={item.approved ? 'Approved' : 'Approve'}
        onPress={() => approveNews(item.id)}
        disabled={item.approved}
        loading={loadingId === item.id}
      />
    </View>
  );

  return (
    <Background>
          <View style={commonStyles.container}>
      <Text style={commonStyles.title}>Approve News</Text>

      <FlatList
        data={news}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text>No pending news</Text>
        }
      />
    </View>
    </Background>

  );
};

export default ApproveNewsScreen;
