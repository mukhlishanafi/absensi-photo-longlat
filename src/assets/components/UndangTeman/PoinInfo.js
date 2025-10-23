import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { normalize } from 'react-native-elements';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import colors from '../../constants/colors';
import { globalText } from '../../globalStyles';

const PoinInfo = ({ dashLine, user, affiliateCount, affiliatePoint }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>
        Undang temanmu untuk pakai SiAbuh dan dapatkan keberkahan Umrah!
      </Text>

      <View style={styles.separatorContainer}>
        {dashLine()}
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.infoIconContainer}>
          <MaterialCommunityIcons name='account-plus-outline' size={normalize(20)} color={colors.blue2} />
        </View>
        <View>
          <Text style={styles.infoText}>Teman yang telah diundang :{' '}
            <Text style={styles.infoSubText}>{user ? affiliateCount : ' ?'}</Text> Teman
          </Text>

          <Text style={styles.infoText}>Poin Undang Teman :{' '}
            <Text style={styles.infoSubText}>{user ? affiliatePoint : ' ?'}</Text> Poin
          </Text>
        </View>
      </View>

    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    marginTop: -24,
    marginHorizontal: 24,
    backgroundColor: colors.white,
    borderRadius: 8,
    alignItems: 'center',
    padding: 16
  },
  titleText: {
    ...globalText.regularText,
    textAlign: 'center'
  },
  separatorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginVertical: 4
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%'
  },
  infoIconContainer: {
    padding: 4,
    borderRadius: 50,
    borderColor: colors.blue2,
    borderWidth: 1,
  },
  infoText: {
    ...globalText.smallText,
    fontWeight: 'bold',
    textAlign: 'right'
  },
  infoSubText: {
    fontWeight: 'normal'
  },
});

export default PoinInfo;
