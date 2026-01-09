import { FlatList, Text } from 'react-native';
import { useEffect, useState } from 'react';
import { api } from '../../services/api';

interface User{
  id : number;
  name : string;
  role : string;
}

export default function AdminDashboardScreen() {
   const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    api.get('/users').then(res => setUsers(res.data));
  }, []);

  return (
    <FlatList
      data={users}
      keyExtractor={i => i.id.toString()}
      renderItem={({ item }) => (
        <Text>{item.name} - {item.role}</Text>
      )}
    />
  );
}
