import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TextInput, Modal } from 'react-native';
import { Picker } from '@react-native-community/picker'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { normalize, Button } from 'react-native-elements';
import axios from 'axios';

import { baseUrl2 } from '../../assets/constants/constants';
import globalStyles from '../../assets/globalStyles';
import CustomHeader from '../../assets/components/CustomHeader';
import colors from '../../assets/constants/colors';
import TouchableItem from '../../assets/components/TouchableItem';
import Beta from '../../assets/components/Beta';

class RegisterForm extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      no_identitas: '',
      nama: '',
      jenis_kelamin: '',
      alamat: '',
      email: '',
      text_no_hp: '',
      no_hp: '0',
      password: '',
      confirm_password: '',
      nik: '',
      jabatan_pns: '',
      instansi_id: 0,
      instansi: [],
      isPns: false,
      loading: false,
      pickerModal: false,
      instansiModal: false,
      errors: {}
    };
  }

  componentDidMount() {
    this.getInstansi();
  }

  async getInstansi() {
    try {
      const data = await axios.get(`${baseUrl2}/daftar-instansi`);
      this.setState({ instansi: data.data.instansi });
    } catch (err) {
      console.warn(err);
    }
  }

  async onSubmit2() {
    // try {
    //   // console.warn('submit2');
    //   this.props.appContext.showMessage('Mengirim Data');
    //   this.setState({ loading: true });
    //   const objKeys = [
    //     'no_identitas',
    //     'nama',
    //     'jenis_kelamin',
    //     'alamat',
    //     'email',
    //     'no_hp',
    //     'password',
    //     'nik',
    //     'jabatan_pns',
    //     'instansi_id',
    //   ];
    //   const formData = new FormData();
    //   const res = this.props.userContext.user.foto_identitas;
    //   formData.append('foto_identitas', {
    //     name: res.name || res.fileName || 'Foto_identitas',
    //     type: res.type || 'image/jpeg',
    //     uri:
    //       Platform.OS === 'android' ? res.uri : res.uri.replace('file://', '')
    //   });
    //   objKeys.forEach(obj => formData.append(obj, this.state[obj]));
    //   // console.warn(res)
    //   // console.warn(formData);
    //   const data = {
    //     ...this.state,
    //     ...this.props.userContext.user
    //   };
    //   // console.warn('data: ', formData);
    //   // console.warn('real data: ', data);
    //   const req = await axios.post(`${baseUrl2}/auth/signup`, formData);
    //   // console.warn('req', req);
    //   if (
    //     req.data.response_message ===
    //     'user sudah ada, silahkan masukkan kode OTP, untuk mengaktifkan akun'
    //   ) {
    //     // console.warn('submit user sudah ada');
    //     this.props.appContext.showMessage(req.data.response_message);
    //     this.props.userContext.setUser({ ...data });
    //     this.setState({ loading: false });
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500);
    //     return this.props.navigation.navigate('OTPInput', { noHp: req.data.user.no_hp });
    //   }
    //   if (req.data.response_code === '00') {
    //     // console.warn('submit response code 00: ', req.data);
    //     this.props.appContext.showSuccessMessage(req.data.response_message);
    //     this.props.userContext.setUser({ ...data });
    //     this.setState({ loading: false });
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500);
    //     return this.props.navigation.navigate('OTPInput', { noHp: req.data.user.no_hp });
    //   }
    //   // console.warn('submit next step');
    //   this.props.appContext.showMessage(req.data.response_message);
    //   setTimeout(() => this.props.appContext.hideMessage(), 2500);
    //   return this.setState({ loading: false });
    // } catch (error) {
    //   // console.warn('submit error');
    //   console.warn(error);
    //   if (error.message) {
    //     this.props.appContext.showErrorMessage(error.message);
    //   }
    //   this.setState({ loading: false });
    //   setTimeout(() => this.props.appContext.hideMessage(), 2500);
    // }
  }

  onValidate(forms) {
    let errors = {};
    const username_regex = /^[a-zA-Z0-9_.-@]*$/g;
    const password_regex = new RegExp(
      '^(((?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]))|((?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])))(?=.{6,})'
    );
    const number_regex = /\d/g;
    forms.forEach(form => {
      if (this.state[form] === '') {
        return (errors[form] = `${form} harus diisi`);
      }
      if (form === 'email') {
        if (!username_regex.test(this.state.email)) {
          return (errors.email = 'Format email salah');
        }
      }
      if (form === 'no_hp' || form === 'no_identitas') {
        if (!number_regex.test(this.state[form])) {
          return (errors[form] = `Format Salah`);
        }
      }
      if (form === 'no_identitas') {
        if (!number_regex.test(this.state[form])) {
          return (errors[form] = `Format Salah`);
        }
      }
      if (form === 'password') {
        if (this.state[form] !== this.state.confirm_password) {
          return (errors.password =
            'password tidak sama dengan konfirmasi password');
        }
      }
    });
    if (Object.keys(errors).length > 0) {
      return this.setState({ errors });
    } else {
      this.setState({ errors });
      this.onSubmit2();
    }
  }

  numInputValidation(value) {
    if (value.charAt(0) !== '8') {
      const newValue = value.charAt(0).replace(value, '8');
      this.setState({ no_hp: newValue });
    }
  }

  render() {
    // console.warn(this.props.userContext.user);
    // console.warn('instansi: ', this.state.instansi);
    const { no_identitas } = this.state;
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <CustomHeader
          title="Isi Data Diri"
          goBack={() => this.props.navigation.goBack()}
        >
          <Beta />
        </CustomHeader>
        <ScrollView>
          <View style={{ ...globalStyles.$15innerContainer, paddingTop: 0 }}>
            <Text style={[globalStyles.h3Left, { fontWeight: 'bold' }]}>
              (*) harus di isi
            </Text>
            <View style={globalStyles.centerContainer}>
              <View style={{ marginTop: 15, width: '85%' }}>
                <MaterialIcons.Button
                  onPress={() => this.setState({ isPns: !this.state.isPns })}
                  name={this.state.isPns ? 'check-box' : 'check-box-outline-blank'}
                  size={normalize(16)}
                  color={this.state.isPns ? colors.blue2 : colors.grayIcon1}
                  backgroundColor="transparent"
                  underlayColor={colors.grayBack1}
                >
                  <Text style={globalStyles.formLabel}>Daftar sebagai PNS / Non PNSD</Text>
                </MaterialIcons.Button>
              </View>

              {this.state.isPns ? (
                <>
                  <View style={globalStyles.textInputContainer}>
                    <Text style={globalStyles.formLabel}>NIP / NRPD (*)</Text>
                    <TextInput
                      placeholder="Masukkan no identitas pns Anda"
                      onChangeText={nik => this.setState({ nik })}
                      style={{ paddingVertical: 8 }}
                      keyboardType="number-pad"
                      editable={this.state.isPns}
                    />
                  </View>
                  {this.state.errors.nik ? (
                    <View style={{ width: '80%', marginVertical: 10 }}>
                      <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                        {this.state.errors.nik === 'Format Salah'
                          ? `Format Salah`
                          : `NIP harus diisi`}
                      </Text>
                    </View>
                  ) : null}

                  <View style={globalStyles.textInputContainer}>
                    <Text style={globalStyles.formLabel}>Nama Instansi</Text>
                    <Picker
                      selectedValue={this.state.instansi_id}
                      // itemStyle={{ backgroundColor: colors.green3 }}
                      style={{ width: '100%' }}
                      mode='dropdown'
                      onValueChange={value =>
                        this.setState({ instansi_id: value })
                      }
                    >
                      <Picker.Item key={Math.random()} label={'Pilih Instansi'} value={0} />
                      {this.state.instansi.map((value, index) => {
                        return (
                          <Picker.Item
                            key={index}
                            label={value.nama_instansi.toString()}
                            value={value.id}
                          />
                        );
                      })}
                    </Picker>
                    {/* <TextInput
                      placeholder="Masukkan nama instansi tempat Anda bekerja"
                      onChangeText={jabatan_pns =>
                        this.setState({ jabatan_pns })
                      }
                      style={{ paddingVertical: 8 }}
                      editable={this.state.isPns}
                    /> */}
                  </View>
                  {this.state.errors.instansi_id ? (
                    <View style={{ width: '80%', marginVertical: 10 }}>
                      <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                        {this.state.errors.instansi_id === 'Format Salah'
                          ? `Format Salah`
                          : `Nama Instansi harus diisi`}
                      </Text>
                    </View>
                  ) : null}

                  <View style={globalStyles.textInputContainer}>
                    <Text style={globalStyles.formLabel}>Nama Jabatan</Text>
                    <TextInput
                      placeholder="Masukkan nama jabatan Anda"
                      onChangeText={jabatan_pns =>
                        this.setState({ jabatan_pns })
                      }
                      style={{ paddingVertical: 8 }}
                      editable={this.state.isPns}
                    />
                  </View>
                  {this.state.errors.jabatan_pns ? (
                    <View style={{ width: '80%', marginVertical: 10 }}>
                      <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                        {this.state.errors.jabatan_pns === 'Format Salah'
                          ? `Format Salah`
                          : `Nama Jabatan harus diisi`}
                      </Text>
                    </View>
                  ) : null}
                </>
              ) : null}

              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>NIK (*)</Text>
                <TextInput
                  value={no_identitas}
                  placeholder="Masukkan no identitas Anda"
                  onChangeText={no_identitas => this.setState({ no_identitas })}
                  style={{ paddingVertical: 8 }}
                  keyboardType="number-pad"
                />
              </View>
              {this.state.errors.no_identitas ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.no_identitas}
                  </Text>
                </View>
              ) : null}

              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>Nama (*)</Text>
                <TextInput
                  // value={nik}
                  placeholder="Masukkan nama Anda"
                  onChangeText={nama => this.setState({ nama })}
                  style={{ paddingVertical: 8 }}
                />
              </View>
              {this.state.errors.nama ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.nama}
                  </Text>
                </View>
              ) : null}

              <TouchableItem onPress={() => this.setState({ pickerModal: true })}>
                <View style={globalStyles.textInputContainer}>
                  <Text style={globalStyles.formLabel}>Jenis Kelamin (*)</Text>
                  <TextInput
                    value={this.state.jenis_kelamin}
                    editable={false}
                    placeholder="Masukkan jenis kelamin Anda"
                    onChangeText={jenis_kelamin =>
                      this.setState({ jenis_kelamin })
                    }
                    style={{ paddingVertical: 8, color: colors.dark }}
                  />
                </View>
              </TouchableItem>
              {this.state.errors.jenis_kelamin ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.jenis_kelamin}
                  </Text>
                </View>
              ) : null}

              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>Alamat (*)</Text>
                <TextInput
                  // value={nik}
                  placeholder="Masukkan alamat Anda"
                  onChangeText={alamat => this.setState({ alamat })}
                  style={{ paddingVertical: 8 }}
                />
              </View>
              {this.state.errors.alamat ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.alamat}
                  </Text>
                </View>
              ) : null}

              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>Email</Text>
                <TextInput
                  // value={nik}
                  placeholder="Masukkan email Anda"
                  onChangeText={email => this.setState({ email })}
                  style={{ paddingVertical: 8 }}
                />
              </View>
              {this.state.errors.email ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.email}
                  </Text>
                </View>
              ) : null}

              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>
                  No. WhatsApp / No. Hp (*)
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ paddingVertical: 8, borderBottomWidth: 0, fontWeight: 'bold' }}>
                    +62
                  </Text>
                  <TextInput
                    value={this.state.text_no_hp}
                    keyboardType="number-pad"
                    placeholder="812345XXXX"
                    onChangeText={text_no_hp => {
                      this.setState({ text_no_hp, no_hp: `0${text_no_hp}` }), this.numInputValidation(text_no_hp);
                    }}
                    style={{ width: '92%', paddingVertical: 8 }}
                  />
                </View>
              </View>
              {this.state.errors.no_hp ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.no_hp}
                  </Text>
                </View>
              ) : null}

              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>Password (*)</Text>
                <TextInput
                  // value={nik}
                  secureTextEntry
                  placeholder="Masukkan password Anda"
                  onChangeText={password => this.setState({ password })}
                  style={{ paddingVertical: 8 }}
                />
              </View>
              {this.state.errors.password ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.password}
                  </Text>
                </View>
              ) : null}
              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>
                  Konfirmasi Password (*)
                </Text>
                <TextInput
                  // value={nik}
                  secureTextEntry
                  placeholder="Konfirmasi password Anda"
                  onChangeText={confirm_password =>
                    this.setState({ confirm_password })
                  }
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
                title="SELANJUTNYA"
                containerStyle={{ width: '80%', marginBottom: this.state.loading ? height * 0.1 : 0 }}
                buttonStyle={{ marginTop: 15, opacity: 1, borderRadius: 25, backgroundColor: colors.blue2 }}
                onPress={this.state.isPns
                  ? this.onValidate.bind(this, [
                    'no_identitas',
                    'nama',
                    'jenis_kelamin',
                    'alamat',
                    'nik',
                    'no_hp',
                    'password',
                    'confirm_password'
                  ])
                  : this.onValidate.bind(this, [
                    'no_identitas',
                    'nama',
                    'jenis_kelamin',
                    'alamat',
                    'no_hp',
                    'password',
                    'confirm_password'
                  ])
                }
              // backgroundColor={colors.green}
              />
              {/* <Button buttonStyle={{ padding: 8, margin: 16 }} title='test'
                onPress={() => this.setState({ instansiModal: true })}
              /> */}
            </View>
          </View>

          <Modal
            transparent={true}
            visible={this.state.pickerModal}
            onRequestClose={() => this.setState({ pickerModal: false })}
          >
            <TouchableItem onPress={() => this.setState({ pickerModal: false })}>
              <View
                style={{ flex: 1, justifyContent: 'center', padding: 15, alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.3)' }}>
                {gender.map(val => (
                  <TouchableItem key={val.val} onPress={() => this.setState({ jenis_kelamin: val.val, pickerModal: false })}>
                    <View style={{ padding: 10, width: '100%', backgroundColor: colors.white }}                    >
                      <Text style={[globalStyles.h3Left, { color: this.state.jenis_kelamin === val.title ? colors.blue3 : colors.dark }]}>
                        {val.title}
                      </Text>
                    </View>
                  </TouchableItem>
                ))}
              </View>
            </TouchableItem>
          </Modal>

          {/* <Modal
            transparent
            visible={this.state.instansiModal}
            onRequestClose={() => {
              this.setState({ instansiModal: false });
            }}
          >
            <TouchableItem onPress={() => { this.setState({ instansiModal: false }) }} >
              <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.2)' }}>
                <TouchableWithoutFeedback>
                  <View style={{ backgroundColor: 'white', margin: 40, maxHeight: height * 0.6 }}>
                    <FlatList
                      // contentContainerStyle={{ margin: 40 }}
                      data={this.state.instansi}
                      keyExtractor={(item, index) => index.toString()}
                      renderItem={({ item, index }) =>
                        <TouchableItem onPress={() => this.setState({ instansi_id: item.id })}>
                          <Text style={globalText.miniText}>
                            {item.nama_instansi}
                          </Text>
                        <TouchableItem>
                      }
                    />
                  </View>
                </TouchableWithoutFeedback>
              </View>
            </TouchableItem>
          </Modal> */}

        </ScrollView>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({

});

export default RegisterForm;

const gender = [
  {
    val: 'laki-laki',
    title: 'Laki-Laki'
  },
  {
    val: 'perempuan',
    title: 'Perempuan'
  }
];
