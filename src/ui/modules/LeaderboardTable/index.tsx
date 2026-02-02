import React, { FC } from 'react';
import { View } from 'react-native';
import { LeaderboardItemType } from 'common/types';
import { LeaderboardCard } from 'components';
import styles from './styles';

interface IProps {
  items: LeaderboardItemType[];
}

const LeaderboardTable: FC<IProps> = ({ items }: IProps) => (
  <View style={styles.container}>
    {items.map((item: LeaderboardItemType) => (
      <LeaderboardCard key={item.position} item={item} />
    ))}
  </View>
);

export default LeaderboardTable;
