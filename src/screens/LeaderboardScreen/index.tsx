import React, { useEffect, useState } from 'react';
import { LeaderboardItemType } from 'common/types';
import LeaderboardLayout from './layout';
import { FindLeaderboardUserDto } from './store/dtos';
import { leaderboardService } from './store/services';

const LeaderboardScreen: React.FC = () => {
  const [leaderboardItems, setLeaderboardItems] = useState<LeaderboardItemType[]>([]);

  const { data: leaderboardUsers, isLoading } = leaderboardService.useFindLeaderboardUsersQuery();

  useEffect(() => {
    if (leaderboardUsers) {
      const items: LeaderboardItemType[] = leaderboardUsers.users.map(
        (userProfile: FindLeaderboardUserDto, index: number) =>
          new LeaderboardItemType(
            userProfile.firstName,
            userProfile.lastName,
            userProfile.image,
            userProfile.score,
            index + 1,
          ),
      );
      setLeaderboardItems(items);
    }
  }, [leaderboardUsers]);

  return <LeaderboardLayout leaderboardItems={leaderboardItems} isLoading={isLoading} />;
};

export default LeaderboardScreen;
