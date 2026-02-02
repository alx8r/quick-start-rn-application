import { TFunction } from 'i18next';
import React, { FC } from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SignInFormType } from 'common/form-types';
import { SignInForm } from 'modules';
import globalsStyles from 'styles/globals';
import styles from './styles';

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
  return (
    <LinearGradient
      useAngle={true}
      style={styles.container}
      colors={globalsStyles.gradients.main.colors}
      angle={globalsStyles.gradients.main.angle}
      start={globalsStyles.gradients.main.start}
      end={globalsStyles.gradients.main.end}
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
