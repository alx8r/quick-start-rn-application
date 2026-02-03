import React, { useEffect, useState } from 'react';
import { LeaderboardItemType } from 'common/types';
import { useAppSelector } from 'store';
import LeaderboardLayout from './layout';
import { FindLeaderboardUserDto } from './store/dtos';
import { leaderboardService } from './store/services';

const LeaderboardScreen: React.FC = () => {
  const { user } = useAppSelector((state) => state.globalReducer);

  const [leaderboardItems, setLeaderboardItems] = useState<LeaderboardItemType[]>([]);

  const { data: leaderboardUsers, isLoading } = leaderboardService.useFindLeaderboardUsersQuery();

  useEffect(() => {
    if (leaderboardUsers) {
      const items: LeaderboardItemType[] = leaderboardUsers.users.map(
        (userProfile: FindLeaderboardUserDto, index: number) => {
          const isCurrentUser = user ? userProfile.userId === user.id : false;

          return new LeaderboardItemType(
            userProfile.firstName,
            userProfile.lastName,
            userProfile.image,
            userProfile.score,
            index + 1,
            isCurrentUser,
          );
        },
      );
      setLeaderboardItems(items);
    }
  }, [leaderboardUsers, user]);

  return <LeaderboardLayout leaderboardItems={leaderboardItems} isLoading={isLoading} />;
};

export default LeaderboardScreen;
