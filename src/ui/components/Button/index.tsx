import React, { FC } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import globalStyles, { ButtonTypeEnum } from 'styles/globals';
import styles from './styles';

interface IProps {
  text: string;
  disabled: boolean;
  type: ButtonTypeEnum;
  onPress: () => void;
}

const Button: FC<IProps> = ({ text, disabled, type, onPress }: IProps) => (
  <TouchableOpacity
    style={[
      styles.container,
      type === ButtonTypeEnum.filled && styles.filled,
      type === ButtonTypeEnum.outlined && styles.outlined,
    ]}
    activeOpacity={globalStyles.defaultOpacity}
    onPress={onPress}
    disabled={disabled}
  >
    <Text style={styles.text}>{text}</Text>
  </TouchableOpacity>
);

export default Button;
