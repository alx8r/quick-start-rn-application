import { UserStatusEnum } from 'common/enums';
import { IUserProfile } from './user-profile.entity';

export interface IUser {
  id: number;
  email: string;
  password?: string;
  status: UserStatusEnum;
  createdAt: Date;
  updatedAt: Date;

  profile?: IUserProfile;
}
