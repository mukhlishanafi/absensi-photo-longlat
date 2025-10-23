import React from 'react';
import {View, StyleSheet} from 'react-native';

import colors from '../../constants/colors';

const HeaderContainer = ({children}) => {
  return <View style={styles.container}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.blue2,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
});

export default HeaderContainer;
