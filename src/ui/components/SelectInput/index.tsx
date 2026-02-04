import { Picker } from '@react-native-picker/picker';
import React, { FC } from 'react';
import { View } from 'react-native';
import globalsStyles from 'styles/globals';
import styles from './styles';

interface IProps {
  selectedValue: string | number | object;
  items: { label: string; value: string | number | object }[];
  onSelect: (value: string | number | object) => void;
}

const SelectInput: FC<IProps> = ({ selectedValue, items, onSelect }: IProps) => {
  return (
    <View style={styles.container}>
      <Picker
        style={styles.piker}
        itemStyle={styles.item}
        dropdownIconColor={globalsStyles.colors.white}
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
