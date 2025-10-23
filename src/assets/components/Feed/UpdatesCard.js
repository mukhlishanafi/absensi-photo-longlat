import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { normalize } from 'react-native-elements';

import { width } from '../../constants/constants';
import colors from '../../constants/colors';
import TouchableItem from '../TouchableItem';

const UpdatesCard = ({ navigation, item, bookmarkHandler }) => {
  return (
    <View style={{ borderRadius: 4, elevation: 5, overflow: 'hidden', marginBottom: 8 }}>
      <View>
        <ImageBackground source={{ uri: item.imageUrl }} style={{ width: '100%', height: width * 0.5 - 16 }} resizeMode='cover'>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 8, paddingTop: 8 }}>
            <View style={{ backgroundColor: colors.blue0, width: '35%', height: 28, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ color: colors.blue3, fontSize: normalize(12) }}>{item.category}</Text>
            </View>
            <TouchableItem onPress={bookmarkHandler}>
              <MaterialIcons name={item.bookmarked ? 'bookmark' : 'bookmark-border'} size={normalize(20)} color={colors.white} />
            </TouchableItem>
          </View>
        </ImageBackground>
      </View>
      <View style={{ backgroundColor: colors.white, paddingHorizontal: 8 }}>
        <View style={{ flexDirection: 'row', marginVertical: 4 }}>
          <MaterialIcons name='location-on' size={normalize(20)} color={colors.gray2} />
          <View>
            <Text style={{ fontSize: normalize(10), color: colors.gray2 }}>{item.location_name}</Text>
            <Text style={{ fontSize: normalize(10), color: colors.gray2 }}>{item.distance}</Text>
          </View>
        </View>
        <View style={{ marginVertical: 4 }}>
          <Text style={{ fontSize: normalize(12), fontWeight: 'bold' }}>
            {item.title}
          </Text>
          <Text style={{ fontSize: normalize(12) }}>
            {item.description}
          </Text>
        </View>
        <TouchableItem onPress={() => navigation.navigate('FeedDetails', { selectedId: item.id })}>
          <View>
            <Text style={{ alignSelf: 'center', marginVertical: 4, fontSize: normalize(12), fontWeight: 'bold', color: colors.blue2 }}>
              Lebih Lanjut
            </Text>
          </View>
        </TouchableItem>
        <View style={{ width: '100%', height: 1, backgroundColor: colors.gray2, alignSelf: 'center' }} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 4 }}>
          <TouchableItem onPress={() => { }}>
            <View style={{ flexDirection: 'row' }}>
              <MaterialCommunityIcons name='thumb-up-outline' size={normalize(20)} color={colors.gray2} style={{ marginRight: 8 }} />
              <Text style={{ fontSize: normalize(12), color: colors.gray2 }}>760</Text>
            </View>
          </TouchableItem>
          <MaterialIcons.Button onPress={() => { }} name='share' size={normalize(20)} color={colors.gray2} backgroundColor='transparent' />
        </View>
      </View>
    </View>
  )
};

const styles = StyleSheet.create({

});

export default UpdatesCard;
