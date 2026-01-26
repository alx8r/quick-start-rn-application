import React, { FC } from 'react';
import { Text, TextInput, View } from 'react-native';
import globalsStyles from 'styles/globals';
import styles from './styles';

interface IProps {
  value: string;
  error: string | undefined;
  touched: boolean | undefined;
  placeholder: string;
  onChange: (value: string) => void;
  onBlur: (value: unknown) => void;
}

const PasswordInput: FC<IProps> = ({
  value,
  error,
  touched,
  placeholder,
  onChange,
  onBlur,
}: IProps) => {
  return (
    <>
      <View style={styles.header}>
        {error && touched && <Text style={styles.error}>{error}</Text>}
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={value}
          placeholder={placeholder}
          placeholderTextColor={globalsStyles.colors.white}
          secureTextEntry={true}
          keyboardType="default"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="password"
          textContentType="password"
          onChangeText={onChange}
          onBlur={onBlur}
        />
      </View>
    </>
  );
};

export default PasswordInput;
