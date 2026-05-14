/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import * as eva from '@eva-design/eva';
import { ApplicationProvider } from '@ui-kitten/components';
import React, { useEffect } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
// import {Colors} from 'react-native/Libraries/NewAppScreen';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { AppStyles } from './src/AppStyles';
import { SnackbarProvider } from './src/context/Snackbar.context';
import AppNavContainer from './src/navigation';
import ParentNoti from './src/NotificationService';
import { persistor, store } from './src/redux/store';

const Colors = {
  lighter: '#F3F3F3',
  darker: '#222',
  white: '#FFF',
  black: '#000',
  light: '#DAE1E7',
  dark: '#444',
};

type SectionProps = {
  children: React.ReactNode;
  title: string;
};

function Section({ children, title }: SectionProps): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <View style={styles.sectionContainer}>
      <Text
        style={[
          styles.sectionTitle,
          {
            color: isDarkMode ? Colors.white : Colors.black,
          },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          styles.sectionDescription,
          {
            color: isDarkMode ? Colors.light : Colors.dark,
          },
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };
  const noti = ParentNoti();

  useEffect(() => {
    noti.requestUserPermission(); // checkToken();
  }, []);

  useEffect(() => {
    noti.checkNotPer();
    noti.requestNotificationPermission();
  }, []);

  const CustomBar = ({
    backgroundColorr,
    barStyle = 'light-content',
  }: {
    backgroundColorr: string;
    barStyle?: 'default' | 'light-content' | 'dark-content';
  }) => {
    const insets = useSafeAreaInsets();
    return (
      <View style={{ height: insets.top, backgroundColor: backgroundColorr }}>
        <StatusBar
          animated={true}
          backgroundColor={backgroundColorr}
          barStyle={barStyle}
        />
      </View>
    );
  };

  return (
    <SafeAreaProvider>
      <CustomBar backgroundColorr={AppStyles.color.bluePrimary} />
      <ApplicationProvider {...eva} theme={eva.light}>
        <SnackbarProvider>
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <AppNavContainer />
            </PersistGate>
          </Provider>
        </SnackbarProvider>
      </ApplicationProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
