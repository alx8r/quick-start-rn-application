import React from 'react';
import { View } from 'react-native';
import { LeaderboardItemType } from 'common/types';
import { Loader } from 'components';
import { LeaderboardTable } from 'modules';
import styles from './styles';

interface IProps {
  leaderboardItems: LeaderboardItemType[];
  isLoading: boolean;
}

const LeaderboardLayout: React.FC<IProps> = ({ leaderboardItems, isLoading }: IProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.leaderboardTableContainer}>
        {isLoading ? (
          <View style={styles.loader}>
            <Loader />
          </View>
        ) : (
          <LeaderboardTable items={leaderboardItems} />
        )}
      </View>
    </View>
  );
};

export default LeaderboardLayout;
