import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Linking,
  SafeAreaView,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {normalize} from 'react-native-elements';

import colors from '../../assets/constants/colors';
import {width} from '../../assets/constants/constants';
import {globalText} from '../../assets/globalStyles';
import TouchableItem from '../../assets/components/TouchableItem';
import Beta from '../../assets/components/Beta';
import InProgressModal from '../../assets/components/InProgressModal';

class Profil extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      devModal: false,
      devFeature: '',
    };
  }

  // componentDidMount() {
  //   this.getRanking2()
  // }

  async onLogout() {
    try {
      // this.setState({ loading: true })
      // // await AsyncStorage.removeItem("user")
      // await AsyncStorage.removeItem("user2")
      // await AsyncStorage.removeItem("Presensi")
      // this.props.userContext.clearUser()
      // this.props.presensiContext.clearPresensi()
      // this.props.navigation.navigate('Absensi')
      // this.setState({ loading: false })
      // this.props.appContext.showSuccessMessage('Berhasil Sign Out');
      // setTimeout(() =>
      //   this.props.appContext.hideMessage(),
      //   2500);
    } catch (err) {
      console.warn(err.message);
      // this.props.appContext.showErrorMessage(err.message);
      // setTimeout(() =>
      //   this.props.appContext.hideMessage(),
      //   2500);
    }
  }

  render() {
    // const presensi = this.props.presensiContext
    // console.warn('data: ', presensi)
    // const user = this.props.userContext.user2 ? this.props.userContext.user2.user : null;
    const presensi = {
      rank: {
        rangking: '12',
        absensi: '23',
        affiliate: '34',
        gotong_royong: '45',
      },
    };
    const user = {nama: 'dummy user', no_identitas: '1234567890'};
    // const user = null
    const arrNama = user ? user.nama.split(' ') : '';
    let inisial = '';
    for (let i = 0; i < arrNama.length && i <= 1; i++) {
      inisial = inisial.concat(arrNama[i].charAt(0).toUpperCase());
    }
    let menuProfil = user ? Kategori : EditedKategori;
    return (
      <SafeAreaView style={{flex: 1, backgroundColor: colors.grayBack1}}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header "profil saya" + icon inbox */}
          <View
            style={{
              backgroundColor: colors.blue2,
              width: width,
              paddingBottom: 8,
              borderBottomEndRadius: 8,
              borderBottomStartRadius: 8,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginVertical: 8,
                marginHorizontal: 16,
              }}>
              <View style={{width: normalize(16), height: normalize(16)}} />
              <Text
                style={{...globalText.regularTextWhite, fontWeight: 'bold'}}>
                Profil Saya
              </Text>
              <TouchableItem
                onPress={() => this.props.navigation.navigate('Inbox')}>
                <MaterialCommunityIcons
                  name="email-outline"
                  size={normalize(16)}
                  color={colors.white}
                />
              </TouchableItem>
            </View>

            {/* Informasi Akun (inisial, nama, kode?, versi app, peringkat, poin, affiliate) */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                margin: 8,
                marginHorizontal: 24,
              }}>
              <View style={{flexDirection: 'row'}}>
                {user ? (
                  <View
                    style={{
                      backgroundColor: colors.white,
                      height: 30,
                      width: 30,
                      borderRadius: 15,
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginRight: 8,
                    }}>
                    <Text style={globalText.smallText}>
                      {inisial ? inisial : ''}
                    </Text>
                  </View>
                ) : (
                  <MaterialCommunityIcons
                    name="account-circle"
                    size={28}
                    color={colors.white}
                    style={{marginRight: 8}}
                  />
                )}
                <View>
                  <Text
                    style={{...globalText.smallTextWhite, fontWeight: 'bold'}}>
                    {user ? user.nama.toUpperCase() : 'Hai, User'}
                  </Text>
                  <Text style={globalText.smallTextWhite}>
                    {user ? user.no_identitas : 'Silahkan Login'}
                  </Text>
                </View>
              </View>
              <Text style={globalText.smallTextWhite}>Version 1.1.0</Text>
            </View>

            <View
              style={{
                backgroundColor: colors.white,
                width: width - 48,
                height: 1,
                marginVertical: 8,
                alignSelf: 'center',
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'center',
                marginHorizontal: 24,
              }}>
              <View style={{alignItems: 'center'}}>
                <Entypo name="trophy" size={23} color={colors.white} />
                <Text style={globalText.smallTextWhite}>Peringkat</Text>
                <Text
                  style={{...globalText.smallTextWhite, fontWeight: 'bold'}}>
                  #
                  {presensi.rank &&
                  presensi.rank.rangking !==
                    'Pada Periode ini Anda belum memiliki point'
                    ? presensi.rank.rangking
                    : ' - '}
                </Text>
              </View>

              <View
                style={{backgroundColor: colors.white, height: '85%', width: 1}}
              />

              <View style={{alignItems: 'center'}}>
                <MaterialCommunityIcons
                  name="plus-circle-multiple-outline"
                  size={23}
                  color={colors.white}
                />
                <Text style={globalText.smallTextWhite}>Poin</Text>
                <Text
                  style={{...globalText.smallTextWhite, fontWeight: 'bold'}}>
                  {presensi.rank && presensi.rank.absensi
                    ? presensi.rank.absensi
                    : ' - '}
                </Text>
              </View>

              <View
                style={{backgroundColor: colors.white, height: '85%', width: 1}}
              />

              <View style={{alignItems: 'center'}}>
                <FontAwesome
                  name="handshake-o"
                  size={23}
                  color={colors.white}
                />
                <Text style={globalText.smallTextWhite}>Affiliate</Text>
                <Text
                  style={{...globalText.smallTextWhite, fontWeight: 'bold'}}>
                  {presensi.rank && presensi.rank.affiliate
                    ? presensi.rank.affiliate
                    : ' - '}
                </Text>
              </View>

              <View
                style={{backgroundColor: colors.white, height: '85%', width: 1}}
              />

              <View style={{alignItems: 'center'}}>
                <MaterialCommunityIcons
                  name="human-greeting"
                  size={23}
                  color={colors.white}
                />
                <Text style={globalText.smallTextWhite}>
                  Gotong{'\n'}Royong
                </Text>
                <Text
                  style={{...globalText.smallTextWhite, fontWeight: 'bold'}}>
                  {presensi.rank && presensi.rank.gotong_royong
                    ? presensi.rank.gotong_royong
                    : ' - '}
                </Text>
              </View>
            </View>
          </View>

          {/* Flatlist Kategori - Subkategori */}
          <View style={{paddingBottom: 16}}>
            {menuProfil.map((section, id) => {
              let sectionLength = section.data.length;
              return (
                <View key={id.toString()}>
                  <Text
                    style={{
                      ...globalText.smallTextGray,
                      fontWeight: 'bold',
                      paddingLeft: 8,
                      marginVertical: 8,
                    }}>
                    {section.title}
                  </Text>
                  {section.data.map((item, index) => {
                    return (
                      <View key={index.toString()}>
                        <View>
                          <TouchableItem
                            onPress={
                              item.route
                                ? item.subRoute
                                  ? () =>
                                      this.props.navigation.navigate(
                                        item.route,
                                        {screen: item.subRoute},
                                      )
                                  : () =>
                                      this.props.navigation.navigate(item.route)
                                : item.link
                                ? () => Linking.openURL(item.link)
                                : () =>
                                    this.setState({
                                      devModal: true,
                                      devFeature: item.subkategori,
                                    })
                            }>
                            <View
                              style={{
                                backgroundColor: colors.white,
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: 8,
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                }}>
                                {item.iconType === 'MaterialCommunityIcons' ? (
                                  <MaterialCommunityIcons
                                    name={item.icon}
                                    size={normalize(14)}
                                    color={
                                      item.iconColor
                                        ? item.iconColor
                                        : colors.blue4
                                    }
                                  />
                                ) : (
                                  <Entypo
                                    name="help-with-circle"
                                    size={normalize(14)}
                                    color={colors.blue4}
                                  />
                                )}
                                <Text
                                  style={{
                                    ...globalText.smallText,
                                    marginLeft: 8,
                                  }}>
                                  {item.subkategori}
                                </Text>
                              </View>
                              <Entypo
                                name="chevron-right"
                                size={normalize(12)}
                                color={colors.gray2}
                                style={{alignSelf: 'center', marginRight: 8}}
                              />
                            </View>
                          </TouchableItem>
                        </View>
                        <View
                          style={{
                            backgroundColor:
                              sectionLength == index + 1
                                ? 'transparent'
                                : colors.grayText1,
                            width: '98%',
                            height: 1,
                            alignSelf: 'center',
                          }}
                        />
                      </View>
                    );
                  })}
                </View>
              );
            })}

            {/* tombol logout */}
            {user ? (
              <View
                style={{
                  width: width * 0.95,
                  overflow: 'hidden',
                  alignSelf: 'center',
                  backgroundColor: 'yellow',
                  borderRadius: 15,
                  marginVertical: 16,
                  paddingVertical: 4,
                }}>
                <TouchableItem
                  onPress={() => this.onLogout()}
                  style={{flex: 1}}>
                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'row',
                    }}>
                    <FontAwesome
                      name="power-off"
                      size={normalize(24)}
                      color={colors.blue2}
                    />
                    <Text
                      style={{
                        ...globalText.headerTextBlue,
                        marginHorizontal: 8,
                      }}>
                      Sign Out
                    </Text>
                  </View>
                </TouchableItem>
              </View>
            ) : (
              <>
                <View
                  style={{
                    width: width * 0.8,
                    overflow: 'hidden',
                    alignSelf: 'center',
                    backgroundColor: 'yellow',
                    borderRadius: 15,
                    marginTop: 15,
                    paddingVertical: 4,
                  }}>
                  <TouchableItem
                    onPress={() => this.props.navigation.navigate('Login')}
                    style={{flex: 1}}
                    disabled={this.state.loading}>
                    <View
                      style={{
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'row',
                      }}>
                      <View
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexDirection: 'row',
                        }}>
                        <FontAwesome
                          name="power-off"
                          size={normalize(24)}
                          color={colors.blue2}
                        />
                        <Text
                          style={{
                            ...globalText.headerTextBlue,
                            marginHorizontal: 8,
                          }}>
                          Login
                        </Text>
                      </View>
                    </View>
                  </TouchableItem>
                </View>

                <TouchableItem
                  onPress={() =>
                    this.props.navigation.navigate('LupaPassword')
                  }>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignSelf: 'center',
                      marginTop: 15,
                    }}>
                    <Text style={globalText.headerTextBlue}>
                      Lupa Password?
                    </Text>
                  </View>
                </TouchableItem>

                <TouchableItem
                  onPress={() => this.props.navigation.navigate('Register')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignSelf: 'center',
                      marginTop: 15,
                    }}>
                    <Text style={globalText.headerTextBlue}>Daftar</Text>
                  </View>
                </TouchableItem>
              </>
            )}
          </View>
          <Beta />
        </ScrollView>
        <InProgressModal
          visible={this.state.devModal}
          onClose={() => this.setState({devModal: false})}
          feature={this.state.devFeature}
        />
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Profil;

