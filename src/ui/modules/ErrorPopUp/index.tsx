import { FC } from 'react';
import { Text, useColorScheme, View } from 'react-native';
import Modal from 'react-native-modal';
import { getColorSchemeType } from 'styles/globals';
import getStyles from './styles';

interface IProps {
  visible: boolean;
  message?: string;
  onSwipeComplete: () => void;
}

const ErrorPopUp: FC<IProps> = ({ visible, message, onSwipeComplete }: IProps) => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);
  const styles = getStyles(ColorSchemeType);

  return (
    <Modal
      style={styles.container}
      isVisible={visible}
      swipeDirection={['right', 'left']}
      onSwipeComplete={onSwipeComplete}
      hasBackdrop={false}
      coverScreen={false}
    >
      <View style={styles.innerContainer}>
        <View style={styles.body}>
          <Text style={styles.text}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
};

export default ErrorPopUp;
