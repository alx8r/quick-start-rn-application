import React, { JSX } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from 'navigation';

const App = (): JSX.Element => {
  return (
    <SafeAreaProvider>
      <Navigation />
    </SafeAreaProvider>
  );
};

export default App;
