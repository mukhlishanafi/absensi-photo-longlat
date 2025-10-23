import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

import CaraKerja from './CaraKerja';
import Syarat from './Syarat';
import colors from '../../constants/colors';
import { globalText } from '../../globalStyles';
import TouchableItem from '../TouchableItem';
import { width } from '../../constants/constants';
import { normalize } from 'react-native-elements';

const TabInfo = ({ tabHandler, tab, tabRef, setSelectedType }) => {
  return (
    <View style={styles.container}>
      <View style={styles.tabHeaderContainer}>
        <TouchableItem onPress={() => tabHandler('cara')}>
          <View style={[styles.tabHeaderWrapper, { borderBottomColor: tab === 'cara' ? colors.blue2 : colors.grayText1 }]}>
            <Text style={tab === 'cara' ? styles.tabActiveText : styles.tabInactiveText}>Cara Kerja</Text>
          </View>
        </TouchableItem>

        <TouchableItem onPress={() => tabHandler('syarat')}>
          <View style={[styles.tabHeaderWrapper, { borderBottomColor: tab === 'syarat' ? colors.blue2 : colors.grayText1 }]}>
            <Text style={tab === 'syarat' ? styles.tabActiveText : styles.tabInactiveText}>Syarat dan Ketentuan</Text>
          </View>
        </TouchableItem>
      </View>

      <ScrollView
        ref={tabRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onMomentumScrollEnd={setSelectedType}
      >
        <CaraKerja />
        <Syarat />
      </ScrollView>

    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
    backgroundColor: colors.white,
    flex: 1,
    paddingBottom: 24
  },
  tabHeaderContainer: {
    flexDirection: 'row',
    height: 36,
    marginBottom: 8
  },
  tabHeaderWrapper: {
    flexDirection: 'row',
    // width: '50%',
    width: width / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    paddingVertical: 8,
  },
  tabActiveText: {
    ...globalText.regularTextBlue,
    fontSize: normalize(11),
  },
  tabInactiveText: {
    ...globalText.regularTextGray,
    fontSize: normalize(11),
  },
});

export default TabInfo;
