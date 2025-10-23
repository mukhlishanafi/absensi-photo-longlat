import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {normalize} from 'react-native-elements';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import {globalText} from '../../globalStyles';
import colors from '../../constants/colors';
import {width} from '../../constants/constants';
import TouchableItem from '../../components/TouchableItem';

const AbsensiHeader = ({
  user,
  presensiHandler,
  loginHandler,
  profilHandler,
  inisial,
  periodeId,
  periodeLength,
}) => {
  return (
    <>
      <View style={styles.headerContainer}>
        <View style={styles.filler} />
        <Text style={styles.titleText}>
          SIABUH <Text style={styles.titleSubText}>Darussalam</Text>
        </Text>
        <TouchableItem onPress={user ? presensiHandler : loginHandler}>
          <View style={styles.riwayatIconContainer}>
            <MaterialCommunityIcons
              name="history"
              size={normalize(20)}
              color={colors.white}
            />
            <Text style={styles.riwayatText}>Riwayat</Text>
          </View>
        </TouchableItem>
      </View>

      <View style={styles.accountContainer}>
        <TouchableItem onPress={profilHandler}>
          <View style={styles.accountWrapper}>
            <View style={styles.inisialContainer}>
              <Text style={styles.inisialText}>{inisial}</Text>
            </View>
            <View style={styles.accountInfoContainer}>
              <Text style={styles.namaText}>
                {user ? user.nama.toUpperCase() : 'Silahkan Login'}
              </Text>
              <Text style={styles.jabatanText}>
                {user && user.jabatan_pns ? user.jabatan_pns : ''}
              </Text>
            </View>
          </View>
        </TouchableItem>
        <View>
          <View style={styles.periodeWrapper}>
            <Text style={styles.periodeText}>
              Periode ke -{' '}
              {periodeId === 'Periode belum diset oleh Admin'
                ? null
                : periodeId}
            </Text>
            <Text style={styles.periodeText}>
              {periodeLength.search('Invalid date')
                ? periodeLength
                : 'Tidak ada periode aktif saat ini'}
            </Text>
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    // overflow: 'hidden',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginHorizontal: 8,
    marginTop: 8,

    // backgroundColor: colors.blue2,
    // borderWidth: 1,
    // borderColor: 'red'
  },
  filler: {
    width: 48,
    height: 20,
  },
  titleText: {
    ...globalText.titleTextWhite,
  },
  titleSubText: {
    ...globalText.regularTextWhite,
    fontStyle: 'italic',
  },
  riwayatIconContainer: {
    // height: '120%',
    width: 40,
    alignItems: 'center',
    borderRadius: 30,
  },
  riwayatText: {
    ...globalText.miniTextWhite,
    textAlign: 'center',
  },
  accountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 8,
    marginVertical: 8,

    // backgroundColor: colors.green2,
    // borderWidth: 1,
    // borderColor: 'green',
  },
  accountWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inisialContainer: {
    backgroundColor: colors.white,
    height: 30,
    width: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  inisialText: {
    ...globalText.smallTextGray,
  },
  accountInfoContainer: {
    flexDirection: 'column',
    maxWidth: width * 0.4,
  },
  namaText: {
    ...globalText.smallTextWhite,
    fontWeight: 'bold',
  },
  jabatanText: {
    ...globalText.miniTextWhite,
  },
  periodeWrapper: {
    flexDirection: 'column',
    maxWidth: width * 0.45,
  },
  periodeText: {
    ...globalText.smallTextWhite,
  },
});

export default AbsensiHeader;
