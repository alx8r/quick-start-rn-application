import React, { useRef } from 'react';
import { Animated, Easing, useColorScheme, View } from 'react-native';
import { RepeatIcon } from 'media';
import getGlobalStyles, { getColorSchemeType } from 'styles/globals';
import styles from './styles';

const Loader: React.FC = () => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);

  const rotation = useRef(new Animated.Value(0)).current;

  Animated.loop(
    Animated.parallel([
      Animated.timing(rotation, {
        toValue: 360,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]),
  ).start();

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          {
            height: '100%',
            width: '100%',
            transform: [
              {
                rotateZ: rotation.interpolate({
                  inputRange: [0, 360],
                  outputRange: ['0deg', '360deg'],
                }),
              },
            ],
          },
        ]}
      >
        <View
          style={{
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            transform: [{ rotateX: '-180deg' }],
          }}
        >
          <RepeatIcon fill={getGlobalStyles(ColorSchemeType).colors.primaryText} />
        </View>
      </Animated.View>
    </View>
  );
};
export default Loader;
