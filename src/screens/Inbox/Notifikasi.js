import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { normalize } from 'react-native-elements';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';

import Beta from '../../assets/components/Beta';
import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import colors from '../../assets/constants/colors';
import { width } from '../../assets/constants/constants';
import { globalText } from '../../assets/globalStyles';


class Notifikasi extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      notification: [],
      refreshing: false,
      devModal: false,
      devFeature: '',
    }
  }

  onRefresh() {

  }

  statusName() {

  }

  refreshComponent() {

  }

  render() {
    const unreadChat = null
    const unreadNotif = null
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FAFAFA' }} >
        {/* <View style={{ flex: 1, backgroundColor: '#FAFAFA' }}> */}
        <View>
          {/* Header (back + "Riwayat Kehadiran") */}
          <CustomHeader
            goBack={() => this.props.navigation.navigate('Absensi')}
            title={'Inbox'}
          />

          {/* Tab (Notifikasi + Pesan) //TODO update fungsi badge, read/unread notifikasi */}
          <View style={{ flexDirection: 'row', height: 36, marginBottom: 8 }}>
            <TouchableItem onPress={() => this.props.navigation.navigate('Inbox')}>
              <View style={{ flexDirection: 'row', width: width * 0.5, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.blue2, borderBottomWidth: 1, paddingVertical: 8 }}>
                <Text style={{ fontSize: normalize(12), color: colors.blue3 }}>Notifikasi</Text>
                {unreadNotif?.length > 0
                  ?
                  <View style={{ marginTop: -8, minWidth: 16, minHeight: 16, backgroundColor: colors.green2, padding: 2, borderRadius: 16, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 10, fontWeight: '700', color: colors.white }}>{unreadNotif.length}</Text>
                  </View>
                  : null
                }
              </View>
            </TouchableItem>

            <TouchableItem onPress={() => this.props.navigation.navigate('Pesan')}>
              <View style={{ flexDirection: 'row', width: width * 0.5, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.grayText1, borderBottomWidth: 1, paddingVertical: 8 }}>
                <Text style={{ fontSize: normalize(12), color: colors.grayText1 }}>Pesan</Text>
                {unreadChat
                  ?
                  <View style={{ marginTop: -8, minWidth: 16, minHeight: 16, backgroundColor: colors.green2, padding: 2, borderRadius: 16, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 10, fontWeight: '700', color: colors.white }}>{unreadChat}</Text>
                  </View>
                  : null
                }
              </View>
            </TouchableItem>
          </View>

          {/* List Notifikasi */}
          <FlatList
            data={this.state.notification}
            keyExtractor={(item, index) => index.toString()}
            refreshing={this.state.refreshing}
            onRefresh={this.refreshComponent.bind(this)}
            renderItem={({ item }) => {
              const isUnread = unreadNotif?.findIndex(notif => notif.id == item.id)
              // console.warn(item.id, isUnread)
              return (
                <TouchableItem onPress={() => this.props.navigation.navigate('DetailNotifikasi', { data: item, type: 'Notifikasi Siabuh', unread: isUnread > 0 ? true : false })}>
                  <View style={{ backgroundColor: isUnread >= 0 ? colors.blue0 : 'transparent', flexDirection: 'row', marginHorizontal: 8, marginBottom: 4, padding: 8, alignItems: 'center' }}>
                    <View style={{ height: 40, width: 40, backgroundColor: 'orange', padding: 4, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }}>
                      <Entypo name='ticket' size={normalize(20)} color={colors.white} />
                    </View>
                    <View style={{ marginLeft: 8 }}>
                      <Text style={{ fontSize: normalize(10) }}>{item.judul}</Text>
                      <Text style={{ fontSize: normalize(8), color: colors.gray2 }}>{moment(item.updated_at).fromNow()}</Text>
                    </View>
                  </View>
                </TouchableItem>
              )
            }}
            ListEmptyComponent={
              // this.props.userContext.user2
              false
                ? <View style={{ marginTop: 24, alignItems: 'center' }}>
                  <View style={{ width: 100, height: 100, padding: 8, backgroundColor: colors.blue1, borderRadius: 80, alignItems: 'center', justifyContent: 'center' }}>
                    <MaterialCommunityIcons name='email-search' size={64} color={colors.white} />
                  </View>
                  <Text style={{ ...globalText.regularTextGray, textAlign: 'center', marginVertical: 8 }}>
                    Anda belum memiliki Notifikasi saat ini
              </Text>
                </View>
                : <View style={{ marginTop: 24, alignItems: 'center' }}>
                  <View style={{ width: 100, height: 100, padding: 8, backgroundColor: colors.blue1, borderRadius: 80, alignItems: 'center', justifyContent: 'center' }}>
                    <MaterialCommunityIcons name='email-lock' size={64} color={colors.white} />
                  </View>
                  <Text style={{ ...globalText.regularTextGray, textAlign: 'center', marginVertical: 8 }}>
                    Silahkan Login terlebih dahulu {'\n'}untuk melihat Notifikasi Anda
                </Text>
                </View>
            }
          />

          <Beta />
        </View>
      </SafeAreaView>
    )
  }

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Notifikasi;
