export class LeaderboardItemType {
  constructor(
    firstName: string,
    lastName: string,
    image: string,
    score: number,
    position: number,
    isCurrentAccount: boolean,
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.image = image;
    this.score = score;
    this.position = position;
    this.isCurrentAccount = isCurrentAccount;
  }

  firstName: string;
  lastName: string;
  image: string;
  score: number;
  position: number;
  isCurrentAccount: boolean;
}
