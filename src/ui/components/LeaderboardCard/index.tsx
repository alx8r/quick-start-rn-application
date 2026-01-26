import React, { FC } from 'react';
import { Image, Text, View } from 'react-native';
import { LeaderboardType } from 'common/types';
import styles from './styles';

interface IProps {
  item: LeaderboardType;
}

const LeaderboardCard: FC<IProps> = ({ item }: IProps) => (
  <View style={styles.container}>
    <View style={styles.userContainer}>
      <View style={styles.positionContainer}>
        <Text style={styles.regularText}>{item.position}</Text>
      </View>

      <Image
        style={styles.avatar}
        source={{
          uri: item.avatarUri,
        }}
      />
      <View style={styles.usernameContainer}>
        <Text style={styles.blackText}>{item.username}</Text>
      </View>
    </View>
    <View>
      <Text style={styles.regularText}>{item.score} gg</Text>
    </View>
  </View>
);

export default LeaderboardCard;
