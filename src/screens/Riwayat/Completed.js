import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TouchableWithoutFeedback, FlatList, ActivityIndicator, Platform, Modal } from 'react-native';
import { Picker } from '@react-native-community/picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Axios from 'axios';
import moment from 'moment';

import Beta from '../../assets/components/Beta';
import { baseUrl2, width, height } from '../../assets/constants/constants';
import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import colors from '../../assets/constants/colors';
import { globalText } from '../../assets/globalStyles';
import { normalize } from 'react-native-elements';

class Completed extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      // endLoading: false,
      // currentPage: 1,
      // onMomentumScrollBegin: true,
      // pickerModal: false,

      periodList: [],
      periodId: 1,
      selectedPeriod: {},
      // selectedPeriod: null,
      periodModal: false,

      data: [],
      dataGotong: [],
      rank: {},
      categoryFilter: 'semua',
      isLoading: false,

      refreshing: false,
    }
  }

  componentDidMount() {
    // this.getPeriodList()
  }

  async getPeriodList() {
    try {
      // const userData = this.props.userContext.user2;
      this.setState({ isLoading: true })
      const res = await Axios.get(`${baseUrl2}/daftar-periode`)
      // console.warn('periodlist: ', res)
      this.setState({ periodList: res.data.periode })
      this.getSettingForToday();
    } catch (error) {
      this.setState({ isLoading: false })
      console.warn('periodlist: ', error.message)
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
      this.setState({ isLoading: false })
      console.warn('setting: ', error)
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
      // console.warn('history: ', history)
      this.getGotongHistory(period_id)
      return this.setState({ data: history.data.data, isLoading: false })
    } catch (err) {
      this.setState({ isLoading: false, refreshing: false })
      console.warn('history: ', err)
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

  async getRanking(period_id) {
    try {
      const user2 = this.props.userContext.user2;
      const res = await Axios.post(`${baseUrl2}/get-rangking`, {
        no_identitas: user2.no_identitas,
        tahun: moment().year(),
        bulan: moment().month(),
        period_id
      })
      // console.warn('rank: ', res)
      if (res.data.response_code === "00") {
        return this.setState({ rank: res.data.data, isLoading: false })
      }
    } catch (error) {
      console.warn('rank: ', err.message),
        this.setState({ isLoading: false })
    }
  }

  refreshComponent = () => {
    this.setState({ refreshing: true }, () => {
      this.getHistory(this.state.periodId)
    })
  }

  filterHandler(id) {
    this.setState({ isLoading: true })
    this.setState({ periodId: id })
    this.getHistory(id)
  }

  render() {
    const rawData = this.state.data
    const absensiData = rawData.filter((data) => data.presence_category_id !== 5)
    const gotongData = this.state.dataGotong
    const data = absensiData.concat(gotongData)
    const presenceData = data
      ? this.state.categoryFilter === 'sangat baik'
        ? data.filter((dataItem) => dataItem.presence_category_id === 3)
        : this.state.categoryFilter === 'baik'
          ? data.filter((dataItem) => dataItem.presence_category_id === 2)
          : this.state.categoryFilter === 'cukup baik'
            ? data.filter((dataItem) => dataItem.presence_category_id === 1)
            : this.state.categoryFilter === 'gotong royong'
              ? data.filter((dataItem) => dataItem.gotong_royong_id)
              : data
      : []
    presenceData.sort((a, b) => a.created_at < b.created_at ? 1 : -1)
    // console.warn('riwayat: ', absensiData)
    console.warn('selected period: ', this.state.selectedPeriod)

    return (
      // Tab Completed
      <SafeAreaView style={{ flexGrow: 1, backgroundColor: '#FAFAFA' }}>
        {/* Header (back + "Riwayat Kehadiran") */}
        <CustomHeader
          type='Riwayat'
          title='Riwayat Kehadiran'
          goBack={() => this.props.navigation.navigate('MenuProfil')}
          riwayatHandler={() => this.props.navigation.navigate('Rekap')}
        >
          <Beta />
        </CustomHeader>

        {/* Tab (In Progress + Completed + Badge) */}
        <View style={{ flexDirection: 'row', height: 36 }}>
          <TouchableItem onPress={() => this.props.navigation.navigate('PresensiInProgress')}>
            <View style={{ flexDirection: 'row', width: width * 0.5, paddingVertical: 8, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.grayText1, borderBottomWidth: 1 }}>
              <Text style={{ fontSize: normalize(12), color: colors.grayText1 }}>In Progress</Text>
              {/* <View style={{ height: 12, width: 12, backgroundColor: 'red', borderRadius: 6, justifyContent: 'center', alignItems: 'center', marginTop: -4 }}>
                <Text style={{ color: colors.white, fontSize: normalize(10) }}>1</Text>
              </View> */}
            </View>
          </TouchableItem>

          <TouchableItem onPress={() => this.props.navigation.navigate('PresensiCompleted')}>
            <View style={{ flexDirection: 'row', width: width * 0.5, paddingVertical: 8, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.blue2, borderBottomWidth: 1 }}>
              <Text style={{ fontSize: normalize(12), color: colors.blue3 }}>Completed</Text>
              {/* <View style={{ height: 12, width: 12, backgroundColor: 'red', borderRadius: 6, justifyContent: 'center', alignItems: 'center', marginTop: -4 }}>
                  <Text style={{ color: colors.white, fontSize: normalize(10) }}>1</Text>
                </View> */}
            </View>
          </TouchableItem>
        </View>

        {/* khusus "completed" : Bulan + Filter */}
        {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.white, marginHorizontal: 8 }}>
          <Text>Oktober 2019</Text>
          <Ionicons.Button onPress={() => { }} name="ios-funnel" size={normalize(16)} color={colors.blue2} backgroundColor="transparent">
            <Text style={{ fontSize: normalize(12), color: colors.blue2 }}>Filter</Text>
          </Ionicons.Button>
        </View> */}

        {/* Filter Periode TODO => change into modal for IOS */}
        {/* <View style={{ flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginTop: 8, borderRadius: 8 }}>
          <View style={{ height: 40, borderWidth: 1, borderColor: colors.blue2, width: '78%', borderRadius: 8, backgroundColor: colors.white }}>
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
        </View> */}

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginTop: 8, borderRadius: 8 }}>
          <Ionicons.Button
            // onPress={() => this.setState({ filterModal: true })}
            onPress={() => this.setState({ periodModal: true })}
            name="ios-funnel" size={normalize(16)} color={colors.blue2} backgroundColor='transparent' underlayColor='transparent' >
            <Text style={{ fontSize: normalize(12), color: colors.blue2 }}>Filter</Text>
          </Ionicons.Button>
          <TouchableItem onPress={() => this.setState({ periodModal: true })} style={Platform.OS == 'ios' ? { paddingHorizontal: 16, height: 40, borderWidth: 1, borderColor: colors.blue2, width: '78%', borderRadius: 8, backgroundColor: colors.white, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' } : null}>
            <View style={Platform.OS == 'android' ? { paddingHorizontal: 16, height: 40, borderWidth: 1, borderColor: colors.blue2, width: '78%', borderRadius: 8, backgroundColor: colors.white, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' } : null}>
              <Text ellipsizeMode='tail' numberOfLines={1} style={{ color: colors.blue3, fontSize: normalize(12) }}>
                {this.state.selectedPeriod
                  ? `${moment(this.state.selectedPeriod.date_start).format('LL')} - ${moment(this.state.selectedPeriod.date_end).format('LL')}`
                  : null
                }
              </Text>
              <Ionicons name="caret-down" size={normalize(12)} color={colors.blue3} />
            </View>
          </TouchableItem>
        </View>

        {/* khusus "completed" : Touchable filter "Semua", "Sangat Baik", "Baik", "Cukup Baik" */}
        <View style={{ marginVertical: 8, paddingHorizontal: 8, height: Platform.OS == 'android' ? 24 : null }}>
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          // contentContainerStyle={{ marginVertical: 8, paddingHorizontal: 8, borderWidth: 2, borderColor: 'red' }}
          >
            <TouchableItem onPress={() => this.setState({ categoryFilter: 'semua' })} style={Platform.OS == 'ios' ? { justifyContent: 'center' } : null}>
              <View style={{ marginRight: 8, backgroundColor: this.state.categoryFilter === 'semua' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 4 }}>
                <Text style={{ color: this.state.categoryFilter === 'semua' ? colors.white : colors.blue1 }}>Semua</Text>
              </View>
            </TouchableItem>

            <TouchableItem onPress={() => this.setState({ categoryFilter: 'sangat baik' })}>
              <View style={{ marginRight: 8, backgroundColor: this.state.categoryFilter === 'sangat baik' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 4 }}>
                <Text style={{ color: this.state.categoryFilter === 'sangat baik' ? colors.white : colors.blue1 }}>Sangat Baik</Text>
              </View>
            </TouchableItem>

            <TouchableItem onPress={() => this.setState({ categoryFilter: 'baik' })}>
              <View style={{ marginRight: 8, backgroundColor: this.state.categoryFilter === 'baik' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 4 }}>
                <Text style={{ color: this.state.categoryFilter === 'baik' ? colors.white : colors.blue1 }}>Baik</Text>
              </View>
            </TouchableItem>

            <TouchableItem onPress={() => this.setState({ categoryFilter: 'cukup baik' })}>
              <View style={{ marginRight: 8, backgroundColor: this.state.categoryFilter === 'cukup baik' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 4 }}>
                <Text style={{ color: this.state.categoryFilter === 'cukup baik' ? colors.white : colors.blue1 }}>Cukup Baik</Text>
              </View>
            </TouchableItem>

            <TouchableItem onPress={() => this.setState({ categoryFilter: 'gotong royong' })}>
              <View style={{ marginRight: 8, backgroundColor: this.state.categoryFilter === 'gotong royong' ? colors.blue1 : colors.white, borderRadius: 25, borderWidth: 1, borderColor: colors.blue1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 4 }}>
                <Text style={{ color: this.state.categoryFilter === 'gotong royong' ? colors.white : colors.blue1 }}>Gotong Royong</Text>
              </View>
            </TouchableItem>
          </ScrollView>
        </View>

        <View style={{ flex: 1, paddingBottom: 16 }}>
          <FlatList
            // contentContainerStyle={{ flexGrow: 2, justifyContent: 'flex-start', paddingBottom: 16 }}
            // style={{ justifyContent: 'flex-start' }}
            data={presenceData}
            refreshing={this.state.refreshing}
            onRefresh={this.refreshComponent.bind(this)}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (
              <PresenceCard
                data={item}
                type={item.presence_category_name ? 'absensi' : 'gotongroyong'}
                userData={this.props.userContext.user2}
                onGotong={() => this.props.navigation.navigate('Absensi')}
              />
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

        <Modal animationType='none' visible={this.state.periodModal} transparent={true} onRequestClose={() => this.setState({ periodModal: false })}>
          <TouchableOpacity onPress={() => this.setState({ periodModal: false })} style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)' }}>
            <TouchableWithoutFeedback onPress={() => console.warn('touch')}>
              <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', backgroundColor: colors.white, marginHorizontal: 24, maxHeight: height - 48 }}>
                <ScrollView >
                  {dummyPeriod.map((item, index) => {
                    return (
                      <TouchableItem key={index.toString()} onPress={() => this.setState({ selectedPeriod: item, periodModal: false })}>
                        <View style={{ borderWidth: 2, borderColor: 'red', paddingHorizontal: 12, paddingVertical: 8, }}>
                          <Text style={{ color: colors.blue3, fontSize: normalize(12) }}>
                            {moment(item.date_start).format('LL')} - {moment(item.date_end).format('LL')}
                          </Text>
                        </View>
                      </TouchableItem>
                    )
                  })}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </TouchableOpacity>
        </Modal>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({

});

export default Completed;

const dummyPeriod = [
  {
    id: '1',
    date_start: '2019-10-29',
    date_end: '2019-11-12',
  },
  {
    id: '2',
    date_start: '2019-09-10',
    date_end: '2019-10-28',
  },
  {
    id: '3',
    date_start: '2019-11-14',
    date_end: '2019-11-30',
  },
  {
    id: '4',
    date_start: '2020-02-05',
    date_end: '2020-12-02',
  },
]