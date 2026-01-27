import React, { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Button } from 'components';
import { ButtonTypeEnum } from 'styles/globals';
import styles from './styles';

interface IProps {
  onLogoutPress: () => void;
}

const AccountLayout: FC<IProps> = ({ onLogoutPress }: IProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.buttonContainer}>
          <Button
            text={t('buttons.logout')}
            disabled={false}
            type={ButtonTypeEnum.outlined}
            onPress={onLogoutPress}
          />
        </View>
      </View>
    </View>
  );
};

export default AccountLayout;
