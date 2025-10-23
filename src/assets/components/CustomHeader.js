import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {normalize} from 'react-native-elements';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import Ionicons from 'react-native-vector-icons/Ionicons';

import TouchableItem from './TouchableItem';
import colors from '../constants/colors';

const CustomHeader = ({
  children,
  type,
  goBack,
  bookmarkHandler,
  bookmarkState,
  title,
  backgroundColor,
  izinHandler,
  riwayatHandler,
}) => {
  if (type === 'FeedDetails') {
    return (
      <View style={styles.containerTransparent}>
        <TouchableItem onPress={goBack}>
          <MaterialIcons
            name="arrow-back"
            size={normalize(20)}
            color={colors.white}
          />
        </TouchableItem>
        <TouchableItem onPress={bookmarkHandler}>
          <MaterialIcons
            name={bookmarkState ? 'bookmark' : 'bookmark-border'}
            size={normalize(20)}
            color={colors.white}
          />
        </TouchableItem>
      </View>
    );
  } else if (type === 'UndangTeman') {
    return (
      <View style={styles.containerTransparent}>
        <TouchableItem onPress={goBack}>
          <MaterialIcons
            name="arrow-back"
            size={normalize(20)}
            color={colors.dark}
          />
        </TouchableItem>
        <Text style={styles.titleTextBlack}>{title}</Text>
        <View style={styles.balancer} />
      </View>
    );
  } else if (type === 'Izin') {
    return (
      <View
        style={{
          ...styles.izinHeaderContainer,
          backgroundColor: backgroundColor ? backgroundColor : colors.blue2,
        }}>
        <View style={styles.wrapperLeft}>
          <TouchableItem onPress={goBack}>
            <MaterialIcons
              name="arrow-back"
              size={normalize(20)}
              color={colors.white}
            />
          </TouchableItem>
          <View style={styles.backSeparator} />
          <Text style={styles.titleTextWhite}>{title}</Text>
        </View>
        <TouchableItem onPress={izinHandler}>
          <View style={styles.izinWrapperRight}>
            <MaterialCommunityIcons
              name="plus-box-outline"
              size={normalize(24)}
              color={colors.white}
            />
          </View>
        </TouchableItem>
      </View>
    );
  } else if (type === 'Riwayat') {
    return (
      <View
        style={{
          ...styles.riwayatHeaderContainer,
          backgroundColor: backgroundColor ? backgroundColor : colors.blue2,
        }}>
        <View style={styles.wrapperLeft}>
          <TouchableItem onPress={goBack}>
            <MaterialIcons
              name="arrow-back"
              size={normalize(20)}
              color={colors.white}
            />
          </TouchableItem>
          <View style={styles.backSeparator} />
          <Text style={styles.titleTextWhite}>{title}</Text>
        </View>
        {/* <TouchableItem onPress={riwayatHandler} >
          <View style={{ padding: 16 }} >
            <MaterialCommunityIcons name="badge-account-horizontal-outline" size={normalize(24)} color={colors.white} />
          </View>
        </TouchableItem> */}
        <MaterialCommunityIcons.Button
          onPress={riwayatHandler}
          // style={{ padding: 16 }}
          underlayColor="rgba(0,0,0, 0.3)"
          backgroundColor="transparent"
          name="badge-account-horizontal-outline"
          size={normalize(20)}
          color={colors.white}>
          <Text style={{color: colors.white}}>Rekap</Text>
        </MaterialCommunityIcons.Button>
        {/* <MaterialCommunityIcons.Button
          name='chevron-right'
          backgroundColor='red'
          onPress={() => { }}
        >
          <Text style={{ color: colors.white }} >Rekap</Text>
        </MaterialCommunityIcons.Button> */}
        {/* {children} */}
      </View>
    );
  } else {
    return (
      <View
        style={{
          ...styles.headerContainer,
          backgroundColor: backgroundColor ? backgroundColor : colors.blue2,
        }}>
        <TouchableItem onPress={goBack}>
          <MaterialIcons
            name="arrow-back"
            size={normalize(20)}
            color={colors.white}
          />
        </TouchableItem>
        <View style={styles.backSeparator} />
        <Text style={styles.titleTextWhite}>{title}</Text>
        {children}
      </View>
    );
  }
};

const styles = StyleSheet.create({
  containerTransparent: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleTextBlack: {
    color: colors.dark,
    fontSize: normalize(12),
    marginLeft: 8,
  },
  titleTextWhite: {
    color: colors.white,
    fontSize: normalize(12),
    marginLeft: 8,
  },
  balancer: {
    height: normalize(20),
    width: normalize(20),
    backgroundColor: 'transparent',
  },
  izinHeaderContainer: {
    height: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  wrapperLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  izinWrapperRight: {
    padding: 16,
  },
  backSeparator: {
    height: '90%',
    width: 1,
    backgroundColor: colors.white,
    marginLeft: 8,
  },
  riwayatHeaderContainer: {
    overflow: 'hidden',
    height: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  headerContainer: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});

export default CustomHeader;
