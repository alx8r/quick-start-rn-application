import * as yup from 'yup';

export const signInTestIds = {
  email: 'sign-in-email',
  password: 'sign-in-password',
  submit: 'sign-in-submit',
} as const;

export const signInEmptyValues = { email: '', password: '' };
export const signInFilledValues = { email: 'a@b.com', password: '123456' };
export const signInValidCredentials = { email: 'test@example.com', password: 's3cr3t' };

export const makeSignInValidationSchema =
  (messages?: { email?: string; password?: string }) => () =>
    yup.object().shape({
      email: yup.string().required(messages?.email),
      password: yup.string().required(messages?.password),
    });

export default {
  signInTestIds,
  signInEmptyValues,
  signInFilledValues,
  signInValidCredentials,
  makeSignInValidationSchema,
};
