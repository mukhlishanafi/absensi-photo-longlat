import React from 'react';
import { View, Text, StyleSheet } from "react-native";
import { normalize } from 'react-native-elements';

import colors from '../../constants/colors';

class RekapTable extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    // console.warn('rekap:', this.props)
    return (
      <View style={{ flexDirection: 'row', borderWidth: 1, borderBottomWidth: 0, borderColor: colors.gray2 }}>
        <View style={{ backgroundColor: colors.gray1, padding: 8, width: '75%' }}>
          <Text style={{ fontSize: normalize(10) }}>{this.props.category}</Text>
        </View>
        <View style={{ padding: 8, width: '25%', borderLeftWidth: 1, borderColor: colors.gray2 }}>
          <Text style={{ textAlign: 'center' }}>{this.props.value}</Text>
        </View>
      </View>
    )
  }
};

const styles = StyleSheet.create({

});

export default RekapTable;
