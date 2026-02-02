import React, { FC } from 'react';
import { Image, Text, View } from 'react-native';
import { LeaderboardItemType } from 'common/types';
import styles from './styles';

interface IProps {
  item: LeaderboardItemType;
}

const LeaderboardCard: FC<IProps> = ({ item }: IProps) => (
  <View style={styles.container}>
    <View style={styles.userContainer}>
      <View style={styles.positionContainer}>
        <Text style={styles.regularText}>{item.position}</Text>
      </View>

      <Image style={styles.avatar} source={{ uri: item.image }} />
      <View style={styles.usernameContainer}>
        <Text style={styles.blackText}>
          {item.firstName} {item.lastName}
        </Text>
      </View>
    </View>
    <View>
      <Text style={styles.regularText}>{item.score} gg</Text>
    </View>
  </View>
);

export default LeaderboardCard;
