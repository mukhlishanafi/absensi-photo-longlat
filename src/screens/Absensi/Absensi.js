import React from 'react';
import {
  ScrollView,
  RefreshControl,
  Alert,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import axios from 'axios';
import moment from 'moment';
import momentHijri from 'moment-hijri';
import 'moment/locale/id';

import HeaderContainer from '../../assets/components/Absensi/HeaderContainer';
import AbsensiHeader from '../../assets/components/Absensi/AbsensiHeader';
import AbsensiPoin from '../../assets/components/Absensi/AbsensiPoin';
import InformasiArticle from '../../assets/components/Absensi/InformasiArticle';
import BerkahArticle from '../../assets/components/Absensi/BerkahArticle';
import BeritaArticle from '../../assets/components/Absensi/BeritaArticle';
import AbsensiSubmit from '../../assets/components/Absensi/AbsensiSubmit';
import FeedPreview from '../../assets/components/Absensi/FeedPreview';
import GotongSubmit from '../../assets/components/Absensi/GotongSubmit';
import Beta from '../../assets/components/Beta';

import colors from '../../assets/constants/colors';
import {width, baseUrl2} from '../../assets/constants/constants';
// import InProgress from '../Riwayat/InProgress';

moment.locale('id');
momentHijri.updateLocale('id', {
  iMonths: [
    'Muharram',
    'Shafar',
    "Rabi'ul Awal",
    "Rabi'ul Akhir",
    'Jumadil Awal',
    'Jumadil Akhir',
    'Rajab',
    "Sya'ban",
    'Ramadhan',
    'Syawal',
    'Dzulqaidah',
    'Dzulhijjah',
  ],
});

class Absensi extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      // Setting Absensi
      periodeId: 'Periode belum diset oleh Admin',
      periodeLength: 'Invalid date',
      start: 0,
      end: 0,
      isApproved: 1,
      penilaian: {},

      gpsAlert: false,
      gpsEnabled: false,
      prayTimes: null,
      address: 'Sumatra Selatan,Indonesia',
      rank: '',
      enableButton: false,
      presenceFinish: false,

      duration: 24 * 3600,
      startDate: moment(),
      startHijri: momentHijri(),
      hijriCorrection: 0,

      // Setting Gotong Royong
      grFinish: false,
      grDuration: 7 * 24 * 3600,
      grEnableButton: false,
      grText: '',
      dataGotong: [],
      settingGotong: [],
      selectedGotongId: 1,
      intervalUpload: 14,
      locationsModal: false,
      fotoSebelum: false,
      inGotongRoyong: false,

      // Artikel
      info: [],
      previewInfo: [],
      news: [],
      previewNews: [],
      voucher: [],
      previewVoucher: [],

      // Misc
      loading: false,
      refreshing: false,
      selectedIndex: 0,
      presenceFeature: '',
      presenceModal: false,

      isBlink: false,

      presensi: {},
    };
    this.scrollRef = React.createRef();
    this.getTodaySetting();
  }

  async componentDidMount() {
    this.getInfo();
    this.getVoucher();
    this.getNews();
    setInterval(() => {
      this.setState(
        (prev) => ({
          selectedIndex:
            prev.selectedIndex === this.state.previewInfo.length - 1
              ? 0
              : prev.selectedIndex + 1,
        }),
        () => {
          this.scrollRef.current.scrollTo({
            animated: true,
            x: width * this.state.selectedIndex,
            y: 0,
          });
        },
      );
    }, 5000);
    // StatusBar.setHidden(true, 'slide')
  }

  componentWillUnmount() {
    clearInterval();
  }

  async getTodaySetting() {
    // console.warn('get setting')
    try {
      const res = await axios.get(`${baseUrl2}/setting-presensi`);
      // console.warn('setting data:', res.data.setting);
      this.getCurrentLocation();
      const start = moment(res.data.setting['periode awal']).format('L');
      const end = moment(res.data.setting['periode akhir']).format('L');
      // this.props.presensiContext.setPresensi({
      //   periodeId: res.data.setting.period_id,
      // })
      this.setState(
        {
          // start: parseInt(res.data.setting['set awal dalam menit']),
          // end: parseInt(res.data.setting['set akhir dalam menit']),
          start: Number(res.data.setting['set awal dalam menit']),
          end: Number(res.data.setting['set akhir dalam menit']),
          periodeLength: `${start} - ${end}`,
          periodeId: res.data.setting.period_id,
          isApproved: res.data.setting.is_approved,
          penilaian: res.data.setting.penilaian,
        },
        // () => {
        //   if (this.props.userContext.user2) {
        //     this.getRanking2()
        //   }
        // }
      );
    } catch (err) {
      console.warn('setting: ', err.message);
    }
  }

  async getSettingGotong() {}

  async getInfo() {
    try {
      this.setState({info: []});
      const infoData = await axios.get(`${baseUrl2}/pengumuman`);
      // console.warn('pengumuman: ', infoData);
      const previewInfo = infoData.data.pengumuman.slice(0, 5);
      this.setState({info: infoData.data.pengumuman, previewInfo});
    } catch (err) {
      console.warn(err.message);
      // this.setState({ refreshing: false })
    }
  }

  async getVoucher() {
    try {
      const voucherData = await axios.get(`${baseUrl2}/voucher`);
      // console.warn('voucher: ', voucherData.data.voucher)
      const previewVoucher = voucherData.data.voucher.slice(0, 5);
      this.setState({voucher: voucherData.data.voucher, previewVoucher});
    } catch (err) {}
  }

  async getNews() {
    try {
      const newsData = await axios.get(`${baseUrl2}/berita`);
      //  console.warn('berita: ', newsData.data.periode)
      const previewNews = newsData.data.periode.slice(0, 5);
      this.setState(
        {news: newsData.data.periode, previewNews, refreshing: false},
        // () => { this.deeplinkHandler() }
      );
    } catch (err) {
      console.warn(err.message);
      this.setState({refreshing: false});
    }
  }

  async submitAbsensi() {}

  async openCamera() {}

  async submitGotong() {}

  async openCameraGotong() {}

  async getCurrentLocation() {}

  durationHandler(newDuration) {
    this.setState({duration: newDuration});
  }

  backwardDateHandler() {}

  forwardDateHandler() {}

  deeplinkHandler() {}

  refreshComponent() {}

  // slider function
  setSelectedIndex = (event) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const viewSize = event.nativeEvent.layoutMeasurement;

    // Divide the horizontal offset by the width of the view to see which page is visible
    const selectedIndex = Math.round(contentOffset.x / viewSize.width);
    this.setState({selectedIndex});
  };

  loginAlert() {
    Alert.alert('Anda Belum Login', 'Silahkan Login terlebih dahulu!', [
      {text: 'Batal', style: 'cancel'},
      {
        text: 'Login',
        style: 'default',
        onPress: () => this.props.navigation.navigate('Profil'),
      },
    ]);
  }

  render() {
    // get initial userName
    const arrNama = dummyUserData ? dummyUserData.nama.split(' ') : '';
    let inisial = '';
    for (let i = 0; i < arrNama.length && i <= 1; i++) {
      inisial = inisial.concat(arrNama[i].charAt(0).toUpperCase());
    }

    return (
      <SafeAreaView style={styles.mainContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this.refreshComponent}
            />
          }>
          <HeaderContainer>
            <AbsensiHeader
              user={dummyUserData}
              // user={null}
              periodeId={this.state.periodeId}
              periodeLength={this.state.periodeLength}
              presensiHandler={() =>
                this.props.navigation.navigate('ProfilStack', {
                  screen: 'Riwayat',
                })
              }
              loginHandler={() => this.loginAlert()}
              profilHandler={() => this.props.navigation.navigate('Profil')}
              inisial={inisial}
            />
            <AbsensiPoin
              presensi={dummyPresensi}
              // presensi={this.state.presensi}
            />
            <InformasiArticle
              scrollRef={this.scrollRef}
              previewInfo={this.state.previewInfo}
              selectedIndex={this.state.selectedIndex}
              setSelectedIndex={this.setSelectedIndex}
              navigation={this.props.navigation}
            />
          </HeaderContainer>

          <AbsensiSubmit
            user={dummyUserData}
            prayTimes={dummyPrayTimes}
            // prayTimes={this.state.prayTimes}
            enableButton={this.state.enableButton}
            gpsEnabled={this.state.gpsEnabled}
            loading={this.state.loading}
            isBlink={this.state.isBlink}
            duration={this.state.duration}
            address={this.state.address}
            startDate={this.state.startDate}
            startHijri={this.state.startHijri}
            hijriCorrection={this.state.hijriCorrection}
            submitAbsensi={() => this.submitAbsensi()}
            openCamera={() => this.openCamera(moment())}
            getCurrentLocation={() => this.getCurrentLocation()}
            backwardDateHandler={() => this.backwardDateHandler()}
            forwardDateHandler={() => this.forwardDateHandler()}
            durationHandler={(duration) => this.setState({duration: duration})}
            loginHandler={() => this.loginAlert()}
            onProgressHandler={() =>
              this.setState({
                presenceModal: true,
                presenceFeature: 'Absensi Shubuh',
              })
            }
          />

          <FeedPreview navigation={this.props.navigation} />

          <GotongSubmit
            user={dummyUserData}
            dataGotong={this.state.dataGotong}
            fotoSebelum={this.state.fotoSebelum}
            gpsEnabled={this.state.gpsEnabled}
            grDuration={this.state.grDuration}
            grEnableButton={this.state.grEnableButton}
            grText={this.state.grText}
            isBlink={this.state.isBlink}
            loading={this.state.loading}
            selectedGotongId={this.state.selectedGotongId}
            submitGotong={() => this.submitGotong()}
            openCameraGotong={() => this.openCameraGotong()}
            getSettingGotong={() => this.getSettingGotong()}
            grDurationHandler={(duration) =>
              this.setState({grDuration: duration})
            }
            loginHandler={() => this.loginAlert()}
            onProgressHandler={() =>
              this.setState({
                presenceModal: true,
                presenceFeature: 'Gotong Royong',
              })
            }
          />

          <BerkahArticle
            navigation={this.props.navigation}
            previewVoucher={this.state.previewVoucher}
          />

          <BeritaArticle
            navigation={this.props.navigation}
            previewNews={this.state.previewNews}
          />

          <Beta />
        </ScrollView>
      </SafeAreaView>
    );
  }
}

export default Absensi;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
});

const dummyUserData = {
  nama: 'dummy user',
  jabatan_pns: 'jabatan PNS',
};

const dummyPresensi = {
  rank: {
    rangking: 12,
    absensi: 23,
    affiliate: 34,
    gotong_royong: 45,
  },
};

const dummyPrayTimes = {
  fajr: '00.00',
  dhuhr: '00.00',
  asr: '00.00',
  maghrib: '00.00',
  isha: '00.00',
};
