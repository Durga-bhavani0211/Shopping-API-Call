import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';

import Login from './src/screens/Login';
import Profile from './src/screens/Profile';

export type RootStackParamList = {
  Login: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const handleLogin = (email: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2563EB',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerTitleAlign: 'center',
        }}
      >
        {!isLoggedIn ? (
          <Stack.Screen
            name="Login"
            options={{
              title: 'OnlineCall Login',
              headerShown: false,
            }}
          >
            {() => <Login onLogin={handleLogin} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen
            name="Profile"
            options={{
              title: 'My Profile',
              headerBackVisible: false,
            }}
          >
            {() => (
              <Profile
                isLoggedIn={isLoggedIn}
                userEmail={userEmail}
                onLogout={handleLogout}
              />
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
