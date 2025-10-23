import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, ActivityIndicator } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { normalize } from 'react-native-elements';
import axios from 'axios';
import moment from 'moment';

import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import ReminderGotong from '../../assets/components/ReminderGotong';
import { baseUrl2, width } from '../../assets/constants/constants';
import colors from '../../assets/constants/colors';
import { globalText } from '../../assets/globalStyles';
import Beta from '../../assets/components/Beta';

class InProgress extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      // endLoading: false,
      // currentPage: 1,
      // onMomentumScrollBegin: true,
      // pickerModal: false,
      periodIsActive: true,
      data: [],
      dataGotong: [],
      presenceData: [],
      period_id: 1,
      periodList: [],
      selectedPeriod: null,
      rank: {},
      isLoading: false,
      reminderModal: false,

      refreshing: false,
    }
  }

  componentDidMount() {
    // this.getPeriodList()
    // if (this.props.navigation.getParam('reminder')) {
    //   this.setState({ reminderModal: true })
    // }
  }

  async getPeriodList() {
    try {
      this.setState({ isLoading: true })
      const res = await axios.get(`${baseUrl2}/daftar-periode`)
      // console.warn('periodlist: ', res)
      this.setState({ periodList: res.data.periode })
      this.getSettingForToday();
    } catch (error) {
      console.warn('periodlist: ', err.message)
      this.setState({ isLoading: false })
    }
  }

  async getSettingForToday() {
    try {
      const res = await axios.get(`${baseUrl2}/setting-presensi`)
      // console.warn('setting: ', res)
      const index = this.state.periodList.findIndex((val) => val.id == res.data.setting.period_id)
      const selectedPeriod = this.state.periodList[index];
      this.setState({ period_id: res.data.setting.period_id, selectedPeriod })
      this.getHistory(res.data.setting.period_id)
    } catch (error) {
      console.warn('setting: ', err)
      this.setState({ isLoading: false })
    }
  }

  async getHistory(period_id) {
    try {
      // const user2 = this.props.userContext.user2;
      const history = await axios.post(`${baseUrl2}/history-presensi`, {
        user_id: user2.user.id,
        period_id,
      }, {
        headers: {
          Authorization: `Bearer ${user2.token.token}`
        }
      })
      // console.warn('history: ', history)
      let todayPresence = history.data.data.length > 0
        ? history.data.data.filter(data => moment(data.created_at).format('L') === moment().format('L'))
        : null
      if (todayPresence.length <= 0 || todayPresence === null) {
        this.getGotongHistory(period_id)
        return this.setState({ isLoading: false })
      }
      // console.warn('today: ', todayPresence)
      if (todayPresence && todayPresence[0].presence_category_id !== 5) {
        // if (todayPresence) {
        this.props.presensiContext.setPresensi({ todayPresence })
        todayPresence.sort((a, b) => a.updated_at < b.updated_at ? 1 : -1)
      } else {
        todayPresence = null
      }
      this.getGotongHistory(period_id)
      return this.setState({ data: todayPresence })
    } catch (err) {
      console.warn('history: ', err.message)
      this.setState({ isLoading: false, refreshing: false })
    }
  }

  async getGotongHistory(period_id) {
    try {
      // const user2 = this.props.userContext.user2;
      const history = await axios.post(`${baseUrl2}/gotong-royong/history`, {
        period_id,
      }, {
        headers: {
          Authorization: `Bearer ${user2.token.token}`
        }
      })
      const todayPresence = await history.data.data.filter(data => moment(data.created_at).date() === moment().date())
      let data = this.state.data ? this.state.data : [];
      if (todayPresence && todayPresence.length > 0) {
        data = data.concat(todayPresence)
      }
      // console.warn('update today data: ', todayPresence)
      // console.warn('update data: ', data)
      if (data) {
        data.sort((a, b) => a.updated_at < b.updated_at ? 1 : -1)
      }
      return this.setState({ presenceData: data, dataGotong: todayPresence, isLoading: false, refreshing: false })
    } catch (err) {
      console.warn('gotong: ', err.message)
      this.setState({ isLoading: false, refreshing: false })
    }
  }

  refreshComponent = () => {
    this.setState({ refreshing: true }, () => {
      this.getHistory(this.state.period_id)
    })
  }

  render() {
    // console.warn('new data: ', this.state.presenceData)
    // console.warn('context: ', this.state)
    return (
      // Tab Completed
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FAFAFA' }}>
        {/* Header (back + "Riwayat Kehadiran") */}
        <CustomHeader
          type='Riwayat'
          title='Riwayat Kehadiran'
          goBack={() => this.props.navigation.navigate('Profil')}
          riwayatHandler={() => this.props.navigation.navigate('Rekap')}
        >
          <Beta />
        </CustomHeader>

        {/* Tab (In Progress + Completed + Badge) */}
        <View style={{ flexDirection: 'row', height: 36 }}>
          <TouchableItem onPress={() => this.props.navigation.navigate('InProgress')}>
            {/* <TouchableItem onPress={() => this.setState({ reminderModal: true })}> */}
            <View style={{ flexDirection: 'row', width: width * 0.5, paddingVertical: 8, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.blue2, borderBottomWidth: 1 }}>
              <Text style={{ fontSize: normalize(12), color: colors.blue3 }}>In Progress</Text>
              {/* <View style={{ height: 12, width: 12, backgroundColor: 'red', borderRadius: 6, justifyContent: 'center', alignItems: 'center', marginTop: -4 }}>
                <Text style={{ color: colors.white, fontSize: normalize(10) }}>1</Text>
              </View> */}
            </View>
          </TouchableItem>

          <TouchableItem onPress={() => this.props.navigation.navigate('Completed')}>
            <View style={{ flexDirection: 'row', width: width * 0.5, paddingVertical: 8, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.grayText1, borderBottomWidth: 1 }}>
              <Text style={{ fontSize: normalize(12), color: colors.grayText1 }}>Completed</Text>
              {/* <View style={{ height: 12, width: 12, backgroundColor: 'red', borderRadius: 6, justifyContent: 'center', alignItems: 'center', marginTop: -4 }}>
                  <Text style={{ color: colors.white, fontSize: normalize(10) }}>1</Text>
                </View> */}
            </View>
          </TouchableItem>
        </View>

        {/* Flatlist Absensi */}
        <FlatList
          contentContainerStyle={{ paddingBottom: 16 }}
          // data={progressData}
          data={this.state.presenceData}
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
            : <View style={{ marginTop: 24, alignItems: 'center' }}>
              <View style={{ width: 80, height: 80, padding: 8, backgroundColor: colors.blue1, borderRadius: 80, alignItems: 'center', justifyContent: 'center' }}>
                {/* <MaterialCommunityIcons name='check-circle-outline' size={64} color={colors.white} /> */}
                <MaterialCommunityIcons name='history' size={64} color={colors.white} />
              </View>
              {/* <Text style={{ ...globalText.smallTextGray, textAlign: 'center', marginVertical: 8 }}>
                Anda sudah menyelesaikan seluruh {'\n'} Absensi Subuh periode ini
              </Text> */}
              <Text style={{ ...globalText.smallTextGray, textAlign: 'center', marginVertical: 8 }}>
                Anda belum melakukan {'\n'}Absensi Subuh {moment().day() == 0 ? 'dan Gotong Royong ' : ''}hari ini
              </Text>
            </View>}
        />
        <ReminderGotong
          visible={this.state.reminderModal}
          onClose={() => this.setState({ reminderModal: false })}
        />
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({

});

export default InProgress;
