import React from 'react';
import {
  View,
  ScrollView,
  ImageBackground,
  Text,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import colors from '../../constants/colors';
import {width, storageUrl3} from '../../constants/constants';
import TouchableItem from '../TouchableItem';
import {globalText} from '../../globalStyles';
import {normalize} from 'react-native-elements';

const InformasiArticle = ({
  scrollRef,
  selectedIndex,
  setSelectedIndex,
  previewInfo,
  navigation,
  articleHandler,
  informasiHandler,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContainer}
        horizontal
        pagingEnabled
        onMomentumScrollEnd={setSelectedIndex}
        ref={scrollRef}
        showsHorizontalScrollIndicator={false}>
        {previewInfo.map((item, index) => (
          <View style={styles.articleContainer} key={item.id}>
            <ImageBackground
              source={{uri: `${storageUrl3}${item.foto}`}}
              style={styles.articleImage}
              imageStyle={{borderRadius: 8}}>
              <TouchableItem
                onPress={() =>
                  navigation.navigate('AbsensiStack', {
                    screen: 'ArticleDetails',
                    params: {
                      data: item,
                      type: 'Informasi Siabuh',
                    },
                  })
                }>
                <View style={styles.articleTitleContainer}>
                  <View style={styles.articleTitleWrapper}>
                    <Text style={styles.articleTitleText}>{item.judul}</Text>
                  </View>
                </View>
              </TouchableItem>
            </ImageBackground>
          </View>
        ))}
      </ScrollView>

      <View style={styles.articleDotContainer}>
        {previewInfo.map((item, i) => (
          <View
            style={{...styles.dotStyle, opacity: i === selectedIndex ? 1 : 0.5}}
            key={item.id}
            active={i === selectedIndex}
          />
        ))}
      </View>

      {previewInfo.length > 0 ? (
        <TouchableItem
          onPress={() =>
            navigation.navigate('AbsensiStack', {
              screen: 'Informasi',
              params: {
                type: 'Informasi',
              },
            })
          }>
          <View style={styles.viewInfoContainer}>
            <Ionicons
              name="chevron-back"
              size={normalize(12)}
              color={colors.white}
            />
            <Text style={styles.viewInfoText}>
              Lihat semua infromasi Siabuh
            </Text>
            <Ionicons
              name="chevron-forward"
              size={normalize(12)}
              color={colors.white}
            />
          </View>
        </TouchableItem>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 8,
    paddingBottom: 32,
  },
  scrollViewContainer: {
    padding: 8,
  },
  articleContainer: {
    overflow: 'hidden',
    height: width * 0.5,
    width: width - 16,
    marginRight: 16,
    borderRadius: 8,
  },
  articleImage: {
    height: width * 0.5,
    width: width - 16,
    marginRight: 16,
    resizeMode: 'stretch',
  },
  articleTitleContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
    borderRadius: 8,
  },
  articleTitleWrapper: {
    padding: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 8,
  },
  articleTitleText: {
    ...globalText.smallTextWhite,
  },
  articleDotContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 10,
  },
  dotStyle: {
    width: 6,
    height: 6,
    borderRadius: 3,
    margin: 5,
    backgroundColor: colors.white,
  },
  viewInfoContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewInfoText: {
    ...globalText.smallTextWhite,
    marginHorizontal: 4,
  },
});

export default InformasiArticle;
