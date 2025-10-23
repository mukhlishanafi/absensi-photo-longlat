import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Linking,
  Platform,
  ScrollView,
  Image,
  ImageBackground,
  Alert,
  SafeAreaView,
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {normalize} from 'react-native-elements';

import {width} from '../../assets/constants/constants';
import colors from '../../assets/constants/colors';
import {globalText} from '../../assets/globalStyles';
import CustomHeader from '../../assets/components/CustomHeader';
import Beta from '../../assets/components/Beta';
import InProgressModal from '../../assets/components/InProgressModal';
import TouchableItem from '../../assets/components/TouchableItem';

class FeedDetails extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      bookmark: false,
      devModal: false,
      devFeature: '',
      // places: dummyUpdates,
      // selectedId: '',
      // selectedPlace: {},
    };
  }

  componentDidMount() {
    // const id = this.props.route.params.selectedId
    // this.setState({ selectedId: id })
    // const place = dummyUpdates.filter((item) => item.id === id)
    // this.setState({ selectedPlace: place })
  }

  dashLine() {
    const n = Math.round(width / 8);
    return [...Array(n)].map((e, i) => (
      <View key={i} style={styles.dotSeparator} />
    ));
  }

  directionMap = (latitude, longitude) => {
    // const url = Platform.select({
    //   //TODO currently no method found for ios
    //   ios: "maps:" + latitude + "," + longitude + "?q=" + label,

    //   //* correct method for android for open navigation to location
    //   android: `google.navigation:q=${latitude},${longitude}`
    // });

    const url = `google.navigation:q=${latitude},${longitude}`;

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          return console.warn('Cannot open navigation');
        }
      })
      .catch((err) => console.warn(err));

    // Linking.openURL(`google.navigation:q=${latitude},${longitude}`);

    //? open in browser
    // Platform.select({
    //   ios: () => {
    //     Linking.openURL('http://maps.apple.com/maps?daddr=' + latitude + ',' + longitude);
    //   },
    //   android: () => {
    //     Linking.openURL('http://maps.google.com/maps?daddr=' + latitude + ',' + longitude);
    //   }
    // });
  };

  linkToMap(latitude, longitude, place) {
    const label = place ? place.replace(' ', '+') : 'Custom Label';

    const url = Platform.select({
      ios: 'maps:' + latitude + ',' + longitude + '?q=' + label,
      android: 'geo:' + latitude + ',' + longitude + '?q=' + label,
    });

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          const browser_url =
            'https://www.google.com/maps/@' +
            latitude +
            ',' +
            longitude +
            '?q=' +
            label;
          return Linking.openURL(browser_url);
        }
      })
      .catch((err) => console.warn(err));
  }

  linkToCall(phone) {
    //! For IOS don't forget added to Info.plist -> <key>LSApplicationQueriesSchemes</key> <array> <string>tel</string> <string>telprompt</string> </array>

    const phoneNumber = Platform.select({
      ios: `telprompt:${phone}`,
      android: `tel:${phone}`,
    });

    Linking.canOpenURL(phoneNumber)
      .then((supported) => {
        if (!supported) {
          Alert.alert('Phone number is not available');
        } else {
          return Linking.openURL(phoneNumber);
        }
      })
      .catch((err) => console.warn(err));
  }

  render() {
    const id = this.props.route.params.selectedId;
    const place = dummyUpdates.filter((item) => item.id === id)[0];
    return (
      <SafeAreaView>
        <ScrollView contentContainerStyle={styles.container}>
          {/* Photo */}
          <Image source={{uri: place.imageUrl}} style={styles.imageHeader} />

          {/* Floating Title */}
          <View style={styles.headerContainer}>
            <View style={styles.placeInfoContainer}>
              <View style={styles.placeInfoWrapperLeft}>
                <Text style={styles.placeInfoText}>{place.category}</Text>
                <Entypo
                  name="dot-single"
                  size={normalize(16)}
                  color={colors.gray2}
                />
                <Text style={styles.placeInfoText}>{place.city}</Text>
              </View>
              <MaterialIcons
                onPress={() =>
                  this.setState({devModal: true, devFeature: 'Share'})
                }
                name="share"
                size={normalize(16)}
                color={colors.blue3}
              />
            </View>

            <View style={styles.dotSeparatorContainer}>{this.dashLine()}</View>

            <Text style={{fontSize: normalize(12)}}>{place.title}</Text>
          </View>

          <View style={styles.lineSeparator} />

          {/* Ringkasan */}
          <View style={styles.placeSummaryContainer}>
            <Text style={styles.placeSummaryHeaderText}>Ringkasan</Text>

            {place.summary.map((data, index) => {
              return (
                <View key={index} style={styles.summaryContainer}>
                  <View style={styles.summaryDot} />
                  <View style={styles.summaryTextWrapper}>
                    <Text style={styles.summaryText}>{data}</Text>
                  </View>
                </View>
              );
            })}

            {/* <View style={{flexDirection: 'row'}}>
              <View
                style={{
                  height: 8,
                  width: 8,
                  marginTop: 5,
                  paddingRight: 8,
                  backgroundColor: colors.black,
                  borderRadius: 8,
                }}
              />
              <View style={{width: width - 24}}>
                <Text style={{fontSize: normalize(10), marginLeft: 8}}>
                  {place.summary[0]}
                </Text>
              </View>
            </View>

            <View style={{flexDirection: 'row'}}>
              <View
                style={{
                  height: 8,
                  width: 8,
                  marginTop: 5,
                  paddingRight: 8,
                  backgroundColor: colors.black,
                  borderRadius: 8,
                }}
              />
              <View style={{width: width - 24}}>
                <Text style={{fontSize: normalize(10), marginLeft: 8}}>
                  {place.summary[1]}
                </Text>
              </View>
            </View>

            <View style={{flexDirection: 'row'}}>
              <View
                style={{
                  height: 8,
                  width: 8,
                  marginTop: 5,
                  paddingRight: 8,
                  backgroundColor: colors.black,
                  borderRadius: 8,
                }}
              />
              <View style={{width: width - 24}}>
                <Text style={{fontSize: normalize(10), marginLeft: 8}}>
                  {place.summary[2]}
                </Text>
              </View>
            </View>

            <View style={{flexDirection: 'row'}}>
              <View
                style={{
                  height: 8,
                  width: 8,
                  marginTop: 5,
                  paddingRight: 8,
                  backgroundColor: colors.black,
                  borderRadius: 8,
                }}
              />
              <View style={{width: width - 24}}>
                <Text style={{fontSize: normalize(10), marginLeft: 8}}>
                  {place.summary[3]}
                </Text>
              </View>
            </View> */}
          </View>

          {/* Cocok untuk: ... */}
          <View style={styles.targetContainer}>
            <FontAwesome
              name="smile-o"
              size={normalize(20)}
              color={colors.blue2}
              style={styles.targetIcon}
            />
            <Text style={globalText.smallText}>Cocok untuk : </Text>
            <Text style={globalText.smallText}>Oleh-oleh, Wisata, Lainnya</Text>
          </View>

          {/* Fasilitas */}
          <View style={styles.facilityContainer}>
            <Text style={styles.facilityHeaderText}>Fasilitas</Text>
            <View style={styles.facilityWrapper}>
              <View style={styles.facilityListWrapper}>
                <View style={styles.facilityIconWrapper}>
                  <MaterialIcons
                    name="local-parking"
                    size={normalize(20)}
                    color={colors.gray2}
                  />
                </View>
                <Text style={globalText.smallText}>Area Parkir</Text>
              </View>

              <View style={styles.facilityListWrapper}>
                <View style={styles.facilityIconWrapper}>
                  <MaterialCommunityIcons
                    name="human-male-female"
                    size={normalize(20)}
                    color={colors.blue2}
                  />
                </View>
                <Text style={globalText.smallText}>Toilet</Text>
              </View>
            </View>
          </View>

          {/* Detail Lokasi */}
          <View style={styles.locationContainer}>
            <View style={styles.locationHeader}>
              <Text style={styles.locationHeaderText}>Detail Lokasi</Text>
              <Text style={globalText.smallText}>{place.detail_location}</Text>
            </View>

            <ImageBackground
              source={require('../../assets/images/map_masjid_agung.png')}
              style={styles.mapImage}
              resizeMode="cover">
              <View style={styles.mapIconContainer}>
                {/* <TouchableItem onPress={() => this.setState({ devModal: true, devFeature: 'Petunjuk Arah' })}> */}
                <TouchableItem
                  onPress={() =>
                    this.directionMap(place.latitude, place.longitude)
                  }>
                  <View style={styles.mapIconWrapper}>
                    <View style={styles.mapIcon}>
                      <MaterialIcons
                        name="directions"
                        size={normalize(20)}
                        color={colors.white}
                      />
                    </View>
                    <Text style={styles.mapIconText}>Petunjuk{'\n'}Arah</Text>
                  </View>
                </TouchableItem>

                {/* <TouchableItem onPress={() => this.setState({ devModal: true, devFeature: 'Lihat di Peta' })}> */}
                {/* <TouchableItem onPress={() => this.linkToMap('47.5951518', '-122.3316393', 'Test Place')}> */}
                <TouchableItem
                  onPress={() =>
                    this.linkToMap(place.latitude, place.longitude, place.title)
                  }>
                  <View style={styles.mapIconWrapper}>
                    <View style={styles.mapIcon}>
                      <MaterialIcons
                        name="map"
                        size={normalize(20)}
                        color={colors.white}
                      />
                    </View>
                    <Text style={styles.mapIconText}>Lihat{'\n'}di Peta</Text>
                  </View>
                </TouchableItem>

                {/* <TouchableItem onPress={() => this.setState({ devModal: true, devFeature: 'Hubungi' })}> */}
                <TouchableItem onPress={() => this.linkToCall(place.phone)}>
                  <View style={styles.mapIconWrapper}>
                    <View style={styles.mapIcon}>
                      <MaterialIcons
                        name="call"
                        size={normalize(20)}
                        color={colors.white}
                      />
                    </View>
                    <Text style={styles.mapIconText}>Hubungi</Text>
                  </View>
                </TouchableItem>
              </View>
            </ImageBackground>

            {/* Undang teman */}
            <TouchableItem
              onPress={() => this.props.navigation.navigate('UndangTeman')}>
              <View style={styles.inviteContainer}>
                <View style={styles.inviteTextWrapper}>
                  <Text style={globalText.smallTextWhite}>
                    Undang temanmu sebanyak-banyaknya untuk pakai SIABUH dan
                    dapatkan Umrah!
                  </Text>
                </View>
                <View style={styles.inviteIconWrapper}>
                  <MaterialCommunityIcons
                    name="gift-outline"
                    size={normalize(20)}
                    color={colors.blue2}
                  />
                </View>
              </View>
            </TouchableItem>
          </View>
          {/* Custom Header */}
          <CustomHeader
            type="FeedDetails"
            goBack={() => this.props.navigation.goBack()}
            bookmarkHandler={() =>
              this.setState((prevState) => ({bookmark: !prevState.bookmark}))
            }
            bookmarkState={this.state.bookmark}
          />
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
  dotSeparator: {
    height: 1,
    width: 4,
    backgroundColor: colors.black,
  },
  container: {
    backgroundColor: colors.gray1,
  },
  imageHeader: {
    width: width,
    height: width * 0.7,
    resizeMode: 'stretch',
  },
  headerContainer: {
    marginTop: -16,
    marginHorizontal: 16,
    padding: 8,
    backgroundColor: colors.white,
    borderRadius: 8,
  },
  placeInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  placeInfoWrapperLeft: {
    flexDirection: 'row',
  },
  placeInfoText: {
    fontSize: normalize(10),
    color: colors.gray2,
  },
  dotSeparatorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginVertical: 4,
  },
  lineSeparator: {
    height: 1,
    width: '100%',
    backgroundColor: colors.black,
    marginVertical: 8,
  },
  placeSummaryContainer: {
    backgroundColor: colors.white,
    padding: 8,
  },
  placeSummaryHeaderText: {
    fontSize: normalize(10),
    fontWeight: 'bold',
    marginBottom: 8,
  },
  summaryContainer: {
    flexDirection: 'row',
  },
  summaryDot: {
    height: 8,
    width: 8,
    marginTop: 5,
    paddingRight: 8,
    backgroundColor: colors.black,
    borderRadius: 8,
  },
  summaryTextWrapper: {
    width: width - 24,
  },
  summaryText: {
    fontSize: normalize(10),
    marginLeft: 8,
  },
  targetContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  targetIcon: {
    marginRight: 8,
  },
  facilityContainer: {
    backgroundColor: colors.white,
    padding: 8,
    marginBottom: 16,
  },
  facilityHeaderText: {
    ...globalText.smallText,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  facilityWrapper: {
    flexDirection: 'row',
    padding: 8,
  },
  facilityListWrapper: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  facilityIconWrapper: {
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.blue4,
  },
  locationContainer: {
    backgroundColor: colors.white,
  },
  locationHeader: {
    padding: 8,
  },
  locationHeaderText: {
    ...globalText.smallText,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  mapImage: {
    width: '100%',
    height: width * 0.45,
    opacity: 0.8,
  },
  mapIconContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: width * 0.25,
  },
  mapIconWrapper: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  mapIcon: {
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.blue3,
    borderRadius: 50,
  },
  mapIconText: {
    ...globalText.smallText,
    textAlign: 'center',
  },
  inviteContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 4,
  },
  inviteTextWrapper: {
    width: '80%',
    height: 40,
    backgroundColor: colors.blue1,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 4,
  },
  inviteIconWrapper: {
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.blue3,
  },
});

