import React from 'react';
import { SignInFormType } from 'common/form-types';
import { signInValiadtionSchema } from 'common/schemas';
import { useAppSelector, useAppDispatch } from 'store';
import { errorHandler } from 'store/common/error';
import { globalSlice } from 'store/global';
import { SetupAlertGlobalStateDto, UpdateUserGlobalStateDto } from 'store/global/dtos';
import SignInLayout from './layout';
import { SignInRequestDto } from './store/dtos';
import { signInService } from './store/services';

const SignInScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { updateUserGlobalState, setupAlertGlobalState } = globalSlice.actions;

  const { isLoading } = useAppSelector((state) => state.signInReducer);

  const [signIn] = signInService.useSignInMutation();

  const signInFormInitValues: SignInFormType = {
    email: '',
    password: '',
  };

  const signInFormOnSubmit = async (values: SignInFormType): Promise<void> => {
    const body = new SignInRequestDto(values.email, values.password);

    const { data, error } = await signIn(body);

    if (data) {
      const userGlobalStateData = new UpdateUserGlobalStateDto(
        data.id,
        data.email,
        data.accessToken,
        data.refreshToken,
      );

      dispatch(updateUserGlobalState(userGlobalStateData.toSerializable()));
    }

    if (error) {
      const validError = errorHandler(error);

      const globalAlertStateData = new SetupAlertGlobalStateDto(true, validError.message.message);

      dispatch(setupAlertGlobalState(globalAlertStateData.toSerializable()));
    }
  };

  return (
    <SignInLayout
      isLoading={isLoading}
      signInFormInitValues={signInFormInitValues}
      signInFormValidationSchema={signInValiadtionSchema}
      signInFormOnSubmit={signInFormOnSubmit}
    />
  );
};

export default SignInScreen;
