import React from 'react';
import { View, Text, StyleSheet, ImageBackground, Image } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { normalize } from 'react-native-elements';
import moment from 'moment';

import { globalText } from '../../globalStyles';
import colors from '../../constants/colors';
import { width } from '../../constants/constants';

const ExploreCard = ({ type, item, likeButtonHandler }) => {
  if (type == 'gotong') {
    return (
      <View style={{ backgroundColor: colors.grayBack1, margin: 8, borderWidth: 1, borderColor: colors.gray2, borderRadius: 8, overflow: 'hidden' }}>
        <View style={{ backgroundColor: colors.blue3, alignItems: 'center', justifyContent: 'center', paddingVertical: 4 }}>
          <Text style={{ fontSize: normalize(10), color: colors.white }}>Gotong Royong</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 8, marginVertical: 4 }}>
          <View>
            <Text style={{ fontSize: normalize(10), fontWeight: 'bold' }}>{item.userName}</Text>
            <Text style={{ fontSize: normalize(10), color: colors.gray3 }}>{item.userJob}</Text>
          </View>
          <View>
            <Text style={{ fontSize: normalize(10), color: colors.grayText1 }}>
              {moment().format('Do MMMM YYYY, h:mm:ss')}
            </Text>
            <Text style={{ ...globalText.smallText, textAlign: 'right' }}>Bukit Kecil, Palembang</Text>
          </View>
        </View>
        <View style={{ backgroundColor: colors.gray2, width: '98%', height: 1, alignSelf: 'center' }} />
        <View style={{ margin: 8, marginBottom: 0, borderRadius: 8, overflow: 'hidden' }}>
          <ImageBackground
            // imageStyle={{ width: '100%', height: width - 32, transform: [{ rotate: '90deg' }] }}
            source={require('../../images/gotong_royong1.png')}
            style={{ width: width - 32, height: width * 0.3 }}
            resizeMode='cover'
            resizeMethod='resize'
          >
            <View style={{ position: 'absolute', top: 0, left: 0, backgroundColor: colors.sebelum, paddingHorizontal: 16, paddingVertical: 4, borderBottomRightRadius: 40 }}>
              <Text style={globalText.smallTextWhite}>Sebelum</Text>
            </View>
          </ImageBackground>
        </View>
        <View style={{ margin: 8, marginTop: 4, borderRadius: 8, overflow: 'hidden' }}>
          <ImageBackground
            // imageStyle={{ width: '100%', height: width - 32, transform: [{ rotate: '90deg' }] }}
            source={require('../../images/gotong_royong2.png')}
            style={{ width: width - 32, height: width * 0.3 }}
            resizeMode='cover'
            resizeMethod='resize'
          >
            <View style={{ position: 'absolute', top: 0, left: 0, backgroundColor: colors.setelah, paddingHorizontal: 16, paddingVertical: 4, borderBottomRightRadius: 40 }}>
              <Text style={globalText.smallTextWhite}>Sesudah</Text>
            </View>
          </ImageBackground>
        </View>
      </View>
    )
  } else {
    return (
      <View style={{ marginHorizontal: 8, marginBottom: 8, borderWidth: 1, borderColor: colors.gray2, borderRadius: 8, overflow: 'hidden' }}>
        <View style={{ backgroundColor: colors.green2, justifyContent: 'center', alignItems: 'center', paddingVertical: 4 }}>
          <Text style={{ fontSize: normalize(10), color: colors.white }}>{item.category}</Text>
        </View>
        <View style={{ backgroundColor: colors.white, paddingHorizontal: 8 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 8 }}>
            <View>
              <Text style={{ fontSize: normalize(10) }}>{item.userName}</Text>
              <Text style={{ fontSize: normalize(10), color: colors.gray3 }}>{item.userJob}</Text>
            </View>
            <View style={{ justifyContent: 'center' }}>
              <Text style={{ fontSize: normalize(10), color: colors.gray2 }}>{item.created_at}</Text>
            </View>
          </View>
          <Image source={require('../../images/absensi.png')} style={{ width: '100%', height: width * 0.3, resizeMode: 'cover' }} />
          <View style={{ width: '100%', backgroundColor: colors.gray2, height: 1, marginTop: 16 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 2 }}>
            <MaterialCommunityIcons.Button name='thumb-up' color={colors.blue3} backgroundColor='transparent' onPress={likeButtonHandler}>
              <Text>{item.like_count}</Text>
            </MaterialCommunityIcons.Button>
          </View>
        </View>
      </View>
    )
  }
};

const styles = StyleSheet.create({

});

export default ExploreCard;