export default FeedDetails;

const dummyUpdates = [
  // {
  //   id: '1',
  //   category: 'Makanan Halal',
  //   location_name: 'Sukarami, Palembang.',
  //   detail_location: 'Jl. Kol. H. Burlian, Sukarami, Kec. Sukarami, Kota Palembang, Sumatera Selatan 30152',
  //   sub_district: 'Sukarami',
  //   city: 'Palembang',
  //   distance: '1237 M dari lokasi',
  //   title: 'Mie Ayam Aliung',
  //   description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eget ipsum at eros aliquet tincidunt. Maecenas vitae ipsum lacus.',
  // summary: [
  //   'Dipahat/diukir ala khas Palembang dalam lembar kayu',
  //   'Masing-masing lembar halamannya berukuran 177 x 140 x 2,5 cm',
  //   'Tebal keseluruhannya termasuk sampul mencapai 9 meter.',
  //   'Terdiri dari 630 halaman',
  // ],
  //   like_count: '760',
  //   bookmarked: false,
  //   imageUrl: 'https://www.efenerr.com/wp-content/uploads/2018/10/DSCF8818.jpg',
  //   latitude: '-2.926622',
  //   longitude: '104.714966',
  //   phone: '081995137688'
  // },
  {
    id: '2',
    category: 'Wisata Religi',
    location_name: 'Gandus, Palembang.',
    detail_location:
      'Jl. Moh. Amin, Gandus, Kec. Gandus, Kota Palembang, Sumatera Selatan 30149',
    sub_district: 'Gandus',
    city: 'Palembang',
    distance: '5129 M dari lokasi',
    title: "Wisata Religi Al-Qur'an Raksasa",
    description:
      'Al Quran Al-Akbar atau yang juga sering disebut Al Quran Raksasa yang berada di kota Palembang beralamat di Pondok Pesantren Al Ihsaniyah Gandus Palembang.',
    summary: [
      'Dipahat/diukir ala khas Palembang dalam lembar kayu.',
      'Masing-masing lembar halamannya berukuran 177 x 140 x 2,5 cm.',
      'Tebal keseluruhannya termasuk sampul mencapai 9 meter.',
      'Terdiri dari 630 halaman.',
    ],
    like_count: '760',
    bookmarked: false,
    imageUrl:
      'https://cdn2.tstatic.net/travel/foto/bank/images/al-quran-raksasa-di-palembang.jpg',
    latitude: '-3.011121',
    longitude: '104.704029',
    phone: '082186226958',
  },
  {
    id: '3',
    category: 'Masjid',
    location_name: 'Ilir Barat, Palembang.',
    detail_location:
      'Jl. Jend. Sudirman, 19 Ilir, Kec. Bukit Kecil, Kota Palembang, Sumatera Selatan 30111',
    sub_district: 'Ilir Barat',
    city: 'Palembang',
    distance: '732 M dari lokasi',
    title: 'Masjid Agung Sultan Mahmud Badaruddin I Jayo Wikramo ',
    description:
      'Masjid Agung Sultan Mahmud Badaruddin I Jayo Wikramo atau biasa disebut Masjid Agung Palembang adalah sebuah masjid paling besar di Kota Palembang, Sumatra Selatan. ',
    summary: [
      'Masjid ini didirikan pada abad ke-18 oleh Sultan Mahmud Badaruddin I Jayo Wikramo.',
      'Masjid ini menempati kompleks seluas 15.400 meter persegi.',
      'Masjid ini dipengaruhi oleh 3 arsitektur yakni Indonesia, China dan Eropa.',
      'Masjid Agung Palembang menjadi salah satu bangunan cagar budaya yang dilindungi pemerintah.',
    ],
    like_count: '760',
    bookmarked: false,
    imageUrl:
      'https://cdn-u1-gnfi.imgix.net/post/large-masjid-agung-654cd232a96eb8a9944101db3f789b3f.jpg',
    latitude: '-2.987917',
    longitude: '104.76020',
    phone: '0711319767',
  },
  {
    id: '4',
    category: 'Makanan Halal',
    location_name: 'Bukit Cecil, Palembang.',
    detail_location:
      'Jl. KH. Ahmad Dahlan No.76, Talang Semut, Kec. Bukit Kecil, Kota Palembang, Sumatera Selatan 30121',
    sub_district: 'Bukit Cecil',
    city: 'Palembang',
    distance: '531 M dari lokasi',
    title: 'Palembang Lamonde',
    description:
      'Palembang Lamonde adalah toko oleh oleh Palembang yang menyediakan bolu gulung premium dengan berbagai varian rasa.',
    summary: [
      'Palembang Lamonde adalah toko oleh oleh Palembang yang menyediakan bolu gulung premium dengan berbagai varian rasa.',
      'Sangat Pas untuk menemani meminum teh atau kopi dan juga pas untuk teman ngemil.',
      'Toko oleh oleh kue kekinian di Palembang ini didirikan oleh Irwansyah',
      'Palembang sebagai kota yang memiliki aneka kuliner yang enak, kini mempunyai pilihan baru oleh oleh kue kekinian.',
    ],
    like_count: '760',
    bookmarked: true,
    imageUrl:
      'https://1.bp.blogspot.com/-Gn42ma7XdqU/WdRi8WFUAzI/AAAAAAAAE_I/7AMQMX-LVi4I7VRnpj2Co-MQo8iKDulmQCLcBGAs/s1600/raso%2Bbaru.jpg',
    latitude: '-2.989207',
    longitude: '104.743185',
    phone: '07115733453',
  },
  // {
  //   id: '5',
  //   category: 'Masjid',
  //   location_name: 'Seberang Ulu I, Palembang.',
  //   detail_location: '15 Ulu, Kecamatan Seberang Ulu I, Kota Palembang, Sumatera Selatan 30267',
  //   sub_district: 'Seberang Ulu I',
  //   city: 'Palembang',
  //   distance: '129 M dari lokasi',
  //   title: 'Masjid Al Islam Muhammad Cheng Hoo',
  //   description: 'Sed lacinia ante augue, in tempor lectus mollis vitae. Vivamus urna nisl, faucibus vel efficitur a, tristique vel magna.',
  // summary: [
  //   'Dipahat/diukir ala khas Palembang dalam lembar kayu',
  //   'Masing-masing lembar halamannya berukuran 177 x 140 x 2,5 cm',
  //   'Tebal keseluruhannya termasuk sampul mencapai 9 meter.',
  //   'Terdiri dari 630 halaman',
  // ],
  //   like_count: '760',
  //   bookmarked: false,
  //   imageUrl: 'https://img.okezone.com/content/2018/01/09/406/1842122/masjid-cheng-hoo-destinasi-wisata-religi-di-palembang-x6vwtDmkTM.jpg',
  //   latitude: '-3.024450',
  //   longitude: '104.780071',
  //   phone: '085273391108'
  // },
];
