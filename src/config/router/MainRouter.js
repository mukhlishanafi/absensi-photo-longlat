import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import {normalize} from 'react-native-elements';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';

import colors from '../../assets/constants/colors';

import SplashScreen from '../../screens/Splash/SplashScreen';
import Maintenance from '../../screens/Maintenance/Maintenance';

import AbsensiStack from './AbsensiRouter';
// import FeedStack from './FeedRouter';
import SedekahStack from './SedekahRouter';
// import UndangTemanStack from './UndangTemanRouter';
import InboxStack from './InboxRouter';
import ProfilStack from './ProfilRouter';

import Absensi from '../../screens/Absensi/Absensi';
import Sedekah from '../../screens/Sedekah/Sedekah';
import UndangTeman from '../../screens/UndangTeman/UndangTeman';
import Notifikasi from '../../screens/Inbox/Notifikasi';
import Profil from '../../screens/Profil/Profil';

const styles = StyleSheet.create({
  inboxContainer: {
    position: 'absolute',
    top: -8,
    right: -8,
    minWidth: 16,
    minHeight: 16,
    backgroundColor: colors.green2,
    padding: 2,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.white,
  },
  undangContainer: {
    marginBottom: 12,
    height: 48,
    width: 48,
    borderRadius: 24,
    backgroundColor: colors.grayTabNav,
    alignItems: 'center',
    justifyContent: 'center',
  },
  undangIconWrapper: {
    height: 40,
    width: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const InboxIcon = ({tintColor}) => {
  // const data = useContext(UserContext)
  let unreadChat = 1;
  let unreadNotif = 2;
  // unreadNotif = data.data2.unreadNotif ? data.data2.unreadNotif.length : 0
  // unreadChat = data.data2.unreadChat ? data.data2.unreadChat : 0
  const inboxCount = unreadNotif + unreadChat;
  // console.log('inbox icon: ', data)
  return (
    <View>
      <MaterialIcons name="inbox" size={16} color={tintColor} />
      {inboxCount > 0 ? (
        <View style={styles.inboxContainer}>
          <Text style={styles.counterText}>
            {inboxCount > 99 ? '99+' : inboxCount}
          </Text>
        </View>
      ) : null}
    </View>
  );
};

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = ({navigation, route}) => {
  //   const [inboxBadge, setInboxBadge] = React.useState(10);

  // console.warn('tab nav: ', navigation);
  // console.warn('tab route: ', route);

  return (
    <Tab.Navigator
      tabBarOptions={{
        activeTintColor: colors.blue2,
        inactiveTintColor: colors.grayIcon1,
        style: {
          backgroundColor: colors.grayTabNav,
          borderTopWidth: 0,
        },
      }}>
      <Tab.Screen
        name="Home"
        component={Absensi}
        options={{
          //   tabBarVisible,
          tabBarLabel: 'Beranda',
          tabBarIcon: ({color}) => (
            <MaterialIcons name="home" size={normalize(16)} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Sedekah"
        component={Sedekah}
        options={{
          //   tabBarVisible,
          tabBarLabel: 'Sedekah',
          tabBarIcon: ({color}) => (
            <FontAwesome5Icon
              name="hand-holding-heart"
              size={normalize(16)}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Undang"
        component={UndangTeman}
        options={{
          //   tabBarVisible,
          tabBarLabel: 'Undang Teman',
          tabBarIcon: ({focused}) => (
            <View style={styles.undangContainer}>
              <View
                style={[
                  styles.undangIconWrapper,
                  {backgroundColor: focused ? colors.blue2 : colors.grayTabNav},
                ]}>
                <MaterialCommunityIcons
                  name="gift-outline"
                  size={normalize(16)}
                  color={focused ? colors.white : colors.grayIcon1}
                />
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Inbox"
        component={Notifikasi}
        options={{
          //   tabBarVisible,
          tabBarLabel: 'Inbox',
          tabBarIcon: ({color}) => <InboxIcon tintColor={color} />,
          //   tabBarIcon: ({color}) => (
          //     <MaterialIcons name="inbox" size={normalize(16)} color={color} />
          //   ),
          //   tabBarBadge: inboxBadge,
        }}
      />
      <Tab.Screen
        name="Profil"
        component={Profil}
        options={{
          //   tabBarVisible,
          tabBarLabel: 'Akun',
          tabBarIcon: ({color}) => (
            <MaterialIcons
              name="account-circle"
              size={normalize(16)}
              color={color}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  // buat fungsi untuk menolak kembali ke halaman Splash -> pakai context/redux
  return (
    <NavigationContainer>
      <Stack.Navigator headerMode="none">
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Maintenance" component={Maintenance} />
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen name="AbsensiStack" component={AbsensiStack} />
        <Stack.Screen name="SedekahStack" component={SedekahStack} />
        {/* <Stack.Screen name="UndangTemanStack" component={UndangTemanStack} /> */}
        <Stack.Screen name="InboxStack" component={InboxStack} />
        <Stack.Screen name="ProfilStack" component={ProfilStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
