import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-community/picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { normalize } from 'react-native-elements';
import Axios from 'axios';
import moment from 'moment';

import { baseUrl2, width } from '../../assets/constants/constants';
import colors from '../../assets/constants/colors';
import CustomHeader from '../../assets/components/CustomHeader';
import { globalText } from '../../assets/globalStyles';
import TouchableItem from '../../assets/components/TouchableItem';
import Beta from '../../assets/components/Beta';

class DetailRekap extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      tab: 'rekap',
      kategori: 'semua',
      periodId: 1,
      periodeAwal: '2020-02-01',
      periodeAkhir: '2020-03-01',
      filterModal: false,

      data: [],
      dataGotong: [],
      rekap: [],
      periodList: [],
      // period_id: 1,
      // selectedPeriod: null,
      rank: {},
      isLoading: false,
      refreshing: false,
    }
    this.picker = React.createRef()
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
      // console.warn('gethis')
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
      this.getGotongHistory(period_id)
      return this.setState({ data: history.data.data })
    } catch (err) {
      console.warn('history: ', err.message)
      this.setState({ refreshing: false })
    }
  }

  async getGotongHistory(period_id) {
    try {
      const user2 = this.props.userContext.user2;
      const history = await Axios.post(`${baseUrl2}/gotong-royong/history`, {
        period_id,
      }, {
        headers: {
          Authorization: `Bearer ${user2.token.token}`
        }
      })
      // console.warn('gotong: ', history)
      return this.setState({ dataGotong: history.data.data, isLoading: false, refreshing: false })
    } catch (err) {
      console.warn('gotong: ', err)
      this.setState({ isLoading: false, refreshing: false })
    }
  }

  filterHandler(id) {
    // console.warn('filter: ', id)
    this.setState({ isLoading: true, periodId: id })
    this.getHistory(id)
  }

  refreshComponent = () => {
    this.setState({ refreshing: true }, () => {
      this.getSettingForToday()
    }
    )
  }

  presenceCategory(id) {
    if (id === 1) {
      return "CUKUP BAIK"
    } else if (id === 2) {
      return "BAIK"
    } else if (id === 3) {
      return "SANGAT BAIK"
    } else if (id === 5) {
      return "TIDAK DIHITUNG"
    } else {
      return ''
    }
  }

  presenceColor(id) {
    if (id === 1) {
      return colors.cukupbaik
    } else if (id === 2) {
      return colors.baik
    } else if (id === 3) {
      return colors.sangatbaik
    } else if (id === 5) {
      return colors.gray2
    } else {
      return ''
    }
  }

  render() {
    const dataPresence = this.state.data
    const dataGotong = this.state.dataGotong
    const combineData = dataPresence.concat(dataGotong)
    const dataDetail = this.state.kategori === 'sangatBaik'
      ? combineData.filter((item) => item.presence_category_id === 3)
      : this.state.kategori === 'baik'
        ? combineData.filter((item) => item.presence_category_id === 2)
        : this.state.kategori === 'cukupBaik'
          ? combineData.filter((item) => item.presence_category_id === 1)
          : this.state.kategori === 'gotongRoyong'
            ? combineData.filter((item) => item.gotong_royong_id)
            : combineData;
    dataDetail.sort((a, b) => a.created_at > b.created_at ? 1 : -1)
    // console.warn('data: ', dataDetail)
    // console.warn('dataGotong: ', this.state.dataGotong)

    return (
      <View style={{ backgroundColor: colors.grayBack1, flex: 1 }}>
        {/* Header */}
        <CustomHeader
          title='Rekap Kehadiran'
          goBack={() => this.props.navigation.navigate('MenuProfil')}
        />

        {/* Tab Rekap + Detail Rekap */}
        <View style={{ flexDirection: 'row', height: 36 }}>

          <TouchableItem onPress={() => this.props.navigation.navigate('Rekap')}>
            <View style={{ flexDirection: 'row', width: width * 0.5, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.grayText1, borderBottomWidth: 1 }}>
              <Text style={globalText.regularTextGray}>Rekap</Text>
            </View>
          </TouchableItem>

          <TouchableItem onPress={() => this.props.navigation.navigate('DetailRekap')}>
            <View style={{ flexDirection: 'row', width: width * 0.5, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.blue2, borderBottomWidth: 1 }}>
              <Text style={globalText.regularTextBlue}>Detail Kehadiran</Text>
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
            disabled={true}
            onPress={() => { }}
            name="ios-funnel" size={normalize(16)} color={colors.blue2} backgroundColor='transparent' underlayColor='transparent' >
            <Text style={{ fontSize: normalize(12), color: colors.blue2 }}>Filter</Text>
          </Ionicons.Button>
        </View>

        {/* Filter Kategori */}
        <View>
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ height: 24, marginVertical: 8, paddingHorizontal: 8 }}
          >
            <TouchableItem onPress={() => this.setState({ kategori: 'semua' })}>
              <View style={{ marginRight: 8, backgroundColor: this.state.kategori === 'semua' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 2 }}>
                <Text style={{ ...globalText.smallText, color: this.state.kategori === 'semua' ? colors.white : colors.blue2 }}>Semua</Text>
              </View>
            </TouchableItem>
            <TouchableItem onPress={() => this.setState({ kategori: 'sangatBaik' })}>
              <View style={{ marginRight: 8, backgroundColor: this.state.kategori === 'sangatBaik' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 2 }}>
                <Text style={{ ...globalText.smallText, color: this.state.kategori === 'sangatBaik' ? colors.white : colors.blue2 }}>Sangat Baik</Text>
              </View>
            </TouchableItem>
            <TouchableItem onPress={() => this.setState({ kategori: 'baik' })}>
              <View style={{ marginRight: 8, backgroundColor: this.state.kategori === 'baik' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 2 }}>
                <Text style={{ ...globalText.smallText, color: this.state.kategori === 'baik' ? colors.white : colors.blue2 }}>Baik</Text>
              </View>
            </TouchableItem>
            <TouchableItem onPress={() => this.setState({ kategori: 'cukupBaik' })}>
              <View style={{ marginRight: 8, backgroundColor: this.state.kategori === 'cukupBaik' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 2 }}>
                <Text style={{ ...globalText.smallText, color: this.state.kategori === 'cukupBaik' ? colors.white : colors.blue2 }}>Cukup Baik</Text>
              </View>
            </TouchableItem>
            <TouchableItem onPress={() => this.setState({ kategori: 'gotongRoyong' })}>
              <View style={{ marginRight: 8, backgroundColor: this.state.kategori === 'gotongRoyong' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 2 }}>
                <Text style={{ ...globalText.smallText, color: this.state.kategori === 'gotongRoyong' ? colors.white : colors.blue2 }}>Gotong Royong</Text>
              </View>
            </TouchableItem>
          </ScrollView>
        </View>

        {/* Detail absensi */}
        <View style={{ marginHorizontal: 8, padding: 8 }}>
          <Text style={globalText.regularText}>Detail Absensi</Text>

          <FlatList
            contentContainerStyle={{ paddingBottom: 180 }}
            data={dataDetail}
            // data={dataDummy}
            refreshing={this.state.refreshing}
            onRefresh={this.refreshComponent}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (
              item.presence_category_id === 5
                ? <>
                  <View style={{ flexDirection: 'row', backgroundColor: colors.gray2, width: '100%', padding: 8, alignItems: 'center', borderRadius: 8 }}>
                    <View style={{ height: 30, width: 30, borderRadius: 15, backgroundColor: colors.gray3, justifyContent: 'center', alignItems: 'center', marginRight: 8 }}>
                      <Text style={{ color: colors.white, fontSize: normalize(12) }}>{moment(item.created_at).format('DD')}</Text>
                    </View>
                    <Text style={{ color: colors.white, fontSize: normalize(10) }}>Tidak Absen</Text>
                  </View>
                  <View style={{ backgroundColor: colors.grayBack1, width: '100%', height: 0.5, alignSelf: 'center', marginBottom: 4 }} />
                </>
                : item.gotong_royong_id
                  ? item.waktu_foto_sesudah || item.skor
                    ? <>
                      <View style={{ flexDirection: 'row', backgroundColor: colors.white, width: '100%', padding: 8, alignItems: 'center', justifyContent: 'space-between', borderRadius: 8 }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View style={{ height: 30, width: 30, borderRadius: 15, backgroundColor: colors.gray3, justifyContent: 'center', alignItems: 'center', marginRight: 8 }}>
                            <Text style={{ color: colors.white, fontSize: normalize(12) }}>{moment(item.created_at).format('DD')}</Text>
                          </View>
                          <View>
                            <Text style={{ fontSize: normalize(10), fontWeight: 'bold' }}>{moment(item.waktu_foto_sebelum).format('k:mm:ss')} - {item.waktu_foto_sesudah ? moment(item.waktu_foto_sesudah).format('k:mm:ss') : 'belum selesai'}</Text>
                            <Text style={{ fontSize: normalize(10), color: colors.blue2, fontWeight: 'bold' }}>{item.skor}{" "}
                              <Text style={{ fontSize: normalize(8), color: colors.gray2 }}>POIN</Text>
                            </Text>
                          </View>
                        </View>
                        <View style={{ width: 96, backgroundColor: colors.blue3, alignItems: 'center', justifyContent: 'center', borderRadius: 4 }}>
                          <Text style={{ fontSize: normalize(10), color: colors.white, textAlign: 'center' }}>GOTONG ROYONG</Text>
                        </View>
                      </View>
                      <View style={{ backgroundColor: colors.grayBack1, width: '100%', height: 0.5, alignSelf: 'center', marginBottom: 4 }} />
                    </>
                    : <>
                      <View style={{ flexDirection: 'row', backgroundColor: colors.gray2, width: '100%', padding: 8, alignItems: 'center', borderRadius: 8 }}>
                        <View style={{ height: 30, width: 30, borderRadius: 15, backgroundColor: colors.gray3, justifyContent: 'center', alignItems: 'center', marginRight: 8 }}>
                          <Text style={{ color: colors.white, fontSize: normalize(12) }}>{moment(item.created_at).format('DD')}</Text>
                        </View>
                        <Text style={{ color: colors.white, fontSize: normalize(10) }}>Tidak Upload Foto Sesudah Gotong-Royong</Text>
                      </View>
                      <View style={{ backgroundColor: colors.grayBack1, width: '100%', height: 0.5, alignSelf: 'center', marginBottom: 4 }} />
                    </>
                  : <>
                    <View style={{ flexDirection: 'row', backgroundColor: colors.white, width: '100%', padding: 8, alignItems: 'center', justifyContent: 'space-between', borderRadius: 8 }}>
                      <View style={{ flexDirection: 'row' }}>
                        <View style={{ height: 30, width: 30, borderRadius: 15, backgroundColor: colors.gray3, justifyContent: 'center', alignItems: 'center', marginRight: 8 }}>
                          <Text style={{ color: colors.white, fontSize: normalize(12) }}>{moment(item.created_at).format('DD')}</Text>
                        </View>
                        <View>
                          <Text style={{ fontSize: normalize(10), fontWeight: 'bold' }}>{item.waktu_presensi}</Text>
                          <Text style={{ fontSize: normalize(10), color: colors.blue2, fontWeight: 'bold' }}>{item.skor}{" "}
                            <Text style={{ fontSize: normalize(8), color: colors.gray2 }}>POIN</Text>
                          </Text>
                        </View>
                      </View>
                      <View style={{ width: 96, backgroundColor: this.presenceColor(item.presence_category_id), alignItems: 'center', justifyContent: 'center', borderRadius: 4 }}>
                        <Text style={{ fontSize: normalize(10), color: colors.white, textAlign: 'center' }}>{this.presenceCategory(item.presence_category_id)}</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: colors.grayBack1, width: '100%', height: 0.5, alignSelf: 'center', marginBottom: 4 }} />
                  </>
            )}
            ListEmptyComponent={this.state.isLoading
              ? <ActivityIndicator style={{ paddingTop: 16 }} size='large' color={colors.blue2} />
              : <View style={{ paddingTop: 24, alignItems: 'center' }}>
                <View style={{ width: 80, height: 80, padding: 8, backgroundColor: colors.gray1, borderRadius: 80, alignItems: 'center', justifyContent: 'center' }}>
                  <MaterialCommunityIcons name='text-box-outline' size={56} color={colors.white} />
                </View>
                <Text style={{ ...globalText.smallTextGray, textAlign: 'center', marginVertical: 8 }}>
                  Anda tidak memiliki data Absensi Subuh {'\n'} pada periode ini
              </Text>
              </View>}
          />
        </View>
        <Beta />
      </View>
    );
  }
};

const styles = StyleSheet.create({

});

export default DetailRekap;
