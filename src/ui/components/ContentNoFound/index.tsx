import React, { FC } from 'react';
import { Text, useColorScheme, View } from 'react-native';
import { FightIcon } from 'media';
import globalStyles, { getColorSchemeType } from 'styles/globals';
import getStyles from './styles';

interface IProps {
  text: string;
}

const ContentNoFound: FC<IProps> = ({ text }: IProps) => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);
  const styles = getStyles(ColorSchemeType);

  return (
    <View style={styles.container}>
      <FightIcon
        height={56}
        width={56}
        fill={globalStyles(ColorSchemeType).colors.primaryNoContentIcon}
      />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default ContentNoFound;
