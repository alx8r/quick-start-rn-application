import React, { FC } from 'react';
import { Text, TouchableOpacity, useColorScheme } from 'react-native';
import globalStyles, { ButtonTypeEnum, getColorSchemeType } from 'styles/globals';
import getStyles from './styles';

interface IProps {
  text: string;
  disabled: boolean;
  type: ButtonTypeEnum;
  testID?: string;
  onPress: () => void;
}

const Button: FC<IProps> = ({ text, disabled, type, testID, onPress }: IProps) => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);
  const styles = getStyles(ColorSchemeType);

  return (
    <TouchableOpacity
      testID={testID}
      style={[
        styles.container,
        type === ButtonTypeEnum.filled && styles.filled,
        type === ButtonTypeEnum.outlined && styles.outlined,
      ]}
      activeOpacity={globalStyles(ColorSchemeType).defaultOpacity}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default Button;
