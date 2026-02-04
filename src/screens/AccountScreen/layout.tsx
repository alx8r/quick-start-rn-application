import React, { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Button, SelectInput } from 'components';
import { languages } from 'localization';
import { ButtonTypeEnum, getColorSchemes } from 'styles/globals';
import styles from './styles';

interface IProps {
  selectedLanguage: string;
  selectedColorTheme: string;
  onLogoutPress: () => void;
  onLanguageSelect: (value: string | number | object) => void;
  onColorThemeSelect: (value: string | number | object) => void;
}

const AccountLayout: FC<IProps> = ({
  selectedLanguage,
  selectedColorTheme,
  onLogoutPress,
  onLanguageSelect,
  onColorThemeSelect,
}: IProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.selectContainer}>
        <SelectInput
          items={getColorSchemes(t)}
          selectedValue={selectedColorTheme}
          onSelect={onColorThemeSelect}
        />
      </View>
      <View style={styles.selectContainer}>
        <SelectInput
          items={languages}
          selectedValue={selectedLanguage}
          onSelect={onLanguageSelect}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          text={t('buttons.logout')}
          disabled={false}
          type={ButtonTypeEnum.outlined}
          onPress={onLogoutPress}
        />
      </View>
    </View>
  );
};

export default AccountLayout;
