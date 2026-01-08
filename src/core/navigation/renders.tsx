import React from 'react';
import { TouchableOpacity } from 'react-native';
// import { HomeFillIcon, HomeIcon, ProfileFillIcon, ProfileIcon } from 'media';
import { TabNames } from 'navigation/constants';

const RenderTabIcons = (name: TabNames, focused: boolean) => {
  console.log(focused);
  switch (name) {
    case TabNames.HomeTab:
      return null;
    // return focused ? <HomeFillIcon /> : <HomeIcon />;
    case TabNames.AccountTab:
      return null;
    // return focused ? <ProfileFillIcon /> : <ProfileIcon />;
    default:
      return null;
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RenderTabButton = (props: any) => <TouchableOpacity {...props} />;

export { RenderTabIcons, RenderTabButton };
