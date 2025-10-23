import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {normalize} from 'react-native-elements';
import Entypo from 'react-native-vector-icons/Entypo';

import {globalText} from '../../globalStyles';
import TouchableItem from '../TouchableItem';
import colors from '../../constants/colors';
import {width} from '../../constants/constants';

const BeritaArticle = ({previewNews, navigation}) => {
  return (
    <View style={styles.container}>
      <Text style={globalText.smallTextGray}>BERITA SIABUH</Text>

      {previewNews.map((item, index) => {
        return (
          <View key={index.toString()}>
            <TouchableItem
              onPress={() =>
                navigation.navigate('AbsensiStack', {
                  screen: 'ArticleDetails',
                  params: {
                    data: item,
                    type: 'Berita Siabuh',
                  },
                })
              }>
              <View style={styles.newsWrapper}>
                <View style={styles.newsTextWrapper}>
                  <Text style={styles.newsNumberText}>{index + 1}.</Text>
                  <View style={{width: width * 0.8}}>
                    <Text
                      style={globalText.smallText}
                      numberOfLines={2}
                      ellipsizeMode="tail">
                      {item.judul}
                    </Text>
                    <Text
                      style={globalText.smallTextGray}
                      numberOfLines={2}
                      ellipsizeMode="tail">
                      {item.deskripsi}
                    </Text>
                  </View>
                </View>
                <Entypo
                  name="chevron-right"
                  size={normalize(12)}
                  color={colors.gray2}
                  style={styles.newsIcon}
                />
              </View>
            </TouchableItem>
            <View style={styles.newsSeparator} />
          </View>
        );
      })}

      <TouchableItem
        onPress={() =>
          navigation.navigate('AbsensiStack', {
            screen: 'Berita',
            params: {type: 'Berita'},
          })
        }>
        <View style={styles.otherWrapper}>
          <View style={styles.otherTextWrapper}>
            <Text style={globalText.smallTextBlue}>Tampilkan Lainnya</Text>
          </View>
          <Entypo
            name="chevron-right"
            size={normalize(12)}
            color={colors.gray2}
            style={styles.otherIcon}
          />
        </View>
      </TouchableItem>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 8,
  },
  newsWrapper: {
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  newsSeparator: {
    backgroundColor: colors.grayText1,
    width: '98%',
    height: 1,
    alignSelf: 'center',
  },
  newsTextWrapper: {
    flexDirection: 'row',
  },
  newsNumberText: {
    ...globalText.smallTextGray,
    marginHorizontal: 8,
  },
  newsIcon: {
    alignSelf: 'center',
    marginRight: 8,
  },
  otherWrapper: {
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  otherTextWrapper: {
    alignItems: 'center',
    paddingTop: 8,
    marginLeft: 28,
    paddingBottom: 16,
  },
  otherIcon: {
    alignSelf: 'center',
    marginRight: 8,
  },
});

export default BeritaArticle;
