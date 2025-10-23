import React from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Picker } from '@react-native-community/picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { normalize } from 'react-native-elements';
import Axios from 'axios';

import CustomHeader from '../../assets/components/CustomHeader';
import Beta from '../../assets/components/Beta';
import RekapTable from '../../assets/components/Riwayat/RekapTable';
import TouchableItem from '../../assets/components/TouchableItem';
import colors from '../../assets/constants/colors';
import { baseUrl2, width } from '../../assets/constants/constants';
import { globalText } from '../../assets/globalStyles';

class Rekap extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      tab: 'rekap',
      kategori: 'semua',
      periodId: 1,
      filterModal: false,

      data: [],
      rekap: [],
      periodList: [],
      // period_id: 1,
      // selectedPeriod: null,
      rank: {},
      refreshing: false,
    }
  }

  componentDidMount() {
    // this.getPeriodList()
  }

  async getPeriodList() {
    try {
      // const userData = this.props.userContext.user2;
      const res = await Axios.get(`${baseUrl2}/daftar-periode`)
      // console.warn('periodlist: ', res)
      this.setState({ periodList: res.data.periode })
      this.getSettingForToday();
    } catch (err) {
      console.warn('periodlist: ', err.message)
    }
  }

  async getSettingForToday() {
    try {
      const res = await Axios.get(`${baseUrl2}/setting-presensi`)
      // console.warn('setting: ', res)
      // const index = this.state.periodList.findIndex((val) => val.id == res.data.period_id)
      // const selectedPeriod = this.state.periodList[index];
      this.setState({ periodId: res.data.setting.period_id })
      this.getHistory(res.data.setting.period_id)

    } catch (error) {
      console.warn('setting: ', err)

    }
  }

  async getHistory(period_id) {
    try {
      const user2 = this.props.userContext.user2;
      const history = await Axios.post(`${baseUrl2}/history-presensi`, {
        user_id: user2.user.id,
        period_id,
      }, {
        headers: {
          Authorization: `Bearer ${user2.token.token}`
        }
      })
      // console.warn('history data: ', history)
      //!underconstruction this.getRanking(period_id)
      this.getRekap(period_id)
      return this.setState({ data: history.data.data })
    } catch (err) {
      console.warn('history: ', err.message)
    }
  }

  // getRanking(period_id) {
  //   const user2 = this.props.userContext.user2;
  //   Axios.post(`${baseUrl2}/get-rangking`, {
  //     no_identitas: user2.no_identitas,
  //     tahun: moment().year(),
  //     bulan: moment().month(),
  //     period_id
  //   })
  //     .then((res) => {
  //       // console.warn('rank: ', res)
  //       if (res.data.response_code === "00") {
  //         return this.setState({ rank: res.data.data })
  //       }
  //     })
  //     .catch((err) => console.warn('rank: ', err.message))
  // }

  async getRekap(period_id) {
    try {
      const user2 = this.props.userContext.user2
      const rekap = await Axios.post(`${baseUrl2}/presensi/rekap-presensi`, {
        user_id: user2.user.id,
        period_id,
      }, {
        headers: {
          Authorization: `Bearer ${user2.token.token}`
        }
      })
      // console.warn('data rekap: ', rekap.data.data)
      return this.setState({ rekap: rekap.data.data, refreshing: false })
    } catch (err) {
      console.warn('rekap: ', err)
      this.setState({ refreshing: false })
    }
  }

  filterHandler(period_id) {
    this.setState({ isLoading: true, periodId: period_id })
    this.getHistory(period_id)
  }

  refreshComponent = () => {
    this.setState({ refreshing: true }, () => {
      this.getRekap(this.state.periodId)
    })
  }

  render() {
    const dataRekap = this.state.rekap;
    // console.warn('periode: ', this.state.periodId)
    return (
      <View style={{ backgroundColor: colors.grayBack1, flex: 1 }}>
        <ScrollView
        // refreshControl={
        //   <RefreshControl refreshing={this.state.refreshing} onRefresh={this.refreshComponent} />
        // }
        >
          {/* Header */}
          <CustomHeader
            title='Rekap Kehadiran'
            goBack={() => this.props.navigation.navigate('MenuProfil')}
          />

          {/* Tab Rekap + Detail Rekap */}
          <View style={{ flexDirection: 'row', height: 36 }}>
            <TouchableItem onPress={() => this.props.navigation.navigate('Rekap')}>
              <View style={{ flexDirection: 'row', width: width * 0.5, alignItems: 'center', justifyContent: 'center', borderBottomColor: this.state.tab === 'rekap' ? colors.blue2 : colors.grayText1, borderBottomWidth: 1 }}>
                <Text style={this.state.tab === 'rekap' ? globalText.regularTextBlue : globalText.regularTextGray}>Rekap</Text>
              </View>
            </TouchableItem>

            <TouchableItem onPress={() => this.props.navigation.navigate('DetailRekap')}>
              <View style={{ flexDirection: 'row', width: width * 0.5, alignItems: 'center', justifyContent: 'center', borderBottomColor: this.state.tab === 'detail' ? colors.blue2 : colors.grayText1, borderBottomWidth: 1 }}>
                <Text style={this.state.tab === 'detail' ? globalText.regularTextBlue : globalText.regularTextGray}>Detail Kehadiran</Text>
              </View>
            </TouchableItem>
          </View>

          {/* Filter Periode */}
          <View style={{ flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginTop: 8, borderRadius: 8 }}>
            <View style={{ height: 40, borderWidth: 1, borderColor: colors.blue2, width: width * 0.78, borderRadius: 8, backgroundColor: colors.white, }}>
              <Picker selectedValue={this.state.periodId} onValueChange={(periode) => this.filterHandler(periode)} style={{ height: 40 }} >
                {this.state.periodList.map((item, index) =>
                  <Picker.Item
                    key={index.toString()}
                    color={colors.blue3}
                    label={`${moment(item.date_start).format('LL')} - ${moment(item.date_end).format('LL')}`}
                    value={item.id}
                  />
                )}
              </Picker>
            </View>
            <Ionicons.Button
              // onPress={() => this.setState({ filterModal: true })}
              onPress={() => { }}
              name="ios-funnel" size={normalize(16)} color={colors.blue2} backgroundColor='transparent' underlayColor='transparent' >
              <Text style={{ fontSize: normalize(12), color: colors.blue2 }}>Filter</Text>
            </Ionicons.Button>
          </View>

          {/* Akumulasi absensi subuh per bulan */}
          <View style={{ margin: 8, padding: 8 }}>
            <Text style={globalText.regularText}>Akumulasi Absensi Subuh per Periode</Text>

            <RekapTable category={'SANGAT BAIK'} value={dataRekap.sangat_baik} />
            <RekapTable category={'BAIK'} value={dataRekap.baik} />
            <RekapTable category={'CUKUP BAIK'} value={dataRekap.cukup_baik} />
            <RekapTable category={'IZIN'} value={dataRekap.izin} />
            <RekapTable category={'TIDAK ABSEN'} value={dataRekap.tidak_hadir} />
            <View style={{ borderColor: colors.gray2, borderTopWidth: 1, marginBottom: 16 }} />

            <RekapTable category={'TOTAL KEHADIRAN'} value={dataRekap.total_kehadiran} />
            <RekapTable category={'PERSENTASE KEHADIRAN'} value={dataRekap.presentase_kehadiran == 'NaN' ? '0 %' : `${dataRekap.presentase_kehadiran} %`} />
            <RekapTable category={'POIN ABSENSI'} value={dataRekap.poin_absensi} />
            <View style={{ borderColor: colors.gray2, borderTopWidth: 1 }} />

          </View>
          <Beta />
        </ScrollView>
      </View>
    );
  }
};

const styles = StyleSheet.create({

});

export default Rekap;
