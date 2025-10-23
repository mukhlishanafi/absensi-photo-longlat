import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

// import Profil from '../../screens/Profil/Profil';
import Login from '../../screens/Profil/Login';
import LupaPassword from '../../screens/Profil/LupaPassword';
import EditProfil from '../../screens/Profil/EditProfil';
import GantiPassword from '../../screens/Profil/GantiPassword';

import UploadKTP from '../../screens/Register/UploadKTP';
import ScanKTP from '../../screens/Register/Camera';
import ImagePreview from '../../screens/Register/ImagePreview';
import RegisterForm from '../../screens/Register/RegisterForm';

import InProgress from '../../screens/Riwayat/InProgress';
import Completed from '../../screens/Riwayat/Completed';
import Rekap from '../../screens/Riwayat/Rekap';
import DetailRekap from '../../screens/Riwayat/DetailRekap';

import Izin from '../../screens/Izin/Izin';
import TambahIzin from '../../screens/Izin/TambahIzin';

const Stack = createStackNavigator();

const RegisterStack = () => {
  return (
    <Stack.Navigator headerMode="none">
      <Stack.Screen name="UploadKTP" component={UploadKTP} />
      <Stack.Screen name="Camera" component={ScanKTP} />
      <Stack.Screen name="ImagePreview" component={ImagePreview} />
      <Stack.Screen name="RegisterForm" component={RegisterForm} />
    </Stack.Navigator>
  );
};

const RekapStack = () => {
  return (
    <Stack.Navigator headerMode="none">
      <Stack.Screen name="Rekap" component={Rekap} />
      <Stack.Screen name="DetailRekap" component={DetailRekap} />
    </Stack.Navigator>
  );
};

const RiwayatStack = () => {
  return (
    <Stack.Navigator headerMode="none">
      <Stack.Screen name="InProgress" component={InProgress} />
      <Stack.Screen name="Completed" component={Completed} />
      <Stack.Screen name="Rekap" component={RekapStack} />
    </Stack.Navigator>
  );
};

const IzinStack = () => {
  return (
    <Stack.Navigator headerMode="none">
      <Stack.Screen name="Izin" component={Izin} />
      <Stack.Screen name="TambahIzin" component={TambahIzin} />
    </Stack.Navigator>
  );
};

const ProfilStack = () => {
  return (
    <Stack.Navigator headerMode="none">
      {/* <Stack.Screen name="Profil" component={Profil} /> */}
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="LupaPassword" component={LupaPassword} />
      <Stack.Screen name="EditProfil" component={EditProfil} />
      <Stack.Screen name="GantiPassword" component={GantiPassword} />
      <Stack.Screen name="Register" component={RegisterStack} />
      <Stack.Screen name="Riwayat" component={RiwayatStack} />
      <Stack.Screen name="Izin" component={IzinStack} />
      <Stack.Screen name="Rekap" component={RekapStack} />
    </Stack.Navigator>
  );
};

export default ProfilStack;
