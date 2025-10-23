import React from 'react';
import { StyleSheet, SafeAreaView, ScrollView, StatusBar, View, Text, TextInput } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Button, normalize } from 'react-native-elements';
import axios from 'axios';

import { baseUrl2 } from '../../assets/constants/constants';
import CustomHeader from '../../assets/components/CustomHeader';
import Beta from '../../assets/components/Beta';
import colors from '../../assets/constants/colors';
import { globalText } from '../../assets/globalStyles';

class LupaPassword extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      no_identitas: "",
      otp: "",
      no_hp: "",
      text_no_hp: "",
      // text_no_hp: "8123456789",
      new_password: "",
      loading: false,
      pickerModal: false,
      errors: {},
      allowReset: false,
      // allowReset: true
    }
  }

  async onSubmit() {
    // try {
    //   console.warn('submit:', this.state)
    //   this.props.appContext.showMessage("Mengirim Data")
    //   this.setState({ loading: true })
    //   const req = await axios.post(`${baseUrl2}/auth/send-otp-reset-password`, {
    //     no_hp: this.state.no_hp
    //   })
    //   console.warn('submit req: ', req)
    //   if (req.data.response_code === "00") {
    //     this.props.appContext.showSuccessMessage(req.data.response_message)
    //     // this.props.userContext.setUser({ ...data })
    //     this.setState({ loading: false, allowReset: true })
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //     //   return this.props.navigation.navigate("OTPInput")

    //   }
    //   this.props.appContext.showMessage(req.data.response_message)
    //   setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //   return this.setState({ loading: false })
    // } catch (error) {
    //   console.warn(error.message)
    //   this.setState({ loading: false })
    //   this.props.appContext.hideMessage()
    // }
  }

  onValidate(forms) {
    // let errors = {};
    // const username_regex = /^[a-zA-Z0-9_.-@]*$/g;
    // const password_regex = new RegExp("^(((?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]))|((?=.*[a-z])(?=.*[A-Z])(?=.*[!@#\$%\^&\*])))(?=.{6,})");
    // forms.forEach((form) => {
    //   if (this.state[form] === '') {
    //     return errors[form] = `${form} harus diisi`
    //   }
    //   if (form === 'email') {
    //     if (!username_regex.test(this.state.email)) {
    //       return errors.email = "Format email salah"
    //     }
    //   }
    // })
    // if (Object.keys(errors).length > 0) {
    //   return this.setState({ errors })
    // }
    // else {
    //   this.setState({ errors })
    //   if (this.state.allowReset) {
    //     // console.warn("reset")
    //     this.onResetPassword();
    //   }
    //   else {
    //     this.onSubmit();
    //   }
    // }
  }

  async onResetPassword() {
    // try {
    //   this.setState({ loading: true })
    //   this.props.appContext.showMessage("Mengirim Data")
    //   const reset = await axios.post(`${baseUrl2}/auth/update-password`, {
    //     no_hp: this.state.no_hp,
    //     otp: this.state.otp,
    //     new_password: this.state.new_password
    //   })
    //   if (reset.data.response_code === "00") {
    //     this.props.appContext.showSuccessMessage(reset.data.response_message)
    //     this.setState({ loading: false, allowReset: false })
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //     return this.props.navigation.goBack();
    //   }
    //   else {
    //     this.props.appContext.showMessage(reset.data.response_message)
    //     this.setState({ loading: false, allowReset: false })
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //   }
    // } catch (err) {
    //   this.setState({ loading: false })
    //   console.warn(err)
    // }
  }

  numInputValidation(value) {
    if (value.charAt(0) !== '8') {
      const newValue = value.charAt(0).replace(value, '8');
      this.setState({ no_hp: newValue });
    }
  }

  render() {
    const { no_hp, no_identitas, new_password, otp } = this.state;
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <ScrollView>
          <CustomHeader
            title='Lupa Password'
            goBack={() => this.props.navigation.goBack()}
          />
          <View style={{ alignItems: 'center', paddingTop: 16 }}>
            <View style={{ borderBottomWidth: 1, borderColor: colors.gray2, width: '80%', marginTop: 15 }}>
              <Text style={{ ...globalText.regularText, marginBottom: 15, textAlign: 'center' }}>Kami akan mengirimkan kode verifikasi ke nomor hp anda</Text>
              <Text style={{ ...globalText.smallText, opacity: 0.6, fontWeight: 'bold' }}>No WhatsApp / No Handphone</Text>
              <View style={{ flexDirection: 'row', alignItems: "center", justifyContent: this.state.allowReset ? 'space-between' : null, paddingVertical: this.state.allowReset ? 12 : 0 }}>
                <Text style={{ borderBottomWidth: 0, fontWeight: 'bold' }}>+62{this.state.allowReset ? this.state.text_no_hp : ''}</Text>
                {!this.state.allowReset
                  ? <TextInput
                    value={this.state.text_no_hp}
                    editable={!this.state.allowReset}
                    placeholder="81234567XXXX"
                    onChangeText={text_no_hp => {
                      this.setState({ text_no_hp, no_hp: `0${text_no_hp}` }), this.numInputValidation(text_no_hp);
                    }}
                    style={{ width: '92%', paddingVertical: 16 }}
                    keyboardType="number-pad"
                  />
                  : null}
                {this.state.allowReset ? <Ionicons name="ios-checkmark-circle" color={colors.green} size={normalize(20)} /> : null}
              </View>
            </View>
            {this.state.errors.no_hp
              ? (<View style={{ width: "80%", marginVertical: 10 }} >
                <Text style={{ ...globalText.smallText, color: colors.red }}>{this.state.errors.no_identitas}</Text>
              </View>)
              : null
            }
            {this.state.allowReset
              ? (<>
                <View style={{ borderBottomWidth: 1, borderColor: colors.gray2, width: '80%', marginTop: 15 }}>
                  <Text style={{ fontSize: normalize(10), color: colors.gray3, fontWeight: 'bold' }}>Kode Verifikasi</Text>
                  <TextInput
                    value={otp}
                    placeholder="Masukkan Kode Verifikasi anda"
                    onChangeText={otp => this.setState({ otp })}
                    style={{ paddingVertical: 16 }}
                    keyboardType="number-pad"
                  />
                </View>
                <View style={{ borderBottomWidth: 1, borderColor: colors.gray2, width: '80%', marginTop: 15 }}>
                  <Text style={{ fontSize: normalize(10), color: colors.gray3, fontWeight: 'bold' }}>Password Baru</Text>
                  <TextInput
                    secureTextEntry
                    value={new_password}
                    placeholder="Masukkan password baru anda"
                    onChangeText={new_password => this.setState({ new_password })}
                    style={{ paddingVertical: 16 }}
                  />
                </View>
              </>)
              : null
            }
            <Button
              disabled={this.state.loading}
              loading={this.state.loading}
              title="SELANJUTNYA"
              containerStyle={{ width: '80%', marginBottom: this.state.loading ? height * 0.1 : 0 }}
              buttonStyle={{ marginTop: 15, opacity: 1, borderRadius: 25, backgroundColor: colors.blue2 }}
              onPress={this.state.allowReset ? this.onValidate.bind(this, [
                // "no_identitas",
                "otp",
                "new_password"
              ]) : this.onValidate.bind(this, [
                "no_hp"
              ])}
            // backgroundColor={colors.green}
            />
          </View>
          <Beta />
        </ScrollView>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({

});

export default LupaPassword;
