import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  Image,
} from 'react-native';
import {normalize} from 'react-native-elements';
import axios from 'axios';

import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import Beta from '../../assets/components/Beta';
import colors from '../../assets/constants/colors';
import {
  baseUrl2,
  width,
  height,
  storageUrl3,
} from '../../assets/constants/constants';
import {globalText} from '../../assets/globalStyles';

class ArticleGroup extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      articleList: [],
      type: '',
      refreshing: false,
    };
  }

  async componentDidMount() {
    // const {routeName} = this.props.navigation.state;
    const {type} = this.props.route.params;
    this.setRouteName(type);
    if (type && type === 'Informasi') {
      this.getNotices();
    } else if (type && type === 'Keberkahan') {
      this.getVoucher();
    } else if (type && type === 'Berita') {
      this.getNews();
    }
  }

  setRouteName(type) {
    this.setState({type});
  }

  async getNotices() {
    try {
      const noticesData = await axios.get(`${baseUrl2}/pengumuman`);
      // console.warn('pengumuman: ', noticesData);
      this.setState(
        {articleList: noticesData.data.pengumuman, refreshing: false},
        () => {
          const {informasiId} = this.props.route.params;
          if (informasiId) {
            // console.warn('informasiId: ', informasiId)
            const linkData = noticesData.data.pengumuman.filter(
              (item) => item.id === informasiId,
            );
            // console.warn('linkData: ', linkData[0])
            this.props.navigation.navigate('ArticleDetails', {
              data: linkData[0],
              type: 'Informasi Siabuh',
            });
          }
        },
      );
    } catch (err) {
      console.warn(err.message);
      this.setState({refreshing: false});
    }
  }

  async getVoucher() {
    try {
      const voucherData = await axios.get(`${baseUrl2}/voucher`);
      // console.warn('voucher: ', voucherData.data.voucher)
      this.setState(
        {articleList: voucherData.data.voucher, refreshing: false},
        () => {
          const {keberkahanId} = this.props.route.params;
          if (keberkahanId) {
            // console.warn('keberkahanId: ', keberkahanId)
            const linkData = voucherData.data.voucher.filter(
              (item) => item.id === keberkahanId,
            );
            // console.warn('linkData: ', linkData[0])
            this.props.navigation.navigate('ArticleDetails', {
              data: linkData[0],
              type: 'Keberkahan Siabuh',
            });
          }
        },
      );
    } catch (err) {
      console.warn(err.message);
      this.setState({refreshing: false});
    }
  }

  async getNews() {
    try {
      const newsData = await axios.get(`${baseUrl2}/berita`);
      // console.warn('berita: ', newsData.data.periode)
      this.setState(
        {articleList: newsData.data.periode, refreshing: false},
        () => {
          const {beritaId} = this.props.route.params;
          if (beritaId) {
            // console.warn('beritaId: ', beritaId)
            const linkData = newsData.data.periode.filter(
              (item) => item.id === beritaId,
            );
            // console.warn('linkData: ', linkData[0])
            this.props.navigation.push('ArticleDetails', {
              data: linkData[0],
              type: 'Berita Siabuh',
            });
          }
        },
      );
      //! perlu konfirmasi nama node
    } catch (err) {
      console.warn(err.message);
      this.setState({refreshing: false});
    }
  }

  refreshComponent() {
    this.setState({refreshing: true}, () => {
      if (this.state.type === 'Informasi') {
        this.getNotices();
      } else if (this.state.type === 'Keberkahan') {
        this.getVoucher();
      } else if (this.state.type === 'Berita') {
        this.getNews();
      }
    });
  }

  render() {
    console.warn('type: ', this.state.type);
    // const {routeName} = this.props.navigation.state;
    const {type} = this.props.route.params;
    const articleType =
      type === 'Sedekah' ? 'Informasi Siabuh Sedekah' : `${type} Siabuh`;
    return (
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.container}>
          <CustomHeader
            title={articleType}
            goBack={() =>
              this.props.navigation.navigate('Main', {screen: 'Absensi'})
            }
          />

          {/* Tab Informasi, Promo, Berita */}
          <View style={styles.tabContainer}>
            <TouchableItem
              onPress={
                this.state.type === 'Informasi'
                  ? null
                  : () =>
                      this.props.navigation.navigate('Informasi', {
                        type: 'Informasi',
                      })
              }>
              <View
                style={
                  this.state.type === 'Informasi'
                    ? styles.activeTabWrapper
                    : styles.nonActiveTabWrapper
                }>
                <Text
                  style={
                    this.state.type === 'Informasi'
                      ? styles.activeTabText
                      : styles.nonActiveTabText
                  }>
                  Informasi
                </Text>
              </View>
            </TouchableItem>

            <TouchableItem
              onPress={
                this.state.type === 'Keberkahan'
                  ? null
                  : () =>
                      this.props.navigation.navigate('Keberkahan', {
                        type: 'Keberkahan',
                      })
              }>
              <View
                style={
                  this.state.type === 'Keberkahan'
                    ? styles.activeTabWrapper
                    : styles.nonActiveTabWrapper
                }>
                <Text
                  style={
                    this.state.type === 'Keberkahan'
                      ? styles.activeTabText
                      : styles.nonActiveTabText
                  }>
                  Keberkahan
                </Text>
              </View>
            </TouchableItem>

            <TouchableItem
              onPress={
                this.state.type === 'Berita'
                  ? null
                  : () =>
                      this.props.navigation.navigate('Berita', {type: 'Berita'})
              }>
              <View
                style={
                  this.state.type === 'Berita'
                    ? styles.activeTabWrapper
                    : styles.nonActiveTabWrapper
                }>
                <Text
                  style={
                    this.state.type === 'Berita'
                      ? styles.activeTabText
                      : styles.nonActiveTabText
                  }>
                  Berita
                </Text>
              </View>
            </TouchableItem>
          </View>

          {/* Flatlist Informasi */}
          <View style={styles.articleListContainer}>
            <FlatList
              contentContainerStyle={styles.articleListWrapper}
              data={this.state.articleList}
              keyExtractor={(item, index) => index.toString()}
              refreshing={this.state.refreshing}
              onRefresh={this.refreshComponent.bind(this)}
              ListEmptyComponent={
                <ActivityIndicator
                  size="large"
                  color={colors.blue2}
                  style={styles.activityIndicator}
                />
              }
              renderItem={({item}) => {
                return (
                  <TouchableItem
                    onPress={() =>
                      this.props.navigation.navigate('ArticleDetails', {
                        data: item,
                        type: 'Informasi Siabuh',
                      })
                    }>
                    <View style={styles.articleContainer}>
                      <Image
                        style={styles.articleImage}
                        source={{uri: `${storageUrl3}${item.foto}`}}
                        resizeMethod="resize"
                        resizeMode="cover"
                      />
                      <View style={styles.articleTextContainer}>
                        <Text style={styles.articleTitle}>{item.judul}</Text>
                        <Text
                          numberOfLines={4}
                          ellipsizeMode="tail"
                          style={styles.articleDesc}>
                          {item.deskripsi}
                        </Text>
                        <Text style={styles.moreText}>Lihat Selengkapnya</Text>
                      </View>
                    </View>
                  </TouchableItem>
                );
              }}
            />
          </View>
          <Beta />
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabContainer: {
    flexDirection: 'row',
    height: 36,
  },
  activeTabWrapper: {
    flexDirection: 'row',
    width: width / 3,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.blue2,
  },
  nonActiveTabWrapper: {
    flexDirection: 'row',
    width: width / 3,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.grayText1,
  },
  activeTabText: {
    fontSize: normalize(12),
    color: colors.blue3,
  },
  nonActiveTabText: {
    fontSize: normalize(12),
    color: colors.grayText1,
  },
  activityIndicator: {
    marginTop: 40,
  },
  articleListContainer: {
    flex: 1,
    backgroundColor: colors.grayBack1,
  },
  articleListWrapper: {
    backgroundColor: colors.grayBack1,
    alignItems: 'center',
    paddingTop: 8,
  },
  articleContainer: {
    width: width - 16,
    paddingBottom: 16,
    marginBottom: 16,
    borderRadius: 8,
    backgroundColor: colors.white,
    overflow: 'hidden',
    elevation: 5,
  },
  articleImage: {
    width: '100%',
    height: height * 0.3,
    backgroundColor: colors.black,
  },
  articleTextContainer: {
    marginHorizontal: 8,
    padding: 8,
    width: width - 32,
  },
  articleTitle: {
    fontSize: normalize(14),
    fontWeight: 'bold',
  },
  articleDesc: {
    fontSize: normalize(12),
    textAlign: 'justify',
  },
  moreText: {
    ...globalText.regularTextBlue,
    textAlign: 'right',
    marginTop: 8,
  },
});

export default ArticleGroup;
