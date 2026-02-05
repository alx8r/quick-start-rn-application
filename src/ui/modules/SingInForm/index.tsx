import { Formik } from 'formik';
import { TFunction } from 'i18next';
import React, { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useColorScheme, View } from 'react-native';
import { SignInFormType } from 'common/form-types';
import { Button, EmailInput, PasswordInput } from 'components';
import { LogoIcon } from 'media';
import globalStyles, { ButtonTypeEnum, getColorSchemeType } from 'styles/globals';
import getStyles from './styles';

interface IProps {
  isLoading: boolean;
  initialValues: SignInFormType;
  validationSchema: (t: TFunction<'translation', undefined>) => void;
  onSubmit: (values: SignInFormType) => void;
}

const SignInForm: FC<IProps> = ({
  isLoading,
  initialValues,
  validationSchema,
  onSubmit,
}: IProps) => {
  const { t } = useTranslation();

  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);
  const styles = getStyles();

  return (
    <Formik
      validationSchema={() => validationSchema(t)}
      initialValues={initialValues}
      onSubmit={onSubmit}
    >
      {({ values, errors, touched, isValid, handleChange, handleSubmit, handleBlur }) => (
        <>
          <View style={styles.logoContainer}>
            <LogoIcon fill={globalStyles(ColorSchemeType).colors.primaryExpertGGIcon} />
          </View>
          <View style={styles.inputContainer}>
            <EmailInput
              placeholder={t('inputs.email')}
              value={values.email}
              error={errors.email}
              touched={touched.email}
              testID="sign-in-email"
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
            />
          </View>
          <View style={styles.inputContainer}>
            <PasswordInput
              placeholder={t('inputs.password')}
              error={errors.password}
              value={values.password}
              touched={touched.password}
              testID="sign-in-password"
              onChange={handleChange('password')}
              onBlur={handleBlur('password')}
            />
          </View>
          <View style={styles.buttonContainer}>
            <Button
              onPress={() => handleSubmit()}
              disabled={!isValid || isLoading}
              text={t('buttons.login')}
              testID="sign-in-submit"
              type={ButtonTypeEnum.filled}
            />
          </View>
        </>
      )}
    </Formik>
  );
};

export default SignInForm;
