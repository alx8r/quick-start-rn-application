import * as RN from 'react-native';

if (typeof RN.useColorScheme === 'function') {
  jest.spyOn(RN, 'useColorScheme').mockReturnValue('light');
}