const Kategori = [
  {
    // id: '1',
    title: 'Akun',
    data: [
      {
        id: '11',
        subkategori: 'Pengaturan Profil',
        iconType: 'MaterialCommunityIcons',
        icon: 'account-edit',
        route: 'ProfilStack',
        subRoute: 'EditProfil',
      },
      {
        id: '12',
        subkategori: 'Kartu Siabuh',
        iconType: 'MaterialCommunityIcons',
        icon: 'wallet',
      },
    ],
  },
  {
    // id: '2',
    title: 'Keamanan',
    data: [
      {
        id: '21',
        subkategori: 'Ubah Kata Sandi',
        route: 'ProfilStack',
        subRoute: 'GantiPassword',
        iconType: 'MaterialCommunityIcons',
        icon: 'lock-outline',
      },
    ],
  },
  {
    // id: '3',
    title: 'Informasi SiAbuh',
    data: [
      {
        id: '31',
        subkategori: 'Riwayat Saya',
        route: 'ProfilStack',
        subRoute: 'Riwayat',
        iconType: 'MaterialCommunityIcons',
        icon: 'text-box-outline',
      },
      {
        id: '32',
        subkategori: 'Rekap Saya',
        route: 'ProfilStack',
        subRoute: 'Rekap',
        iconType: 'MaterialCommunityIcons',
        icon: 'badge-account-horizontal-outline',
      },
      {
        id: '33',
        subkategori: 'Izin Saya',
        route: 'ProfilStack',
        subRoute: 'Izin',
        iconType: 'MaterialCommunityIcons',
        icon: 'timer-off',
      },
    ],
  },
  {
    // id: '4',
    title: 'Fitur',
    data: [
      {
        id: '41',
        subkategori: 'Undang Teman',
        route: 'UndangTeman',
        iconType: 'MaterialCommunityIcons',
        icon: 'gift-outline',
        iconColor: 'red',
      },
    ],
  },
  {
    // id: '5',
    title: 'Tentang',
    data: [
      {
        id: '51',
        subkategori: 'Keuntungan Pakai Siabuh',
        iconType: 'MaterialCommunityIcons',
        icon: 'medal',
        // link: 'https://adminsiabuh.com/register/KF5eHvPHCu'
      },
      {
        id: '52',
        subkategori: 'Panduan Siabuh',
        iconType: 'MaterialCommunityIcons',
        icon: 'ballot-outline',
        // link: 'https://adminsiabuh.com/register/KF5eHvPHCu'
      },
      {
        id: '53',
        subkategori: 'Kebijakan Privasi',
        iconType: 'MaterialCommunityIcons',
        icon: 'shield-half-full',
        // link: 'https://adminsiabuh.com/register/KF5eHvPHCu'
      },
      {
        id: '54',
        subkategori: 'Pusat Bantuan',
        route: 'Bantuan',
        iconType: 'MaterialCommunityIcons',
        icon: 'comment-question-outline',
      },
    ],
  },
];

const EditedKategori = [
  {
    // id: '5',
    title: 'Tentang',
    data: [
      {
        id: '51',
        subkategori: 'Keuntungan Pakai Siabuh',
        iconType: 'MaterialCommunityIcons',
        icon: 'medal',
        // link: 'https://adminsiabuh.com/register/KF5eHvPHCu'
      },
      {
        id: '52',
        subkategori: 'Panduan Siabuh',
        iconType: 'MaterialCommunityIcons',
        icon: 'ballot-outline',
        // link: 'https://adminsiabuh.com/register/KF5eHvPHCu'
      },
      {
        id: '53',
        subkategori: 'Kebijakan Privasi',
        iconType: 'MaterialCommunityIcons',
        icon: 'shield-half-full',
        // link: 'https://adminsiabuh.com/register/KF5eHvPHCu'
      },
      {
        id: '54',
        subkategori: 'Pusat Bantuan',
        route: 'Bantuan',
        iconType: 'MaterialCommunityIcons',
        icon: 'comment-question-outline',
      },
    ],
  },
];
