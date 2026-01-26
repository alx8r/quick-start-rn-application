import React from 'react';
import { SignInFormType } from 'common/form-types';
import { signInValiadtionSchema } from 'common/schemas';
import SignInLayout from './layout';

const SignInScreen: React.FC = () => {
  const signInFormInitValues: SignInFormType = {
    email: '',
    password: '',
  };

  const signInFormOnSubmit = async (values: SignInFormType): Promise<void> => {
    console.log(values);
    // const body = new SignInRequestDto(values.email, values.password);

    // const { data, error } = await signIn(body);

    // if (data) {
    //   const userGlobalStateData = new UpdateUserGlobalStateDto(
    //     data.id,
    //     data.email,
    //     data.accessToken,
    //     data.refreshToken,
    //   );

    //   dispatch(updateUserGlobalState(userGlobalStateData.toSerializable()));
    // }

    // if (error) {
    //   const validError = errorHandler(error);

    //   const globalAlertStateData = new SetupAlertGlobalStateDto(true, validError.message.message);

    //   dispatch(setupAlertGlobalState(globalAlertStateData.toSerializable()));
    // }
  };

  // useEffect(() => {
  //   const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
  //     setKeyboardVisible(true);
  //   });

  //   const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
  //     setKeyboardVisible(false);
  //   });

  //   return () => {
  //     showSubscription.remove();
  //     hideSubscription.remove();
  //   };
  // }, []);

  return (
    <SignInLayout
      signInFormInitValues={signInFormInitValues}
      signInFormValidationSchema={signInValiadtionSchema}
      signInFormOnSubmit={signInFormOnSubmit}
    />
  );
};

export default SignInScreen;
