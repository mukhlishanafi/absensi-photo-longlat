import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import Updates from '../../screens/Feed/Updates';
import Explore from '../../screens/Feed/Explore';
import FeedDetails from '../../screens/Feed/FeedDetails';

const Stack = createStackNavigator();

const FeedStack = () => {
  <Stack.Navigator headerMode="none">
    <Stack.Screen name="Updates" component={Updates} />
    <Stack.Screen name="Explore" component={Explore} />
    <Stack.Screen name="FeedDetails" component={FeedDetails} />
  </Stack.Navigator>;
};

export default FeedStack;
