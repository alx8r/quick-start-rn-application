import React, { FC } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';

const LeaderboardLayout: FC = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => {}}>
        <View style={styles.item}>
          <Text>Leaderboard</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default LeaderboardLayout;
