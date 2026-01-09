import React, { FC } from 'react';
import { Text, View } from 'react-native';
import { FightIcon } from 'media';
import globalsStyles from 'styles/globals';
import styles from './styles';

interface IProps {
  text: string;
}

const ContentNoFound: FC<IProps> = ({ text }: IProps) => {
  return (
    <View style={styles.container}>
      <FightIcon height={56} width={56} fill={globalsStyles.colors.darkGray} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default ContentNoFound;
