import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import 'react-native-gesture-handler';

import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeScreen = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Siabuh - Absensi Subuh</Text>
      <View style={styles.iconContainer}>
        <Entypo name="heart" size={40} color="red" />
        <FontAwesome name="handshake-o" size={40} color="green" />
        <FontAwesome5 name="hand-holding-heart" size={40} color="blue" />
        <Ionicons name="bug" size={40} color="red" />
        <MaterialCommunityIcons
          name="airplane-takeoff"
          size={40}
          color="green"
        />
        <MaterialIcons name="directions-bike" size={40} color="blue" />
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('OtherStack')}>
        <Text>to Other Screen inside Stack Navigator</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const OtherScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Other Screen</Text>
    </SafeAreaView>
  );
};

const Stacks = createStackNavigator();
const BottomTabs = createBottomTabNavigator();

const MainStack = () => {
  return (
    <Stacks.Navigator>
      <Stacks.Screen name="HomeStack" component={HomeScreen} />
      <Stacks.Screen name="OtherStack" component={OtherScreen} />
    </Stacks.Navigator>
  );
};

// const MainTab = () => {
//   return (
//     <BottomTabs.Navigator>
//       <BottomTabs.Screen name="HomeTab" component={HomeScreen} />
//       <BottomTabs.Screen name="OtherTab" component={OtherScreen} />
//     </BottomTabs.Navigator>
//   );
// };

const App = () => {
  return (
    <NavigationContainer>
      <BottomTabs.Navigator>
        <BottomTabs.Screen name="HomeTab" component={MainStack} />
        <BottomTabs.Screen name="OtherTab" component={OtherScreen} />
      </BottomTabs.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
});

export default App;
