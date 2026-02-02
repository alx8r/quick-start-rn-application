export interface FindLeaderboardUserDto {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  image: string;
  score: number;
}

export interface FindLeaderboardUsersDto {
  users: FindLeaderboardUserDto[];
}
