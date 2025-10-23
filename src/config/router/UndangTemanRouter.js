import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import UndangTeman from '../../screens/UndangTeman/UndangTeman';

const Stack = createStackNavigator();

const UndangTemanStack = () => {
  return (
    <Stack.Navigator headerMode="none">
      <Stack.Screen name="UndangTeman" component={UndangTeman} />
    </Stack.Navigator>
  );
};

export default UndangTemanStack;
