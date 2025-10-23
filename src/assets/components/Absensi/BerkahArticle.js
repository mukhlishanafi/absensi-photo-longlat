import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import {normalize} from 'react-native-elements';
import Ionicons from 'react-native-vector-icons/Ionicons';

import colors from '../../constants/colors';
import {width, storageUrl3} from '../../constants/constants';
import {globalText} from '../../globalStyles';
import TouchableItem from '../TouchableItem';

const BerkahArticle = ({previewVoucher, navigation}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>Ada Keberkahan Apa?</Text>
        <Text style={globalText.smallTextWhite}>
          Hidup lebih indah dengan keberkahan!
        </Text>
      </View>
      {/* Voucher Image */}
      {previewVoucher && previewVoucher.length !== 0 ? (
        <View style={styles.voucherContainer}>
          <TouchableItem
            onPress={() =>
              navigation.navigate('AbsensiStack', {
                screen: 'ArticleDetails',
                params: {
                  data: previewVoucher[0],
                  type: 'Keberkahan Siabuh',
                },
              })
            }>
            <View style={styles.voucherWrapperOne}>
              <Image
                source={{uri: `${storageUrl3}${previewVoucher[0].foto}`}}
                style={styles.voucherImage}
              />
            </View>
          </TouchableItem>
          <View
            style={previewVoucher[2] ? styles.twoVoucher : styles.oneVoucher}>
            {previewVoucher[1] ? (
              <TouchableItem
                onPress={() =>
                  navigation.navigate('AbsensiStack', {
                    screen: 'ArticleDetails',
                    params: {
                      data: previewVoucher[1],
                      type: 'Keberkahan Siabuh',
                    },
                  })
                }>
                <View style={styles.voucherWrapperTwo}>
                  <Image
                    source={{uri: `${storageUrl3}${previewVoucher[1].foto}`}}
                    style={styles.voucherImage}
                  />
                </View>
              </TouchableItem>
            ) : null}
            {previewVoucher[2] ? (
              <TouchableItem
                onPress={() =>
                  navigation.navigate('AbsensiStack', {
                    screen: 'ArticleDetails',
                    params: {
                      data: previewVoucher[2],
                      type: 'Keberkahan Siabuh',
                    },
                  })
                }>
                <View style={styles.voucherWrapperTwo}>
                  <Image
                    source={{uri: `${storageUrl3}${previewVoucher[2].foto}`}}
                    style={styles.voucherImage}
                  />
                </View>
              </TouchableItem>
            ) : null}
          </View>
        </View>
      ) : null}
      {/* Separator + 'Lihat Semua' */}
      <View style={styles.separatorContainer}>
        <View style={styles.separatorDot} />
        <View style={styles.separatorLine} />
        <View style={styles.separatorDot} />
      </View>
      <TouchableItem
        onPress={() =>
          navigation.navigate('AbsensiStack', {
            screen: 'Keberkahan',
            params: {type: 'Keberkahan'},
          })
        }>
        <View style={styles.otherWrapper}>
          <Text style={globalText.smallTextWhite}>Lihat Semua </Text>
          <Ionicons
            name="chevron-forward"
            size={normalize(12)}
            color={colors.white}
          />
        </View>
      </TouchableItem>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.blue2,
    padding: 8,
  },
  headerWrapper: {
    paddingBottom: 8,
  },
  headerText: {
    ...globalText.smallTextWhite,
    fontWeight: 'bold',
  },
  voucherContainer: {
    flexDirection: 'column',
    width: width * 0.9,
    alignSelf: 'center',
  },
  voucherWrapperOne: {
    width: '100%',
    height: width * 0.45,
    marginBottom: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
  voucherWrapperTwo: {
    width: '48%',
    height: width * 0.225,
    borderRadius: 8,
    overflow: 'hidden',
  },
  oneVoucher: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  twoVoucher: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  voucherImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'stretch',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginVertical: 8,
    alignItems: 'center',
  },
  separatorDot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: 'blue',
  },
  separatorLine: {
    backgroundColor: 'blue',
    width: width * 0.9,
    height: 1,
  },
  otherWrapper: {
    flexDirection: 'row',
  },
});

export default BerkahArticle;
