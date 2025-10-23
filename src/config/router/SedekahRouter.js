import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import Sedekah from '../../screens/Sedekah/Sedekah';

const Stack = createStackNavigator();

const SedekahStack = () => {
  return (
    <Stack.Navigator headerMode="none">
      <Stack.Screen name="Sedekah" component={Sedekah} />
    </Stack.Navigator>
  );
};

export default SedekahStack;
