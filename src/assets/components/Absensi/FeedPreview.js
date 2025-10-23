import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

import TouchableItem from '../TouchableItem';
import {globalText} from '../../globalStyles';
import colors from '../../constants/colors';
import {normalize} from 'react-native-elements';

const FeedPreview = ({navigation}) => {
  return (
    <View style={styles.container}>
      <View style={styles.containerHeader}>
        <Text style={styles.containerTitle}>Disekitar Anda</Text>
        <TouchableItem
          onPress={() =>
            navigation.navigate('AbsensiStack', {screen: 'Updates'})
          }>
          <Text style={styles.containerSubTitle}>Lihat Semua</Text>
        </TouchableItem>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollItemContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}>
        {dummyWisata.map((item, index) => {
          return (
            <TouchableItem
              key={index.toString()}
              onPress={() =>
                navigation.navigate('AbsensiStack', {
                  screen: 'FeedDetails',
                  params: {selectedId: item.id},
                })
              }>
              <View style={styles.itemContainer}>
                <View style={styles.itemIconWrapper}>
                  {item.kategori === 'Kuliner' ? (
                    <Ionicons
                      name="md-restaurant"
                      size={normalize(20)}
                      color={colors.green2}
                    />
                  ) : item.kategori === 'Masjid' ? (
                    <FontAwesome5
                      name="mosque"
                      size={normalize(20)}
                      color={colors.blue2}
                    />
                  ) : item.kategori === 'Wisata' ? (
                    <MaterialCommunityIcons
                      name="hiking"
                      size={normalize(20)}
                      color={colors.red1}
                    />
                  ) : (
                    <MaterialCommunityIcons
                      name="help-circle"
                      size={normalize(20)}
                      color={colors.yellow}
                    />
                  )}
                </View>
                <View style={styles.itemTextWrapper}>
                  <Text style={styles.itemTextTitle}>{item.nama_tempat}</Text>
                  <Text style={styles.itemTextDetail}>
                    {item.kecamatan}, {item.kota}, {item.jarak}
                  </Text>
                </View>
              </View>
            </TouchableItem>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 8,
  },
  containerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  containerTitle: {
    ...globalText.regularText,
    fontWeight: 'bold',
  },
  containerSubTitle: {
    ...globalText.regularText,
    fontWeight: 'bold',
    color: colors.blue3,
  },
  scrollItemContainer: {
    backgroundColor: colors.white,
    padding: 8,
    borderRadius: 4,
  },
  itemContainer: {
    flexDirection: 'row',
    marginRight: 8,
    overflow: 'hidden',
  },
  itemIconWrapper: {
    marginRight: 4,
    borderWidth: 2,
    borderColor: colors.green2,
    height: 30,
    width: 30,
    borderRadius: 50,
    borderStyle: 'dashed',
    alignItems: 'center',
    overflow: 'hidden',
  },
  itemTextWrapper: {
    flexDirection: 'column',
  },
  itemTextTitle: {
    ...globalText.smallText,
    fontWeight: 'bold',
  },
  itemTextDetail: {
    ...globalText.miniTextGray,
  },
});

export default FeedPreview;

const dummyWisata = [
  // {
  //   id: '1',
  //   kategori: 'Kuliner',
  //   nama_tempat: 'Mie Ayam ALIUNG',
  //   kecamatan: 'Sukarami',
  //   kota: 'Palembang',
  //   jarak: '1.23 km'
  // },
  {
    id: '2',
    kategori: 'Wisata',
    nama_tempat: "Wisata Religi Al-Qur'an Raksasa",
    kecamatan: 'Gandus',
    kota: 'Palembang',
    jarak: '5.12 km',
  },
  {
    id: '3',
    kategori: 'Masjid',
    nama_tempat: 'Masjid Agung',
    kecamatan: 'Ilir Barat',
    kota: 'Palembang',
    jarak: '2.27 km',
  },
  {
    id: '4',
    kategori: 'Kuliner',
    nama_tempat: 'Palembang Lamonde',
    kecamatan: 'Bukit Kecil',
    kota: 'Palembang',
    jarak: '1.81 km',
  },
  // {
  //   id: '5',
  //   kategori: 'Masjid',
  //   nama_tempat: 'Masjid Al Islam Muhammad Cheng Hoo',
  //   kecamatan: 'Seberang Ulu I',
  //   kota: 'Palembang',
  //   jarak: '1.43 km'
  // }
];
