import React from 'react';
import {View, Text, StyleSheet, StatusBar} from 'react-native';

import colors from '../constants/colors';
import {globalText} from '../globalStyles';

const Beta = () => {
  return (
    <>
      <StatusBar />
      <View style={styles.container}>
        <Text style={styles.textContainer}>BETA ver.</Text>
      </View>
    </>
  );
  // return null
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: 48,
    width: 80,
    padding: 4,
    backgroundColor: colors.red,
    alignItems: 'center',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  textContainer: {
    ...globalText.smallTextWhite,
    fontWeight: 'bold',
  },
});

export default Beta;
