import { View, Text } from 'react-native';
import commonStyles from '../styles/common';
import { News} from '../types';


interface props{
  item: News;
}

export default function NewsCard({ item } : props) {
  return (
    <View>
      <View style={{ padding: 10, borderBottomWidth: 1 }}>
        <Text style={{ fontSize: 16 }}>{item.title}</Text>
      </View>
      <View style={commonStyles.card}>
        <Text>{item.title}</Text>
      </View>
    </View>
  );
}
