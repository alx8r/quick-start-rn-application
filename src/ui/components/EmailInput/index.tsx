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

const EmailInput: FC<IProps> = ({
  value,
  error,
  touched,
  placeholder,
  onChange,
  onBlur,
}: IProps) => (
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
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        onChangeText={onChange}
        onBlur={onBlur}
      />
    </View>
  </>
);

export default EmailInput;
