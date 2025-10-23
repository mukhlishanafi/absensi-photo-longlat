import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { normalize } from 'react-native-elements';

import { globalText } from '../../globalStyles';
import colors from '../../constants/colors';
import { width } from '../../constants/constants';

const Syarat = ({ }) => {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Syarat dan Ketentuan :</Text>
      </View>
      <View style={styles.descContainer}>
        <View style={styles.itemContainer}>
          <View style={styles.itemIconContainer}>
            <MaterialCommunityIcons name='file-document-edit-outline' size={normalize(20)} color={colors.blue2} />
          </View>
          <Text style={styles.itemText}>Pastikan Anda sudah terdaftar di aplikasi Siabuh</Text>
        </View>

        <View style={styles.itemContainer}>
          <View style={styles.itemIconContainer}>
            <FontAwesome name='handshake-o' size={normalize(20)} color={colors.blue2} />
          </View>
          <Text style={styles.itemText}>Poin diberikan jika teman Anda mendaftar melalui link yang Anda bagikan</Text>
        </View>

        <View style={styles.itemContainer}>
          <View style={styles.itemIconContainer}>
            <Ionicons name='ios-walk' size={normalize(20)} color={colors.blue2} />
          </View>
          <Text style={styles.itemText}>Poin yang Anda dapatkan hanya untuk periode SiAbuh yang sedang berjalan</Text>
        </View>
      </View>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    paddingBottom: 40,
    maxWidth: width,
  },

  titleContainer: {
    marginHorizontal: 48,
    backgroundColor: colors.blue2,
    opacity: 0.9,
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5
  },
  titleText: {
    ...globalText.regularTextWhite,
    fontSize: normalize(11)
  },
  descContainer: {
    flexDirection: 'row',
    borderColor: colors.blue2,
    borderWidth: 1,
    borderRadius: 8,
    marginTop: -12,
    marginHorizontal: 24,
    paddingVertical: 24
  },
  itemContainer: {
    width: '33%',
    alignItems: 'center'
  },
  itemIconContainer: {
    marginBottom: 4,
    width: 40,
    height: 40,
    padding: 4,
    borderRadius: 50,
    borderColor: colors.gray1,
    borderWidth: 1,
    marginRight: 4,
    justifyContent: 'center',
    alignItems: 'center'
  },
  itemText: {
    ...globalText.smallText,
    textAlign: 'center'
  },
});

export default Syarat;
