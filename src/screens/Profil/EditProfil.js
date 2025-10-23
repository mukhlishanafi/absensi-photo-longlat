import React from 'react';
import { View, Text, TextInput, SafeAreaView, ScrollView, StatusBar, Modal } from 'react-native';
import { Picker } from '@react-native-community/picker'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { normalize, Button } from 'react-native-elements';
import axios from 'axios';

import { baseUrl2 } from '../../assets/constants/constants';
import Beta from '../../assets/components/Beta';
import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import globalStyles from '../../assets/globalStyles';
import colors from '../../assets/constants/colors';

class EditProfil extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      // nama: this.props.userContext.user2.user.nama,
      // jenis_kelamin: this.props.userContext.user2.user.jenis_kelamin.toLowerCase(),
      // alamat: this.props.userContext.user2.user.alamat,
      // email: this.props.userContext.user2.user.email ? this.props.userContext.user2.user.email : '',
      // nik: this.props.userContext.user2.user.nik ? this.props.userContext.user2.user.nik : '',
      // jabatan_pns: this.props.userContext.user2.user.jabatan_pns ? this.props.userContext.user2.user.jabatan_pns : '',
      // instansi_id: this.props.userContext.user2.user.instansi_id ? this.props.userContext.user2.user.instansi_id : '',
      nama: 'this.props.userContext.user2.user.nama',
      jenis_kelamin: 'this.props.userContext.user2.user.jenis_kelamin.toLowerCase()',
      alamat: 'this.props.userContext.user2.user.alamat',
      email: 'this.props.userContext.user2.user.email',
      nik: 'this.props.userContext.user2.user.nik',
      jabatan_pns: 'this.props.userContext.user2.user.jabatan_pns',
      instansi_id: 'this.props.userContext.user2.user.instansi_id',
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
    //   const token = this.props.userContext.user2.token.token
    //   console.warn('token: ', token)
    //   this.props.appContext.showMessage('Mengirim Data');
    //   this.setState({ loading: true });
    //   const objKeys = [
    //     'nama',
    //     'jenis_kelamin',
    //     'alamat',
    //     'email',
    //     'nik',
    //     'jabatan_pns',
    //     'instansi_id',
    //   ];
    //   const formData = new FormData();
    //   objKeys.forEach(obj => formData.append(obj, this.state[obj]));
    //   const data = {
    //     ...this.state,
    //     ...this.props.userContext.user
    //   };
    //   console.warn('data: ', formData);
    //   const req = await axios.post(
    //     `${baseUrl2}/profile/update-profile`, formData,
    //     {
    //       headers: {
    //         'Authorization': `Bearer ${token}`,
    //         'Content-Type': 'application/x-www-form-urlencoded',
    //       }
    //     }
    //   );
    //   console.warn('req', req.data);
    //   if (req.data.response_code === '00') {
    //     this.props.appContext.showMessage(req.data.response_message);
    //     this.props.userContext.setUser({ ...req.data.user });
    //     this.setState({ loading: false });
    //     setTimeout(() => this.props.appContext.hideMessage(), 2500);
    //     return this.props.navigation.goBack();
    //   }
    //   this.props.appContext.showMessage(req.data.response_message);
    //   setTimeout(() => this.props.appContext.hideMessage(), 2500);
    //   return this.setState({ loading: false });
    // } catch (error) {
    //   console.warn(error.message);
    //   if (error.message) {
    //     this.props.appContext.showMessage(error.message);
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

  render() {
    // console.warn(this.props.userContext.user2);
    // const { no_identitas } = this.state;
    // const userData = this.props.userContext.user2;
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <ScrollView>
          <CustomHeader
            title="Pengaturan Profil"
            goBack={() => this.props.navigation.goBack()}
          />
          <View style={{ ...globalStyles.$15innerContainer, paddingTop: 0 }}>
            <Text style={[globalStyles.h3Left, { fontWeight: 'bold', textAlign: 'right', marginTop: 8, marginRight: 8 }]}>
              (*) harus di isi
            </Text>
            <View style={[globalStyles.centerContainer, { backgroundColor: colors.white }]} >
              <View style={globalStyles.textInputContainer}>
                <Text style={globalStyles.formLabel}>Nama (*)</Text>
                <TextInput
                  value={this.state.nama}
                  placeholder="Masukkan nama Anda"
                  onChangeText={nama => this.setState({ nama })}
                  style={{}}
                />
              </View>
              {this.state.errors.nama ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.nama}
                  </Text>
                </View>
              ) : null}

              <TouchableItem onPress={() => this.setState({ pickerModal: true })} >
                <View style={globalStyles.textInputContainer}>
                  <Text style={globalStyles.formLabel}>Jenis Kelamin (*)</Text>
                  <TextInput
                    value={this.state.jenis_kelamin}
                    editable={false}
                    placeholder="Masukkan jenis kelamin Anda"
                    onChangeText={jenis_kelamin =>
                      this.setState({ jenis_kelamin })
                    }
                    style={{ color: colors.dark }}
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
                  value={this.state.alamat}
                  placeholder="Masukkan alamat Anda"
                  onChangeText={alamat => this.setState({ alamat })}
                  style={{}}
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
                  value={this.state.email}
                  placeholder="Masukkan email Anda"
                  onChangeText={email => this.setState({ email })}
                  style={{}}
                />
              </View>
              {this.state.errors.email ? (
                <View style={{ width: '80%', marginVertical: 10 }}>
                  <Text style={[globalStyles.h4Left, { color: colors.red }]}>
                    {this.state.errors.email}
                  </Text>
                </View>
              ) : null}

              <View style={{ marginTop: 15, width: '85%' }}>
                <MaterialIcons.Button
                  onPress={() => this.setState({ isPns: !this.state.isPns })}
                  name={
                    this.state.isPns ? 'check-box' : 'check-box-outline-blank'
                  }
                  size={normalize(16)}
                  color={this.state.isPns ? colors.blue2 : colors.grayIcon1}
                  backgroundColor="transparent"
                  underlayColor={colors.grayBack1}
                >
                  <Text style={globalStyles.formLabel}>Input Data PNS / Non PNSD</Text>
                </MaterialIcons.Button>
              </View>

              {this.state.isPns ? (
                <>
                  <View style={globalStyles.textInputContainer}>
                    <Text style={globalStyles.formLabel}>NIP / NPRD (*)</Text>
                    <TextInput
                      placeholder="Masukkan no identitas pns Anda"
                      onChangeText={nik => this.setState({ nik })}
                      style={{}}
                      keyboardType="number-pad"
                      editable={this.state.isPns}
                      defaultValue={this.state.nik}
                    />
                  </View>
                  {this.state.errors.nik ? (
                    <View style={{ width: '80%', marginVertical: 10 }}>
                      <Text
                        style={[globalStyles.h4Left, { color: colors.red }]}
                      >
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
                      mode="dialog"
                      onValueChange={value => value === 0 ? this.setState({ instansi_id: '' }) : this.setState({ instansi_id: value })}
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
                  </View>
                  {this.state.errors.instansi_id ? (
                    <View style={{ width: '80%', marginVertical: 10 }}>
                      <Text
                        style={[globalStyles.h4Left, { color: colors.red }]}
                      >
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
                      style={{}}
                      editable={this.state.isPns}
                      defaultValue={this.state.jabatan_pns}
                    />
                  </View>
                  {this.state.errors.jabatan_pns ? (
                    <View style={{ width: '80%', marginVertical: 10 }}>
                      <Text
                        style={[globalStyles.h4Left, { color: colors.red }]}
                      >
                        {this.state.errors.jabatan_pns === 'Format Salah'
                          ? `Format Salah`
                          : `Nama Jabatan harus diisi`}
                      </Text>
                    </View>
                  ) : null}
                </>
              ) : null}

              <Button
                disabled={this.state.loading}
                loading={this.state.loading}
                title="UBAH PROFIL"
                containerStyle={{
                  width: '80%',
                  marginBottom: this.state.loading ? height * 0.1 : 0
                }}
                buttonStyle={{
                  marginTop: 15,
                  opacity: 1,
                  borderRadius: 25,
                  backgroundColor: colors.blue2
                }}
                onPress={
                  this.state.isPns
                    ? this.onValidate.bind(this, [
                      'nama',
                      'jenis_kelamin',
                      'alamat',
                      'nik',
                    ])
                    : this.onValidate.bind(this, [
                      'nama',
                      'jenis_kelamin',
                      'alamat',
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
            <TouchableItem
              onPress={() => this.setState({ pickerModal: false })}
            >
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  padding: 15,
                  alignItems: 'center',
                  backgroundColor: 'rgba(0,0,0,0.3)'
                }}
              >
                {gender.map(val => (
                  <TouchableItem
                    key={val.val}
                    onPress={() =>
                      this.setState({
                        jenis_kelamin: val.val,
                        pickerModal: false
                      })
                    }
                  >
                    <View
                      style={{
                        padding: 10,
                        width: '100%',
                        backgroundColor: colors.white
                      }}
                    >
                      <Text
                        style={[
                          globalStyles.h3Left,
                          {
                            color:
                              this.state.jenis_kelamin === val.title
                                ? colors.blue3
                                : colors.dark
                          }
                        ]}
                      >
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
          <Beta />
        </ScrollView>
      </SafeAreaView>
    );
  }
}

export default EditProfil;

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
