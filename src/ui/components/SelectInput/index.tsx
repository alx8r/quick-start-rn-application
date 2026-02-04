import { Picker } from '@react-native-picker/picker';
import React, { FC } from 'react';
import { useColorScheme, View } from 'react-native';
import globalStyles, { getColorSchemeType } from 'styles/globals';
import getStyles from './styles';

interface IProps {
  selectedValue: string | number | object;
  items: { label: string; value: string | number | object }[];
  onSelect: (value: string | number | object) => void;
}

const SelectInput: FC<IProps> = ({ selectedValue, items, onSelect }: IProps) => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);
  const styles = getStyles(ColorSchemeType);

  return (
    <View style={styles.container}>
      <Picker
        style={styles.piker}
        itemStyle={styles.item}
        dropdownIconColor={globalStyles(ColorSchemeType).colors.primaryText}
        selectedValue={selectedValue}
        onValueChange={onSelect}
      >
        {items.map((items) => (
          <Picker.Item key={items.value.toString()} label={items.label} value={items.value} />
        ))}
      </Picker>
    </View>
  );
};

export default SelectInput;
