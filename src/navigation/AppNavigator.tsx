import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';  
import HomeScreenSimple from '../screens/HomeScreenSimple';
import ReelPlayerScreenFixed from '../screens/ReelPlayerScreenFixed';
import {ReelData} from '../constants/data';

export type RootStackParamList = {
  Home: undefined;
  ReelPlayer: {
    reels: ReelData[];
    initialIndex: number;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="Home" component={HomeScreenSimple} />
        <Stack.Screen name="ReelPlayer" component={ReelPlayerScreenFixed} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;