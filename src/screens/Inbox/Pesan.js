import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, Platform } from 'react-native';
import { normalize } from 'react-native-elements';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';

import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import colors from '../../assets/constants/colors';
import { width } from '../../assets/constants/constants';
import { globalText } from '../../assets/globalStyles';
import Beta from '../../assets/components/Beta';
import InProgressModal from '../../assets/components/InProgressModal';


class Pesan extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      message: [],
      refreshing: false,
      devModal: false,
      devFeature: '',
    }
  }

  onRefresh() {

  }

  statusName() {

  }

  render() {
    const unreadChat = null
    const unreadNotif = null
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FAFAFA' }}>
        <View>
          {/* Header (back + "Inbox") */}
          <CustomHeader
            goBack={() => this.props.navigation.goBack()}
            title={'Inbox'}
          />

          {/* Tab (Notifikasi + Pesan) */}
          <View style={{ flexDirection: 'row', height: 36, marginBottom: 8 }}>
            <TouchableItem onPress={() => this.props.navigation.navigate('Notifikasi')}>
              <View style={{ flexDirection: 'row', width: width * 0.5, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.grayText1, borderBottomWidth: 1, paddingVertical: 8 }}>
                <Text style={{ fontSize: normalize(12), color: colors.grayText1 }}>Notifikasi</Text>
                {unreadNotif?.length > 0
                  ?
                  <View style={{ marginTop: -8, minWidth: 16, minHeight: 16, backgroundColor: colors.green2, padding: 2, borderRadius: 16, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 10, fontWeight: '700', color: colors.white }}>{unreadNotif?.length}</Text>
                  </View>
                  : null
                }
              </View>
            </TouchableItem>
            <View style={{ flexDirection: 'row', width: width * 0.5, alignItems: 'center', justifyContent: 'center', borderBottomColor: colors.blue2, borderBottomWidth: 1, paddingVertical: 8 }}>
              <Text style={{ fontSize: normalize(12), color: colors.blue3 }}>Pesan</Text>
              {unreadChat
                ?
                <View style={{ marginTop: -8, minWidth: 16, minHeight: 16, backgroundColor: colors.green2, padding: 2, borderRadius: 16, justifyContent: 'center', alignItems: 'center' }}>
                  <Text style={{ fontSize: 10, fontWeight: '700', color: colors.white }}>{unreadChat}</Text>
                </View>
                : null
              }
            </View>
          </View>

          {/* List Pesan */}
          <FlatList
            // data={dataPesan}
            data={this.state.message}
            // extraData={this.props.userContext.data2.userChat}  
            keyExtractor={(item, index) => index.toString()}
            refreshing={this.state.refreshing}
            onRefresh={this.onRefresh.bind(this)}
            ItemSeparatorComponent={() => { return (<View style={{ backgroundColor: colors.gray1, width: '100%', height: 1 }} />) }}
            renderItem={({ item }) => {
              // const { userChat } = this.props.userContext.data2
              // const selectedUserChat = userChat?.length > 0 ? userChat.filter(chatList => chatList.unreadId == item.id)[0] : undefined
              // console.warn('ChatList: ', selectedUserChat)
              return (
                // <TouchableItem onPress={this.onSelect.bind(this)}>
                <TouchableItem onPress={() =>
                  this.props.navigation.navigate('Chat', {
                    messageId: item.id,
                    messageTitle: item.title,
                    ticketNo: `Siabuh #${moment(item.created_at).format('YYMMDDhhmm')}`,
                  })
                }>
                  {/* <TouchableItem onPress={() => this.setState({ devModal: true, devFeature: 'Lihat Pesan' })}> */}
                  <View style={{ flexDirection: 'row', marginHorizontal: 8, padding: 4 }}>
                    <View style={{ height: 24, width: 24, backgroundColor: colors.blue4, marginRight: 8, padding: 4, borderRadius: 12, justifyContent: 'center', alignItems: 'center' }}>
                      <Ionicons name="md-help-circle" size={normalize(12)} color={colors.white} />
                    </View>

                    <View style={{ marginRight: 32, paddingHorizontal: 4, width: width - 56 }}>
                      <Text style={{ fontSize: normalize(10) }}>
                        {item.title}
                      </Text>
                      <Text style={{ fontSize: normalize(10), color: colors.gray3 }}>
                        {/* {item.id} */}
                        {`#${moment(item.created_at).format('YYMMDDhhmm')}`}
                      </Text>
                      <View style={{ width: 120, backgroundColor: item.status === 1 ? colors.blue1 : colors.orange2, padding: 4, justifyContent: 'center', alignItems: 'center', borderRadius: 4 }}>
                        <Text style={{ fontSize: normalize(10), color: colors.white }}>
                          {this.statusName(item.status)}
                        </Text>
                      </View>
                      <View style={{ alignItems: 'flex-end' }}>
                        <Text style={{ fontSize: normalize(8), color: colors.gray2 }}>
                          {moment(item.updated_at).fromNow()}
                        </Text>
                      </View>
                      {selectedUserChat
                        ? <View style={{ position: 'absolute', top: 0, right: 0, backgroundColor: colors.green2, padding: 4, borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
                          <Text style={{ color: colors.white, fontSize: 12, fontWeight: 'bold' }}>{selectedUserChat?.chatList.length} Pesan belum dibaca</Text>
                        </View>
                        : null
                      }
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
                    Anda belum memiliki Pesan saat ini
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
        {/* FAB */}
        <View style={{ position: 'absolute', bottom: Platform.OS == 'ios' ? 128 : 64, right: 16, justifyContent: 'center', borderRadius: 20, overflow: 'hidden' }}>
          <Ionicons.Button
            onPress={() => this.props.navigation.navigate('Bantuan')}
            name="md-help-circle"
            backgroundColor={colors.blue3}
            color={colors.white}
            size={normalize(12)}
          >
            <Text style={{ color: colors.white, fontSize: normalize(10), marginLeft: -8 }}>Perlu Bantuan ?</Text>
          </Ionicons.Button>
        </View>
        <InProgressModal
          visible={this.state.devModal}
          onClose={() => this.setState({ devModal: false })}
          feature={this.state.devFeature}
        />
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

export default Pesan;
