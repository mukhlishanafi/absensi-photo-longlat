import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

// import Absensi from '../../screens/Absensi/Absensi';
import ArticleGroup from '../../screens/Article/ArticleGroup';
import ArticleDetails from '../../screens/Article/ArticleDetails';
import Updates from '../../screens/Feed/Updates';
import Explore from '../../screens/Feed/Explore';
import FeedDetails from '../../screens/Feed/FeedDetails';

// import FeedStack from './FeedRouter';

const Stack = createStackNavigator();

const AbsensiStack = ({navigation, route}) => {
  //tambah fungsi deeplinking

  // console.warn('absensiNav:', navigation);
  // console.warn('absensiRoute:', route);

  return (
    <Stack.Navigator headerMode="none">
      {/* <Stack.Screen name="Absensi" component={Absensi} /> */}
      <Stack.Screen
        options={{tabBarVisible: false}}
        name="Informasi"
        component={ArticleGroup}
      />
      <Stack.Screen name="Keberkahan" component={ArticleGroup} />
      <Stack.Screen name="Berita" component={ArticleGroup} />
      <Stack.Screen name="ArticleDetails" component={ArticleDetails} />
      <Stack.Screen name="Updates" component={Updates} />
      <Stack.Screen name="Explore" component={Explore} />
      <Stack.Screen name="FeedDetails" component={FeedDetails} />
    </Stack.Navigator>
  );
};

export default AbsensiStack;
