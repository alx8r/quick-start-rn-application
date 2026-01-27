import React, { FC } from 'react';
import { View } from 'react-native';
import { LeaderboardType } from 'common/types';
import { LeaderboardCard } from 'components';
import styles from './styles';

interface IProps {
  items: LeaderboardType[];
}

const LeaderboardTable: FC<IProps> = ({ items }: IProps) => (
  <View style={styles.container}>
    {items.map((item: LeaderboardType) => (
      <LeaderboardCard key={item.position} item={item} />
    ))}
  </View>
);

export default LeaderboardTable;
