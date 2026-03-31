import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BabySittings from '../screens/BabySittings/BabySittings';
import Profiledetails from '../screens/Profiledetails/Profiledetails';
const Stack = createNativeStackNavigator();
const AppNavigation = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="BabySittings" component={BabySittings} />
                <Stack.Screen name="Profile" component={Profiledetails} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default AppNavigation