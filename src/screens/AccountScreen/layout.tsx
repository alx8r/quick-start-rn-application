import React, { FC } from 'react';
import { View } from 'react-native';
import { Button } from 'components';
import { ButtonTypeEnum } from 'styles/globals';
import styles from './styles';

const AccountLayout: FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.buttonContainer}>
          <Button
            text="Log out"
            disabled={false}
            type={ButtonTypeEnum.outlined}
            onPress={() => {
              console.log('hello');
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default AccountLayout;
