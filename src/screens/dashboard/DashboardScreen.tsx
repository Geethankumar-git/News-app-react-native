import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import commonStyles from '../../styles/common';
import NewsCard from '../../components/NewsCard';
import {api} from '../../services/api';
import { AxiosResponse } from 'axios';
import Background  from '../../Background';

/* 🔹 Article type */
interface Article {
  id: number;
  title: string;
  approved: boolean;
  [key: string]: any;
}

const DashboardScreen = () => {
  const [news, setNews] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  /* 🔹 Fetch approved news */
  const fetchNews = async () => {
    try {
      setLoading(true);
      const res: AxiosResponse<Article[]> = await api.get(
        '/articles?approved=true'
      );
      setNews(res.data);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  if (loading) {
    return (
      <View style={commonStyles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Background>    
      <View style={commonStyles.container}>
      <Text style={commonStyles.title}>Latest News</Text>

      <FlatList
        data={news}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <NewsCard item={item} />}
        ListEmptyComponent={
          <Text>No news available</Text>
        }
      />
    </View>
    </Background>
 
  );
};

export default DashboardScreen;
