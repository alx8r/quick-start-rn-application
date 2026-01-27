import { IUser } from './user.entity';

export interface IUserProfile {
  id: number;
  userId: number;
  firstName?: string;
  lastName?: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
  user: IUser;
}
