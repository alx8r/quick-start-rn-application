export class LeaderboardItemType {
  constructor(firstName: string, lastName: string, image: string, score: number, position: number) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.image = image;
    this.score = score;
    this.position = position;
  }

  firstName: string;
  lastName: string;
  image: string;
  score: number;
  position: number;
}
