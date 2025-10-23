import React from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  TextInput,
  Modal,
  Image,
  Text,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {normalize} from 'react-native-elements';
import ImagePicker from 'react-native-image-picker';

import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import colors from '../../assets/constants/colors';
import globalStyles from '../../assets/globalStyles';
import {height} from '../../assets/constants/constants';
import Beta from '../../assets/components/Beta';
import InProgressModal from '../../assets/components/InProgressModal';

class Chat extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      message: [],
      refreshing: false,
      chatText: '',
      modal: false,

      devModal: false,
      devFeature: '',
    };
  }

  getMessageDetail() {}

  sendMessage() {}

  onCameraOpen() {}

  imagePickerCallback() {}

  userTicket(item, messageTitle, initials) {}

  userChat(item, initials) {}

  adminChat(item) {}

  render() {
    const messageTitle = '';
    const initials = '';
    const userData = {user: {id: '12345678'}};
    return (
      <View style={{flex: 1, backgroundColor: '#e6eaed'}}>
        {/* Custom Header */}
        <CustomHeader
          goBack={() => this.props.navigation.goBack()}
          title={'test chat'}
          // title={this.props.navigation.state.params.ticketNo}
        />
        {/* Chat List */}
        <FlatList
          contentContainerStyle={{paddingTop: 8, paddingBottom: 64}}
          data={this.state.message}
          refreshing={this.state.refreshing}
          onRefresh={this.getMessageDetail.bind(this)}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) =>
            index === 0
              ? this.userTicket(item, messageTitle, initials)
              : item.sender === userData.user.id
              ? this.userChat(item, initials)
              : this.adminChat(item)
          }
        />

        {/* Chat input */}
        <View
          style={{
            backgroundColor: colors.white,
            position: 'absolute',
            bottom: 0,
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}>
          {/* <TouchableItem onPress={() => this.setState({ modal: true })} > */}
          <TouchableItem
            onPress={() =>
              this.setState({devModal: true, devFeature: 'Attachment'})
            }>
            <View
              style={{
                height: '100%',
                width: '12%',
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 8,
              }}>
              <Ionicons
                name="ios-attach"
                size={normalize(14)}
                color={colors.gray2}
                backgroundColor="transparent"
              />
            </View>
          </TouchableItem>

          <TextInput
            value={this.state.chatText}
            style={{
              marginBottom: 8,
              width: '76%',
              borderBottomColor: colors.gray2,
              borderBottomWidth: 1,
            }}
            placeholder="Ketik pesan Anda di sini"
            onChangeText={(text) => this.setState({chatText: text})}
          />

          <TouchableItem onPress={this.sendMessage.bind(this)}>
            <View
              style={{
                height: '100%',
                width: '12%',
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 8,
              }}>
              <Ionicons
                name="ios-send"
                size={normalize(14)}
                color={colors.blue1}
                backgroundColor="transparent"
              />
            </View>
          </TouchableItem>
        </View>

        {/* Attachment modal pop up */}
        <Modal
          transparent={true}
          visible={this.state.modal}
          onRequestClose={() => this.setState({modal: false})}>
          <TouchableItem onPress={() => this.setState({modal: false})}>
            <View
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                backgroundColor: 'rgba(0,0,0,0.3)',
              }}>
              <View
                style={{
                  backgroundColor: colors.white,
                  height: height * 0.15,
                  padding: 15,
                  borderRadius: 16,
                  marginHorizontal: 8,
                  marginBottom: 56,
                }}>
                {/* <Text style={[globalStyles.h1Center, { marginBottom: 20 }]}>Lampiran</Text>
                <Divider /> */}
                <View
                  style={[
                    globalStyles.rowContainer,
                    {justifyContent: 'center', alignItems: 'center'},
                  ]}>
                  <TouchableItem
                    onPress={() => {
                      this.setState({modal: false});
                      this.onCameraOpen();
                    }}>
                    <View
                      style={{
                        width: '50%',
                        height: '100%',
                        justifyContent: 'center',
                      }}>
                      <Image
                        resizeMethod="resize"
                        resizeMode="contain"
                        source={require('../../assets/images/diaphragm.png')}
                        style={{width: '100%', height: '50%'}}
                      />
                      <Text style={[globalStyles.h4Center, {marginTop: 10}]}>
                        Kamera
                      </Text>
                    </View>
                  </TouchableItem>
                  <TouchableItem
                    onPress={() =>
                      ImagePicker.launchImageLibrary(
                        {
                          noData: true,
                        },
                        this.imagePickerCallback.bind(this),
                      )
                    }>
                    <View
                      style={{
                        width: '50%',
                        height: '100%',
                        justifyContent: 'center',
                      }}>
                      <Image
                        resizeMethod="resize"
                        resizeMode="contain"
                        source={require('../../assets/images/photos.png')}
                        style={{width: '100%', height: '50%'}}
                      />
                      <Text style={[globalStyles.h4Center, {marginTop: 10}]}>
                        Galeri
                      </Text>
                    </View>
                  </TouchableItem>
                </View>
              </View>
            </View>
          </TouchableItem>
        </Modal>

        <InProgressModal
          visible={this.state.devModal}
          onClose={() => this.setState({devModal: false})}
          feature={this.state.devFeature}
        />
        <Beta />
      </View>
    );
  }
}

const styles = StyleSheet.create({});

export default Chat;
