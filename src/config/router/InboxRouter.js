import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

// import Notifikasi from '../../screens/Inbox/Notifikasi';
import Pesan from '../../screens/Inbox/Pesan';
import ArticleDetails from '../../screens/Article/ArticleDetails';
import FormPesan from '../../screens/Inbox/FormPesan';
import Chat from '../../screens/Inbox/Chat';

const Stack = createStackNavigator();

const InboxStack = () => {
  return (
    <Stack.Navigator headerMode="none">
      {/* <Stack.Screen name="Notifikasi" component={Notifikasi} /> */}
      <Stack.Screen name="Pesan" component={Pesan} />
      <Stack.Screen name="DetailNotifikasi" component={ArticleDetails} />
      <Stack.Screen name="FormPesan" component={FormPesan} />
      <Stack.Screen name="Chat" component={Chat} />
    </Stack.Navigator>
  );
};

export default InboxStack;
