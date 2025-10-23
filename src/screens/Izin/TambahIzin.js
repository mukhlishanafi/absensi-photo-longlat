import React from 'react';
import { View, Text, StyleSheet, ScrollView, DatePickerAndroid, TouchableWithoutFeedback, TextInput } from 'react-native';
import { Picker } from '@react-native-community/picker';
import moment from 'moment';

import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import Beta from '../../assets/components/Beta';
import { normalize } from 'react-native-elements';
import colors from '../../assets/constants/colors';

class TambahIzin extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
      endLoading: false,
      currentPage: 1,
      period_id: 1,
      onMomentumScrollBegin: true,
      periodList: [],
      selectedPeriod: null,
      pickerModal: false,
      rank: {},

      // New state
      startDate: '',
      endDate: '',
      category: '',
    }
  }

  async selectDate(type) {
    try {
      const { action, year, month, day } = await DatePickerAndroid.open({
        date: this.state.startDate ? this.state.startDate : new Date(),
        mode: 'default',
      });
      if (action !== DatePickerAndroid.dismissedAction) {
        let tanggal = new Date(year, month, day)
        if (type === 'start') {
          this.setState({ startDate: moment(tanggal).format("ddd, D MMM YYYY") })
        } else if (type === 'end') {
          this.setState({ endDate: moment(tanggal).format("ddd, D MMM YYYY") })
        }
      }
    } catch ({ code, message }) {
      console.warn('Cannot open date picker', message);
    }
  }

  render() {
    // const { show, date, mode } = this.state;
    // const { user } = this.props.userContext.user;
    moment.locale('id')

    return (
      <>
        <CustomHeader
          title='Tambah Izin Siabuh'
          goBack={() => this.props.navigation.goBack()}
        />
        <ScrollView>
          {/* Form */}
          <View style={{ margin: 8 }}>
            <Text style={{ fontSize: normalize(10), fontWeight: 'bold', color: colors.gray3 }}>
              Izin dari tanggal
            </Text>
            <TouchableWithoutFeedback onPress={() => this.selectDate("start")}>
              <View style={{ height: 40, borderWidth: 1, borderColor: colors.gray1, borderRadius: 8, justifyContent: 'center' }}>
                <Text style={{ fontSize: normalize(10), color: this.state.startDate ? '' : colors.gray2, marginLeft: 8 }}>
                  {this.state.startDate !== "" ? this.state.startDate : 'Masukkan tanggal mulai izin'}
                </Text>
              </View>
            </TouchableWithoutFeedback>
          </View>

          <View style={{ margin: 8 }}>
            <Text style={{ fontSize: normalize(10), fontWeight: 'bold', color: colors.gray3 }}>
              Izin sampai tanggal
          </Text>
            <TouchableWithoutFeedback onPress={() => this.selectDate("end")}>
              <View style={{ height: 40, borderWidth: 1, borderColor: colors.gray1, borderRadius: 8, justifyContent: 'center' }}>
                <Text style={{ fontSize: normalize(10), color: this.state.endDate ? '' : colors.gray2, marginLeft: 8 }}>
                  {this.state.endDate !== "" ? this.state.endDate : 'Masukkan tanggal selesai izin'}
                </Text>
              </View>
            </TouchableWithoutFeedback>
          </View>

          <View style={{ margin: 8 }}>
            <Text style={{ fontSize: normalize(10), fontWeight: 'bold', color: colors.gray3 }}>
              Kategori
          </Text>
            <View style={{ borderWidth: 1, borderColor: colors.gray1, borderRadius: 8 }}>
              <Picker
                style={{ borderWidth: 1, borderColor: 'red' }}
                selectedValue={this.state.category}
                onValueChange={(itemValue, itemIndex) =>
                  this.setState({ category: itemValue })}
              >
                <Picker.Item label="Dinas Luar Kota" value="dinas" />
                <Picker.Item label="Sakit" value="sakit" />
                <Picker.Item label="Safar" value="safar" />
              </Picker>
            </View>
          </View>

          <View style={{ margin: 8 }}>
            <Text style={{ fontSize: normalize(10), fontWeight: 'bold', color: colors.gray3 }}>
              Keterangan
          </Text>
            <TextInput
              numberOfLines={4}
              style={{ padding: 8, borderWidth: 1, borderColor: colors.gray1, borderRadius: 8 }}
            />
          </View>

          <View style={{ margin: 8, padding: 8, borderRadius: 8, backgroundColor: colors.blue2, justifyContent: 'center', alignItems: 'center' }}>
            <TouchableItem onPress={() => { }}>
              <Text style={{ fontSize: normalize(12), color: colors.white }}>Kirim</Text>
            </TouchableItem>
          </View>

        </ScrollView>
        <Beta />
      </>
    );
  }
};

const styles = StyleSheet.create({

});

export default TambahIzin;
