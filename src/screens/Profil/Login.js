import React from 'react';
import { StyleSheet, View, Text, TextInput, ActivityIndicator, SafeAreaView, } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Axios from 'axios';

import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import Beta from '../../assets/components/Beta';
import colors from '../../assets/constants/colors';
import { globalContainer, globalText } from '../../assets/globalStyles';
import { baseUrl2, width } from '../../assets/constants/constants';
import { normalize } from 'react-native-elements';

class Login extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      text_no_hp: '',
      no_hp: '',
      password: '',
      allowReset: false,
      errors: {},
      securePassword: true,
      loading: false,
    }
  }

  onLogin() {
    // try {
    //   this.setState({ loading: true })
    //   const res = axios.post(`${baseUrl2}/auth/signin`, {
    //     no_hp: this.state.no_hp,
    //     password: this.state.password,
    //   })
    //   console.warn(this.state.no_hp, this.state.password, 'login2: ', res) //check res value
    //   if (res.data.response_code === '00') {
    //     this.props.userContext.setUser2({ ...res.data });
    //     AsyncStorage.setItem('user2', JSON.stringify(res.data));
    //     this.props.navigation.navigate('MenuProfil');
    //     this.props.navigation.navigate('Absensi', { params: res.data });
    //     this.props.appContext.showSuccessMessage('Berhasil Login');
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500);
    //   } else {
    //     // console.warn('other res_code: ', res)
    //     this.props.appContext.showMessage(res.data.response_message);
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500);
    //   }
    //   this.setState({ loading: false })
    // } catch (err) {
    //   console.warn(err)
    //   this.props.appContext.showErrorMessage(err.message);
    //   setTimeout(() => this.props.appContext.hideMessage(), 2500);
    //   this.setState({ loading: false })
    // }
  }

  numInputValidation(value) {
    if (value.charAt(0) !== '8') {
      const newValue = value.charAt(0).replace(value, '8');
      this.setState({ no_hp: newValue });
    }
  }

  render() {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.grayBack1, paddingBottom: 16 }}>
        <View>
          <CustomHeader
            title="Login"
            goBack={() => this.props.navigation.goBack()}
          />
          <View style={{ backgroundColor: colors.grayBack1 }}>
            <View style={{ ...globalContainer.noItemCard, elevation: 0, backgroundColor: 'transparent' }}>
              <Text style={globalText.titleText}>Masuk ke akun Anda</Text>
              <View style={{ ...globalContainer.textInputContainer, marginTop: "10%" }}
              >
                <Text style={{ ...globalText.regularTextGray, fontWeight: 'bold', marginBottom: 8 }}>No Handphone</Text>
                <View style={{ flexDirection: 'row', alignItems: "center" }}>
                  <Text style={{ borderBottomWidth: 0, fontWeight: 'bold' }}>+62</Text>
                  <TextInput
                    value={this.state.text_no_hp}
                    editable={!this.state.allowReset}
                    placeholder="81234567XXXX"
                    onChangeText={text_no_hp => {
                      this.setState({ text_no_hp, no_hp: `0${text_no_hp}` }), this.numInputValidation(text_no_hp);
                    }}
                    style={{ width: '92%', paddingVertical: 8 }}
                    keyboardType="number-pad"
                  />
                </View>
              </View>

              <View style={globalContainer.textInputContainer}>
                <Text style={{ ...globalText.regularTextGray, fontWeight: 'bold', marginBottom: 8 }}>Password</Text>
                <TextInput
                  ref={input => {
                    this.secondTextInput = input;
                  }}
                  autoCapitalize="none"
                  // rightIcon={
                  //   this.state.securePassword ? (
                  //     <MaterialCommunityIcons
                  //       name="eye"
                  //       size={20}
                  //       color={colors.green2}
                  //       onPress={() => this.setState({ securePassword: false })}
                  //     />
                  //   ) : (
                  //       <MaterialCommunityIcons
                  //         name="eye-off"
                  //         size={20}
                  //         color={colors.green2}
                  //         onPress={() => this.setState({ securePassword: true })}
                  //       />
                  //     )
                  // }
                  secureTextEntry={this.state.securePassword}
                  placeholder="Masukkan password anda"
                  onChangeText={password => this.setState({ password })}
                  style={{ paddingVertical: 8 }}
                  textContentType="password"
                  onFocus={() => { }}
                  returnKeyType={'send'}
                />
              </View>

              <View style={{ width: width * 0.8, overflow: 'hidden', alignSelf: 'center', backgroundColor: 'yellow', borderRadius: 15, marginTop: 15, paddingVertical: 4 }}>
                <TouchableItem onPress={this.onLogin.bind(this)} disabled={this.state.loading} >
                  <View style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }}>
                    {this.state.loading
                      ? <ActivityIndicator size='small' color={colors.blue3} style={{ height: 30 }} />
                      : <View style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }}>
                        <FontAwesome name="power-off" size={normalize(24)} color={colors.blue2} />
                        <Text style={{ ...globalText.headerTextBlue, marginHorizontal: 8 }}>Login</Text>
                      </View>
                    }
                  </View>
                </TouchableItem>
              </View>

            </View>
          </View>
          <Beta />
        </View>
      </SafeAreaView>
    )
  }
};

const styles = StyleSheet.create({

});

export default Login;
