import { TFunction } from 'i18next';
import * as yup from 'yup';

export const signInValiadtionSchema = (t: TFunction<'translation', undefined>) =>
  yup.object().shape({
    email: yup.string().required(t('validations.requiredEmail')), //       .email(t('validations.invalidEmail'))
    password: yup.string().required(t('validations.requiredPassword')),
  });
