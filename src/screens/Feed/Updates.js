import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  // StatusBar,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

import UpdatesCard from '../../assets/components/Feed/UpdatesCard';
import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import colors from '../../assets/constants/colors';
import {normalize} from 'react-native-elements';
import {width} from '../../assets/constants/constants';
import Beta from '../../assets/components/Beta';
import {globalText} from '../../assets/globalStyles';

class Updates extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      category: 'Semua',
      updatesData: dummyUpdates,
    };
  }

  // componentDidMount() {
  //   StatusBar.setHidden(true, 'slide');
  //   StatusBar.setBarStyle('dark-content');
  // }

  // not working ??
  // updateBookmark(id) {
  //   console.warn('function')
  //   // ambil item => cari item.id === dummyUpdates.id ==> update status bookmark
  //   const itemIndex = this.state.updatesData.findIndex(data => data.id === id);
  //   const selectedItem = this.state.updatesData[itemIndex];

  //   let upData;
  //   const newData = {
  //     id: selectedItem.id,
  //     category: selectedItem.category,
  //     location_name: selectedItem.location_name,
  //     distance: selectedItem.distance,
  //     title: selectedItem.title,
  //     description: selectedItem.description,
  //     like_count: selectedItem.like_count,
  //     bookmarked: !selectedItem.bookmarked,
  //   }

  //   upData = this.state.updatesData;
  //   upData[itemIndex] = newData;

  //   this.setState({ updatesData: upData })
  // };

  render() {
    return (
      <SafeAreaView>
        <View style={styles.headerContainer}>
          {/* Custom Header */}
          <CustomHeader
            title="Feed"
            backgroundColor={colors.blue3}
            goBack={() => this.props.navigation.goBack()}>
            <Beta />
          </CustomHeader>

          {/* Tab (Updates + Explore) */}
          <View style={styles.tabContainer}>
            <TouchableItem
              onPress={() => this.props.navigation.navigate('Updates')}>
              <View style={styles.tabWrapperActive}>
                <Text style={globalText.regularTextWhite}>Updates</Text>
              </View>
            </TouchableItem>

            <TouchableItem
              onPress={() => this.props.navigation.navigate('Explore')}>
              <View style={styles.tabWrapper}>
                <Text style={globalText.regularTextWhite}>Explore</Text>
              </View>
            </TouchableItem>
          </View>

          {/* Kategori Feed (Semua, Makanan Halal, Wisata Religi, Masjid) */}
          <View style={styles.categoryContainer}>
            {/* <TouchableItem onPress={() => this.selectCategory('Semua')}> */}
            <TouchableItem onPress={() => this.setState({category: 'Semua'})}>
              <View style={styles.categoryWrapper}>
                <View
                  style={{
                    ...styles.categoryIconWrapper,
                    backgroundColor:
                      this.state.category === 'Semua'
                        ? colors.pink
                        : colors.white,
                    borderColor: colors.pink,
                  }}>
                  <MaterialIcons
                    name="directions-run"
                    size={normalize(16)}
                    color={
                      this.state.category === 'Semua'
                        ? colors.white
                        : colors.pink
                    }
                  />
                </View>
                <Text style={globalText.smallTextWhite}>Semua</Text>
              </View>
            </TouchableItem>

            {/* <TouchableItem onPress={() => this.selectCategory('Makanan Halal')}> */}
            <TouchableItem
              onPress={() => this.setState({category: 'Makanan Halal'})}>
              <View style={styles.categoryWrapper}>
                <View
                  style={{
                    ...styles.categoryIconWrapper,
                    backgroundColor:
                      this.state.category === 'Makanan Halal'
                        ? colors.green3
                        : colors.white,
                    borderColor: colors.green3,
                  }}>
                  <MaterialIcons
                    name="restaurant-menu"
                    size={normalize(16)}
                    color={
                      this.state.category === 'Makanan Halal'
                        ? colors.white
                        : colors.green3
                    }
                  />
                </View>
                <Text style={globalText.smallTextWhite}>Makanan Halal</Text>
              </View>
            </TouchableItem>

            {/* <TouchableItem onPress={() => this.selectCategory('Wisata Religi')}> */}
            <TouchableItem
              onPress={() => this.setState({category: 'Wisata Religi'})}>
              <View style={styles.categoryWrapper}>
                <View
                  style={{
                    ...styles.categoryIconWrapper,
                    backgroundColor:
                      this.state.category === 'Wisata Religi'
                        ? colors.blue1
                        : colors.white,
                    borderColor: colors.blue1,
                  }}>
                  <MaterialCommunityIcons
                    name="hiking"
                    size={normalize(16)}
                    color={
                      this.state.category === 'Wisata Religi'
                        ? colors.white
                        : colors.blue1
                    }
                  />
                </View>
                <Text style={globalText.smallTextWhite}>Wisata Religi</Text>
              </View>
            </TouchableItem>

            {/* <TouchableItem onPress={() => this.selectCategory('Masjid')}> */}
            <TouchableItem onPress={() => this.setState({category: 'Masjid'})}>
              <View style={styles.categoryWrapper}>
                <View
                  style={{
                    ...styles.categoryIconWrapper,
                    backgroundColor:
                      this.state.category === 'Masjid'
                        ? colors.blue2
                        : colors.white,
                    borderColor: colors.blue2,
                  }}>
                  <FontAwesome5
                    name="mosque"
                    size={normalize(16)}
                    color={
                      this.state.category === 'Masjid'
                        ? colors.white
                        : colors.blue2
                    }
                  />
                </View>
                <Text style={globalText.smallTextWhite}>Masjid</Text>
              </View>
            </TouchableItem>
          </View>
        </View>

        {/* List Item */}
        <View style={styles.listContainer}>
          {/* Flatlist */}
          <FlatList
            contentContainerStyle={styles.listContentContainer}
            data={dummyUpdates}
            keyExtractor={(item) => item.id}
            renderItem={({item, index}) =>
              this.state.category === 'Semua' ? (
                <UpdatesCard
                  navigation={this.props.navigation}
                  item={item}
                  bookmarkHandler={() => {}}
                />
              ) : this.state.category === item.category ? (
                <UpdatesCard
                  navigation={this.props.navigation}
                  item={item}
                  bookmarkHandler={() => {}}
                />
              ) : null
            }
          />
        </View>

        {/* Custom Header */}
        {/* <View style={{ position: 'absolute', top: 16, left: 16, right: 16, flexDirection: 'row', justifyContent: 'flex-start' }}>
              <TouchableItem onPress={() => this.props.navigation.goBack()}>
                <Ionicons name='md-arrow-back' size={normalize(20)} color={colors.white} />
              </TouchableItem>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 8 }}>
                <View style={{ height: 24, width: 1, backgroundColor: colors.white, marginRight: 8 }} />
                <Text style={{ fontSize: normalize(16), color: colors.white, fontWeight: 'bold' }}>Feed</Text>
              </View>
            </View> */}
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: colors.blue3,
  },
  tabContainer: {
    flexDirection: 'row',
    height: 36,
    marginBottom: 8,
  },
  tabWrapper: {
    flexDirection: 'row',
    width: width * 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabWrapperActive: {
    flexDirection: 'row',
    width: width * 0.5,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomColor: colors.white,
    borderBottomWidth: 1,
  },
  categoryContainer: {
    flexDirection: 'row',
    paddingBottom: 8,
  },
  categoryWrapper: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  categoryIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 40,
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  listContainer: {
    backgroundColor: colors.gray1,
    paddingHorizontal: 8,
  },
  listContentContainer: {
    paddingVertical: 8,
    paddingBottom: 160,
  },
});

