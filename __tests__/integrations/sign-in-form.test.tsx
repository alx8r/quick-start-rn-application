import { fireEvent, waitFor, screen } from '@testing-library/react-native';
import React from 'react';
import SignInForm from 'modules/SingInForm';
import {
  signInTestIds,
  signInEmptyValues,
  signInFilledValues,
  signInValidCredentials,
  makeSignInValidationSchema,
} from '../tools/fixtures';
import { renderWithProviders } from '../tools/render';

describe('SignInForm', () => {
  beforeEach(() => jest.clearAllMocks());

  it('Submits entered email and password', async () => {
    const onSubmit = jest.fn();

    const { toJSON } = renderWithProviders(
      <SignInForm
        isLoading={false}
        initialValues={signInEmptyValues}
        validationSchema={makeSignInValidationSchema()}
        onSubmit={onSubmit}
      />,
    );

    expect(toJSON()).toMatchSnapshot();

    const emailInput = screen.getByTestId(signInTestIds.email);
    const passwordInput = screen.getByTestId(signInTestIds.password);
    const submitButton = screen.getByTestId(signInTestIds.submit);

    expect(emailInput.props.value).toBe('');
    expect(passwordInput.props.value).toBe('');

    fireEvent.changeText(emailInput, signInValidCredentials.email);
    fireEvent.changeText(passwordInput, signInValidCredentials.password);

    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
    });

    expect(onSubmit.mock.calls[0][0]).toEqual(signInValidCredentials);
  });

  it('Disables submit when isLoading is true', async () => {
    const onSubmit = jest.fn();

    renderWithProviders(
      <SignInForm
        isLoading={true}
        initialValues={signInFilledValues}
        validationSchema={makeSignInValidationSchema()}
        onSubmit={onSubmit}
      />,
    );
    const submitButton = screen.getByTestId(signInTestIds.submit);
    expect(submitButton.props.disabled || submitButton.props.accessibilityState?.disabled).toBe(
      true,
    );

    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it('Shows validation errors when submitting empty form', async () => {
    const onSubmit = jest.fn();

    renderWithProviders(
      <SignInForm
        isLoading={false}
        initialValues={signInEmptyValues}
        validationSchema={makeSignInValidationSchema({
          email: 'Email is required',
          password: 'Password is required',
        })}
        onSubmit={onSubmit}
      />,
    );
    const submitButton = screen.getByTestId(signInTestIds.submit);

    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeTruthy();
      expect(screen.getByText('Password is required')).toBeTruthy();
    });
  });
});
