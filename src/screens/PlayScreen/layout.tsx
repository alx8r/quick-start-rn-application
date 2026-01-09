import React, { FC } from 'react';
import { View } from 'react-native';
import { ContentNoFound } from 'components';
import styles from './styles';

const PlayLayout: FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.contentNoFound}>
        <ContentNoFound text="No Matches" />
      </View>
    </View>
  );
};

export default PlayLayout;
