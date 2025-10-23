import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

import { width } from '../../constants/constants';

const HeaderBackground = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../images/undang.jpg')}
        style={styles.image}
        resizeMethod='resize'
      />
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: -32
  },
  image: {
    width: width * 1.25,
    height: width * 0.7,
    resizeMode: 'stretch',
    borderBottomLeftRadius: width / 6,
    borderBottomRightRadius: width / 6
  },
});

export default HeaderBackground;