export default Updates;

const dummyUpdates = [
  // {
  //   id: '1',
  //   category: 'Makanan Halal',
  //   location_name: 'Sukarami, Palembang.',
  //   distance: '1237 M dari lokasi',
  //   title: 'Mie Ayam Aliung',
  //   description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eget ipsum at eros aliquet tincidunt. Maecenas vitae ipsum lacus.',
  //   like_count: '760',
  //   bookmarked: false,
  //   imageUrl: 'https://www.efenerr.com/wp-content/uploads/2018/10/DSCF8818.jpg'
  // },
  {
    id: '2',
    category: 'Wisata Religi',
    location_name: 'Gandus, Palembang.',
    distance: '5129 M dari lokasi',
    title: "Wisata Religi Al-Qur'an Raksasa",
    description:
      'Al Quran Al-Akbar atau yang juga sering disebut Al Quran Raksasa yang berada di kota Palembang beralamat di Pondok Pesantren Al Ihsaniyah Gandus Palembang.',
    like_count: '760',
    bookmarked: false,
    imageUrl:
      'https://cdn2.tstatic.net/travel/foto/bank/images/al-quran-raksasa-di-palembang.jpg',
  },
  {
    id: '3',
    category: 'Masjid',
    location_name: 'Ilir Barat, Palembang.',
    distance: '732 M dari lokasi',
    title: 'Masjid Agung Sultan Mahmud Badaruddin I Jayo Wikramo ',
    description:
      'Masjid Agung Sultan Mahmud Badaruddin I Jayo Wikramo atau biasa disebut Masjid Agung Palembang adalah sebuah masjid paling besar di Kota Palembang, Sumatra Selatan. ',
    like_count: '760',
    bookmarked: false,
    imageUrl:
      'https://cdn-u1-gnfi.imgix.net/post/large-masjid-agung-654cd232a96eb8a9944101db3f789b3f.jpg',
  },
  {
    id: '4',
    category: 'Makanan Halal',
    location_name: 'Bukit Cecil, Palembang.',
    distance: '531 M dari lokasi',
    title: 'Palembang Lamonde',
    description:
      'Palembang Lamonde adalah toko oleh oleh Palembang yang menyediakan bolu gulung premium dengan berbagai varian rasa.',
    like_count: '760',
    bookmarked: true,
    imageUrl:
      'https://1.bp.blogspot.com/-Gn42ma7XdqU/WdRi8WFUAzI/AAAAAAAAE_I/7AMQMX-LVi4I7VRnpj2Co-MQo8iKDulmQCLcBGAs/s1600/raso%2Bbaru.jpg',
  },
  // {
  //   id: '5',
  //   category: 'Masjid',
  //   location_name: 'Seberang Ulu I, Palembang.',
  //   distance: '129 M dari lokasi',
  //   title: 'Masjid Al Islam Muhammad Cheng Hoo',
  //   description: 'Sed lacinia ante augue, in tempor lectus mollis vitae. Vivamus urna nisl, faucibus vel efficitur a, tristique vel magna.',
  //   like_count: '760',
  //   bookmarked: false,
  //   imageUrl: 'https://img.okezone.com/content/2018/01/09/406/1842122/masjid-cheng-hoo-destinasi-wisata-religi-di-palembang-x6vwtDmkTM.jpg'
  // },
];
