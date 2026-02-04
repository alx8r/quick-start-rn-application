import React, { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { ContentNoFound } from 'components';
import styles from './styles';

const PlayLayout: FC = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <ContentNoFound text={t('other.noMatches')} />
    </View>
  );
};

export default PlayLayout;
