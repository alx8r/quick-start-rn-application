import { TFunction } from 'i18next';
import React, { FC } from 'react';
import { useColorScheme, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SignInFormType } from 'common/form-types';
import { SignInForm } from 'modules';
import globalStyles, { getColorSchemeType } from 'styles/globals';
import getStyles from './styles';

interface IProps {
  isLoading: boolean;
  signInFormInitValues: SignInFormType;
  signInFormValidationSchema: (t: TFunction<'translation', undefined>) => void;
  signInFormOnSubmit: (values: SignInFormType) => void;
}

const SignInLayout: FC<IProps> = ({
  isLoading,
  signInFormInitValues,
  signInFormValidationSchema,
  signInFormOnSubmit,
}: IProps) => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);
  const styles = getStyles();

  return (
    <LinearGradient
      useAngle={true}
      style={styles.container}
      colors={globalStyles(ColorSchemeType).gradients.main.colors}
      angle={globalStyles(ColorSchemeType).gradients.main.angle}
      start={globalStyles(ColorSchemeType).gradients.main.start}
      end={globalStyles(ColorSchemeType).gradients.main.end}
    >
      <View style={styles.innerContainer}>
        <SignInForm
          isLoading={isLoading}
          initialValues={signInFormInitValues}
          validationSchema={signInFormValidationSchema}
          onSubmit={signInFormOnSubmit}
        />
      </View>
    </LinearGradient>
  );
};

export default SignInLayout;
