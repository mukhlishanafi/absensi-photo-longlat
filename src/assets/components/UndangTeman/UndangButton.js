import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

import TouchableItem from '../TouchableItem';
import { storageUrl3 } from '../../constants/constants';
import colors from '../../constants/colors';
import { globalText } from '../../globalStyles';

const UndangButton = ({ user, shareLink, loginHandler }) => {
  return (
    <TouchableItem onPress={user ? () => shareLink(`${storageUrl3}/register/${user.unique_code}`) : loginHandler}>
      <View style={styles.buttonWrapper}>
        <Text style={styles.buttonText}>UNDANG TEMAN SEKARANG</Text>
      </View>
    </TouchableItem>
  )
};

const styles = StyleSheet.create({
  buttonWrapper: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: colors.blue2,
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonText: {
    ...globalText.regularTextWhite
  },
});

export default UndangButton;
