import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, StatusBar, TextInput } from 'react-native';
import { normalize, Button } from 'react-native-elements';

import CustomHeader from '../../assets/components/CustomHeader';
import Beta from '../../assets/components/Beta';
import colors from '../../assets/constants/colors';

class GantiPassword extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      new_password: "",
      old_password: "",
      confirm_password: "",

      loading: false,
      pickerModal: false,
      errors: {},
    }
  }

  async onSubmit() {
    // try {
    //   console.warn('submit')
    //   const user2 = this.props.userContext.user2
    //   this.props.appContext.showMessage("Mengirim Data")
    //   this.setState({ loading: true })
    //   const req = await axios.post(`${baseUrl2}/profile/update-password`, {
    //     old_password: this.state.old_password,
    //     new_password: this.state.new_password,
    //   }, {
    //     headers: {
    //       Authorization: `Bearer ${user2.token.token}`
    //     }
    //   })
    //   console.warn('submit req: ', req)
    //   if (req.data.response_code === "00") {
    //     this.props.appContext.showSuccessMessage(req.data.response_message)
    //     // this.props.userContext.setUser({ ...data })
    //     this.setState({ loading: false })
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //     return this.props.navigation.goBack()
    //   }
    //   this.props.appContext.showErrorMessage(req.data.response_message)
    //   setTimeout(() => this.props.appContext.hideMessage(), 2500)
    //   return this.setState({ loading: false })
    // } catch (error) {
    //   console.warn(error.message)
    //   this.setState({ loading: false })
    //   this.props.appContext.showErrorMessage(error.message)
    //   setTimeout(() => this.props.appContext.hideMessage(), 2500)
    // }
  }

  onValidate(forms) {
    let errors = {};
    // const username_regex = /^[a-zA-Z0-9_.-@]*$/g;
    // const password_regex = new RegExp("^(((?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]))|((?=.*[a-z])(?=.*[A-Z])(?=.*[!@#\$%\^&\*])))(?=.{6,})");
    forms.forEach(form => {
      if (this.state[form] === '') {
        return errors[form] = `${form} harus diisi`
      }
      if (form === 'new_password') {
        if (this.state[form] !== this.state.confirm_password) {
          return (errors.confirm_password =
            'password tidak sama dengan konfirmasi password');
        }
      }
    })
    if (Object.keys(errors).length > 0) {
      return this.setState({ errors })
    } else {
      this.setState({ errors })
      this.onSubmit();
    }
  }

  render() {
    // const userData = this.props.userContext.user2
    const userData = { user: { nama: 'dummy user' } }
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <ScrollView>
          <CustomHeader
            title='Ubah Password'
            goBack={() => this.props.navigation.goBack()}
          />
          <View style={globalStyles.$15innerContainer}>
            <View style={[globalStyles.centerContainer, { backgroundColor: "white" }]}>
              <Text style={[globalStyles.h4Center, { marginBottom: 15 }]}>Hai {userData.user.nama},{'\n'}
                Silahkan masukkan Password Lama dan Password Baru Anda
                </Text>

              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>Password Lama</Text>
                <TextInput
                  // value={nik}
                  secureTextEntry
                  placeholder="Masukkan password lama Anda"
                  onChangeText={old_password => this.setState({ old_password })}
                  style={{ paddingVertical: 8 }}
                />
              </View>
              {this.state.errors.old_password ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.old_password}
                  </Text>
                </View>
              ) : null}

              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>Password Baru</Text>
                <TextInput
                  // value={nik}
                  secureTextEntry
                  placeholder="Masukkan password baru Anda"
                  onChangeText={new_password => this.setState({ new_password })}
                  style={{ paddingVertical: 8 }}
                />
              </View>
              {this.state.errors.new_password ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.new_password}
                  </Text>
                </View>
              ) : null}

              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>
                  Konfirmasi Password Baru
                </Text>
                <TextInput
                  // value={nik}
                  secureTextEntry
                  placeholder="Konfirmasi password baru Anda"
                  onChangeText={confirm_password => this.setState({ confirm_password })}
                  style={{ paddingVertical: 8 }}
                />
              </View>
              {this.state.errors.confirm_password ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.confirm_password}
                  </Text>
                </View>
              ) : null}

              <Button
                disabled={this.state.loading}
                loading={this.state.loading}
                title="KIRIM"
                containerStyle={{ width: '80%', marginBottom: this.state.loading ? height * 0.1 : 0 }}
                buttonStyle={{ marginTop: 15, opacity: 1, borderRadius: 25, backgroundColor: colors.blue2 }}
                onPress={this.onValidate.bind(this, [
                  "old_password",
                  "new_password",
                  "confirm_password",
                ])}
              // backgroundColor={colors.green}
              />
            </View>
          </View>
          <Beta />
        </ScrollView>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({

});

export default GantiPassword;
