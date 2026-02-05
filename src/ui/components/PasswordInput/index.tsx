import React, { FC } from 'react';
import { Text, TextInput, useColorScheme, View } from 'react-native';
import globalStyles, { getColorSchemeType } from 'styles/globals';
import getStyles from './styles';

interface IProps {
  value: string;
  error: string | undefined;
  touched: boolean | undefined;
  placeholder: string;
  testID?: string;
  onChange: (value: string) => void;
  onBlur: (value: unknown) => void;
}

const PasswordInput: FC<IProps> = ({
  value,
  error,
  touched,
  placeholder,
  testID,
  onChange,
  onBlur,
}: IProps) => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);
  const styles = getStyles(ColorSchemeType);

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
          testID={testID}
          placeholderTextColor={globalStyles(ColorSchemeType).colors.primaryText}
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
