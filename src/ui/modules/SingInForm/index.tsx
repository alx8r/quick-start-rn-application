import { Formik } from 'formik';
import React, { FC } from 'react';
import { View } from 'react-native';
import { SignInFormType } from 'common/form-types';
import { Button, EmailInput, PasswordInput } from 'components';
import { LogoIcon } from 'media';
import globalsStyles, { ButtonTypeEnum } from 'styles/globals';
import styles from './styles';

interface IProps {
  isLoading: boolean;
  initialValues: SignInFormType;
  validationSchema: () => void;
  onSubmit: (values: SignInFormType) => void;
}

const SignInForm: FC<IProps> = ({ initialValues, validationSchema, onSubmit }: IProps) => {
  return (
    <Formik validationSchema={validationSchema} initialValues={initialValues} onSubmit={onSubmit}>
      {({ values, errors, touched, isValid, handleChange, handleSubmit, handleBlur }) => (
        <>
          <View style={styles.logoContainer}>
            <LogoIcon fill={globalsStyles.colors.white} />
          </View>
          <View style={styles.inputContainer}>
            <EmailInput
              placeholder="Email"
              value={values.email}
              error={errors.email}
              touched={touched.email}
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
            />
          </View>
          <View style={styles.inputContainer}>
            <PasswordInput
              placeholder="Password"
              error={errors.password}
              value={values.password}
              touched={touched.password}
              onChange={handleChange('password')}
              onBlur={handleBlur('password')}
            />
          </View>
          <View style={styles.buttonContainer}>
            <Button
              onPress={handleSubmit}
              disabled={!isValid}
              text="Log in"
              type={ButtonTypeEnum.filled}
            />
          </View>
        </>
      )}
    </Formik>
  );
};

export default SignInForm;
