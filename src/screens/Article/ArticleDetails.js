import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  Share,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {normalize} from 'react-native-elements';

import CustomHeader from '../../assets/components/CustomHeader';
import TouchableItem from '../../assets/components/TouchableItem';
import Beta from '../../assets/components/Beta';
import colors from '../../assets/constants/colors';
import {height, storageUrl3} from '../../assets/constants/constants';

class ArticleDetails extends React.PureComponent {
  constructor(props) {
    super(props);
  }

  async componentDidMount() {
    //     try {
    //       const deeplink = await AsyncStorage.getItem('deeplink')
    //       if (deeplink) {
    //         this.removeValue()
    //       }
    //     } catch (error) {
    //       console.warn('', error)
    //     }
  }

  removeValue = async () => {
    //     try {
    //       await AsyncStorage.removeItem('deeplink')
    //     } catch (error) {
    //       console.warn(error)
    //     }
    //     // console.warn('Done.')
  };

  shareArticle = async (data, article) => {
    try {
      //       let kategori;
      //       if (article == "Informasi Siabuh Sedekah") {
      //         kategori = article.split(' ')[2].toLowerCase()
      //       } else {
      //         kategori = article.split(' ')[0].toLowerCase()
      //       }
      //       //? create link using firebase server API
      //       // const res = await Axios.post(
      //       //   'https://firebasedynamiclinks.googleapis.com/v1/shortLinks?key=AIzaSyBDASTQOLEcW7nuT7gowi4HZN-Kz9xTcdM',
      //       //   {
      //       //     dynamicLinkInfo: {
      //       //       domainUriPrefix: 'https://siabuh.page.link',
      //       //       link: `https://siabuh.palembang/${kategori}/${data.id}`,
      //       //       androidInfo: {
      //       //         androidPackageName: 'com.absensi.siabuh',
      //       //       },
      //       //     },
      //       //   },
      //       //   {
      //       //     headers: {
      //       //       'Content-Type': 'application/json',
      //       //     },
      //       //   },
      //       // );
      //       // const shortLink = res.data.shortLink;
      //       // console.warn('check link1:', res);
      //       //? create link using dynamicLinks module
      //       const shortLink = await dynamicLinks().buildShortLink({
      //         link: `https://siabuh.palembang/${kategori}/${data.id}`,
      //         domainUriPrefix: 'https://siabuh.page.link',
      //         android: {
      //           // packageName: 'com.absensi.siabuh',
      //           packageName: 'com.absensi.siabuh',
      //           minimumVersion: '1',
      //           // fallbackUrl: 'https://play.google.com/store/apps/details?id=com.absensi.siabuh'
      //         },
      //       }, dynamicLinks.ShortLinkType.UNGUESSABLE);
      //       console.warn('check link2:', shortLink);
      // Share.share({
      //   message: `${data.judul}\n\n${data.deskripsi.slice(0, 100)} ...\n\nSelengkapnya:\n${shortLink}`,
      // });
      Share.share({
        message: `${data.judul}\n\n${data.deskripsi.slice(
          0,
          100,
        )} ...\n\nSelengkapnya:`,
      });
    } catch (err) {
      console.warn(err);
    }
  };

  render() {
    // const { params } = this.props.navigation.state;
    const {data} = this.props.route.params;
    const articleType = this.props.route.params.type;
    return (
      <SafeAreaView style={styles.container}>
        <CustomHeader
          title={articleType}
          goBack={() => this.props.navigation.goBack()}>
          <Beta />
        </CustomHeader>
        <ScrollView contentContainerStyle={{backgroundColor: colors.grayBack1}}>
          <Image
            style={styles.imageStyle}
            source={{uri: `${storageUrl3}${data.foto}`}}
            resizeMethod="resize"
            resizeMode="contain"
          />
          <View style={styles.contentContainer}>
            <View style={styles.headerContainer}>
              <Text style={styles.headerText}>
                {articleType.split(' ', 1)}:
              </Text>
              <TouchableItem
                onPress={() => this.shareArticle(data, articleType)}>
                <MaterialCommunityIcons
                  name="share-variant"
                  size={normalize(20)}
                  color={colors.blue2}
                />
              </TouchableItem>
            </View>
            <Text style={styles.descriptionText}>{data.deskripsi}</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.grayBack1,
    paddingBottom: 24,
  },
  imageStyle: {
    width: '100%',
    height: height * 0.3,
    backgroundColor: colors.black,
  },
  contentContainer: {
    marginHorizontal: 8,
    padding: 8,
    width: '100%',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 16,
  },
  headerText: {
    fontSize: normalize(14),
    fontWeight: 'bold',
  },
  descriptionText: {
    fontSize: normalize(12),
    paddingRight: 16,
    textAlign: 'justify',
  },
});

export default ArticleDetails;
