import React, { FC } from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SignInFormType } from 'common/form-types';
import { SignInForm } from 'modules';
import globalsStyles from 'styles/globals';
import styles from './styles';

interface IProps {
  signInFormInitValues: SignInFormType;
  signInFormValidationSchema: () => void;
  signInFormOnSubmit: (values: SignInFormType) => void;
}

const SignInLayout: FC<IProps> = ({
  signInFormInitValues,
  signInFormValidationSchema,
  signInFormOnSubmit,
}: IProps) => {
  return (
    <LinearGradient
      useAngle
      style={styles.container}
      colors={globalsStyles.gradients.main.colors}
      angle={globalsStyles.gradients.main.angle}
      locations={globalsStyles.gradients.main.location}
    >
      <View style={styles.innerContainer}>
        <SignInForm
          isLoading={false}
          initialValues={signInFormInitValues}
          validationSchema={signInFormValidationSchema}
          onSubmit={signInFormOnSubmit}
        />
      </View>
    </LinearGradient>
  );
};

export default SignInLayout;
