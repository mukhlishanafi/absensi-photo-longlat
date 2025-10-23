import React from 'react';
import { ScrollView, View, Text, TextInput, SafeAreaView, StyleSheet } from 'react-native';
import { normalize } from 'react-native-elements';
import moment from 'moment';
import axios from 'axios';

import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import Beta from '../../assets/components/Beta';
import colors from '../../assets/constants/colors';
import { baseUrl2 } from '../../assets/constants/constants';

moment.locale('id')

class FormPesan extends React.PureComponent {

  constructor(props) {
    super(props);
    this.state = {
      // kategori: '',
      // pertanyaan: '',
      title: '',
      content: '',
    }
  }

  async onSendMessage() {
    //   try {
    //     const userData = this.props.userContext.user2
    // const res = await Axios.post(`${baseUrl2}/pesan/kirim-pesan-pertama`,
    //       {
    //         user_id: userData.user.id,
    //         title_message_category: this.state.title,
    //         content: this.state.content,
    //       }, {
    //       headers: {
    //         Authorization: `Bearer ${userData.token.token}`
    //       }
    //     })
    //     // console.warn('pesan: ', userData.user.id, this.state.title, this.state.content, userData.token.token)
    //     // console.warn('res: ', res)
    //     if (res.data.response_code === '00') {
    //       this.props.appContext.showSuccessMessage(res.data.response_message)
    //       setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //       return this.props.navigation.navigate('Pesan')
    //     }
    //     this.props.appContext.showErrorMessage(res.data[0].message)
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //   } catch (err) {
    //     console.warn('pesan error: ', err.message)
    //     this.props.appContext.showErrorMessage(err.message)
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //   }
  }

  onValidate() {
    //   if (this.state.title === '') {
    //     this.props.appContext.showMessage('Judul harus diisi')
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //   } else if (this.state.content === '') {
    //     this.props.appContext.showMessage('Isi Pesan harus diisi')
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //   } else {
    //     this.onSendMessage();
    //   }
  };

  render() {
    // const userData = this.props.userContext.user2 ? this.props.userContext.user2 : null;
    return (
      <SafeAreaView>
        <ScrollView>
          <CustomHeader
            title='Kirim Pesan Admin'
            goBack={() => this.props.navigation.goBack()}
          />
          {/* Form */}
          <View style={{ margin: 8 }}>
            <Text style={{ fontSize: normalize(10), fontWeight: 'bold', color: colors.gray3, marginBottom: 8 }}>
              Judul Pesan
            </Text>
            <TextInput
              value={this.state.title}
              placeholder='Masukkan judul pesan Anda'
              onChangeText={title => this.setState({ title })}
              style={{ padding: 8, borderWidth: 1, borderColor: colors.gray1, borderRadius: 8 }}
            />
          </View>

          <View style={{ margin: 8 }}>
            <Text style={{ fontSize: normalize(10), fontWeight: 'bold', color: colors.gray3, marginBottom: 8 }}>
              Isi Pesan
            </Text>
            <TextInput
              value={this.state.content}
              multiline={true}
              numberOfLines={4}
              style={{ padding: 8, borderWidth: 1, borderColor: colors.gray1, borderRadius: 8, textAlignVertical: 'top' }}
              placeholder='Tuliskan isi pesan Anda'
              onChangeText={content => this.setState({ content })}
            />
          </View>

          <TouchableItem onPress={this.onValidate.bind(this)}>
            <View style={{ margin: 8, padding: 8, borderRadius: 8, backgroundColor: colors.blue2, justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: normalize(12), color: colors.white }}>Kirim Pesan</Text>
            </View>
          </TouchableItem>

          <Beta />
        </ScrollView>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({

});

export default FormPesan;
