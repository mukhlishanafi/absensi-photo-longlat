import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {normalize} from 'react-native-elements';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import colors from '../../constants/colors';
import {globalText} from '../../globalStyles';

const AbsensiPoin = ({presensi}) => {
  return (
    <View style={styles.poinContainer}>
      <View style={styles.poinWrapper}>
        <Entypo name="trophy" size={normalize(20)} color={colors.white} />
        <View style={styles.poinInfoContainer}>
          <Text style={styles.poinInfoText}>Peringkat</Text>
          <Text style={styles.poinInfoText}>
            #
            {presensi.rank &&
            presensi.rank.rangking !==
              'Pada Periode ini Anda belum memiliki point'
              ? presensi.rank.rangking
              : ' '}
          </Text>
        </View>
      </View>

      <View style={styles.poinWrapper}>
        <MaterialCommunityIcons
          name="plus-circle-multiple-outline"
          size={normalize(20)}
          color={colors.white}
        />
        <View style={styles.poinInfoContainer}>
          <Text style={styles.poinInfoText}>Absensi</Text>
          <Text style={styles.poinInfoText}>
            {presensi.rank && presensi.rank.absensi
              ? presensi.rank.absensi
              : ' - '}
          </Text>
        </View>
      </View>

      <View style={styles.poinWrapper}>
        <FontAwesome
          name="handshake-o"
          size={normalize(20)}
          color={colors.white}
        />
        <View style={styles.poinInfoContainer}>
          <Text style={styles.poinInfoText}>Affiliate</Text>
          <Text style={styles.poinInfoText}>
            {presensi.rank && presensi.rank.affiliate
              ? presensi.rank.affiliate
              : ' - '}
          </Text>
        </View>
      </View>

      <View style={styles.poinWrapper}>
        <MaterialCommunityIcons
          name="human-greeting"
          size={normalize(20)}
          color={colors.white}
        />
        <View style={styles.poinInfoContainer}>
          <Text style={styles.poinInfoText}>Gotong{'\n'}Royong</Text>
          <Text style={styles.poinInfoText}>
            {presensi.rank && presensi.rank.gotong_royong
              ? presensi.rank.gotong_royong
              : ' - '}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  poinContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.blue3,
    marginHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  poinWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  poinInfoContainer: {
    alignItems: 'center',
    marginLeft: 4,
  },
  poinInfoText: {
    ...globalText.smallTextWhite,
  },
});

export default AbsensiPoin;
