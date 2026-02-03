import React, { FC } from 'react';
import { View } from 'react-native';
import { ContentNoFound } from 'components';
import styles from './styles';

const PlayLayout: FC = () => {
  return (
    <View style={styles.container}>
        <ContentNoFound text="No Matches" />
    </View>
  );
};

export default PlayLayout;
