import React, { FC } from 'react';
import { View } from 'react-native';
import { ContentNoFound } from 'components';
import styles from './styles';

const HistoryLayout: FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.contentNoFound}>
        <ContentNoFound text="No History" />
      </View>
    </View>
  );
};

export default HistoryLayout;
