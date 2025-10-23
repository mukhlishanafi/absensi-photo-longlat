import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Alert, Share, SafeAreaView } from 'react-native';
import { normalize } from 'react-native-elements';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from 'axios';

import CustomHeader from '../../assets/components/CustomHeader';
import UndangButton from '../../assets/components/UndangTeman/UndangButton';
import HeaderBackground from '../../assets/components/UndangTeman/HeaderBackground';
import PoinInfo from '../../assets/components/UndangTeman/PoinInfo';
import TabInfo from '../../assets/components/UndangTeman/TabInfo';
import Beta from '../../assets/components/Beta';

import TouchableItem from '../../assets/components/TouchableItem';
import { globalText } from '../../assets/globalStyles';
import colors from '../../assets/constants/colors';
import { width, storageUrl3, baseUrl2 } from '../../assets/constants/constants';

class UndangTeman extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      tab: 'cara',
      periodeId: 0,
      affiliate: [],
    }
    this.tabRef = React.createRef()
  }

  componentDidMount() {
    this.getSettingForToday2()
  }

  async getSettingForToday2() {
    try {
      const res = await axios.get(`${baseUrl2}/setting-presensi`)
      // console.warn('setting data:', res.data);
      this.setState({ periodeId: res.data.period_id });
      // if (this.props.userContext.user2) {
      //   this.getAffiliate(res.data.setting.period_id)
      // } else {
      //   this.loginHandler()
      // }
    } catch (err) {
      console.warn(err.message)
    }
  }

  async getAffiliate(periodeId) {
    try {
      const userData = this.props.userContext.user2;
      const response = await axios.post(`${baseUrl2}/history-affiliate`,
        {
          'user_id': userData.user.id,
          'period_id': periodeId,
        }, {
        headers: {
          'Authorization': `Bearer ${userData.token.token}`,
        }
      });
      // console.warn('axios affiliate: ', response.data)
      if (response.data.response_code == '00') {
        return this.setState({ affiliate: response.data.data })
      }
    } catch (err) {
      console.warn(err.message)
    }
  }

  async shareLink(link) {
    try {
      const result = await Share.share({
        message:
          `Mari bergabung bersama para pejuang shalat subuh berjamaah Siabuh\n${link}`,
        url: link
      }, {
        dialogTitle: 'Shalat subuh bersama Siabuh'
      });
      // console.warn('test', result)

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
          console.warn('result.activityType', result)
        } else {
          // shared
          console.warn('else', result)
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
        console.warn('dismissed', result)
      }
    } catch (err) {
      console.warn(err)
    }
  }

  dashLine() {
    const n = Math.round(width / 7);
    return (
      [...Array(n)].map((e, i) =>
        <View key={i} style={{ height: 1, width: 4, marginHorizontal: 1, backgroundColor: '#000' }} />
      )
    )
  }

  loginHandler() {
    Alert.alert(
      'Anda Belum Login',
      'Silahkan Login terlebih dahulu',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Login', onPress: () => this.props.navigation.navigate('Profil') }
      ]
    );
  }

  // slider function
  setSelectedType = event => {
    const contentOffset = event.nativeEvent.contentOffset;
    const viewSize = event.nativeEvent.layoutMeasurement;

    // Divide the horizontal offset by the width of the view to see which page is visible
    const index = Math.round(contentOffset.x / viewSize.width);
    let tab = ''
    if (index == 0) {
      tab = 'cara'
    } else if (index == 1) {
      tab = 'syarat'
    }
    this.setState({ tab });
  };

  tabHandler(tabName) {
    let index = 0;
    if (tabName == 'cara') {
      index = 0
    } else if (tabName == 'syarat') {
      index = 1
    }
    this.setState({ tab: tabName }, () => {
      this.tabRef.current.scrollTo({
        animated: true,
        x: width * index,
        y: 0
      });
    })
  }

  render() {
    const dummyUser = { unique_code: 'A1B2C3' }
    const user = dummyUser
    // const user = this.props.userContext.user ? this.props.userContext.user.user : '';
    const dataAffiliate = this.state.affiliate
    const affiliateCount = dataAffiliate ? dataAffiliate.length : 0;
    let affiliatePoint = 0;
    // console.warn('data: ', dataAffiliate)
    if (dataAffiliate && dataAffiliate.length > 0) {
      for (const key in dataAffiliate) {
        // console.warn(dataAffiliate[key].additional_point.value)
        affiliatePoint += dataAffiliate[key].additional_point.value
      }
    } else {
      affiliatePoint = 0
    }
    return (
      <View style={styles.container}>
        <SafeAreaView>
          <ScrollView contentContainerStyle={styles.subContainer}>
            <HeaderBackground />

            <PoinInfo
              user={user}
              dashLine={this.dashLine}
              affiliatePoint={affiliatePoint}
              affiliateCount={affiliateCount}
            />

            <TabInfo
              tabHandler={(type) => this.tabHandler(type)}
              tab={this.state.tab}
              tabRef={this.tabRef}
              setSelectedType={this.setSelectedType}
            />

            {/* Header (back + "Undang Teman") */}
            <CustomHeader
              goBack={() => this.props.navigation.navigate('Absensi')}
              type='UndangTeman'
              title={'Undang Teman'}
            />
            <Beta />
          </ScrollView>
        </SafeAreaView>
        <UndangButton
          user={user}
          shareLink={(link) => this.shareLink(link)}
          loginHandler={() => this.loginHandler()}
        />
      </View>
    )
  }

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white
  },
  subContainer: {
    backgroundColor: colors.grayBack1
  },
});

export default UndangTeman;
