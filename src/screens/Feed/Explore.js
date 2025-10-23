import React from 'react';
import {View, Text, StyleSheet, FlatList, SafeAreaView} from 'react-native';
import {normalize} from 'react-native-elements';

import ExploreCard from '../../assets/components/Feed/ExploreCard';
import {width} from '../../assets/constants/constants';
import colors from '../../assets/constants/colors';
import TouchableItem from '../../assets/components/TouchableItem';
import CustomHeader from '../../assets/components/CustomHeader';
import Beta from '../../assets/components/Beta';

class Explore extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      refreshing: false,
    };
  }

  // render() {
  //   return (
  //     <SafeAreaView>
  //       <View style={{zIndex:2}}>
  //         <CustomHeader
  //           title="Feed"
  //           backgroundColor={colors.blue3}
  //           goBack={() => this.props.navigation.goBack()}>
  //           <Beta />
  //         </CustomHeader>
  //       </View>
  //       <View style={styles.roundBackground} />
  //     </SafeAreaView>
  //   );
  // }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        {/* <CustomHeader
          title='Feed'
          backgroundColor={colors.blue3}
          goBack={() => this.props.navigation.goBack()}
          otherProps={style = {}}
        /> */}
        {/* Custom Header */}
        <View style={styles.headerContainer}>
          <CustomHeader
            title="Feed"
            backgroundColor={colors.blue3}
            goBack={() => this.props.navigation.goBack()}
            // otherProps={(style = {})}
          >
            <Beta />
          </CustomHeader>
        </View>
        <View style={styles.bodyContainer}>
          {/* Gradient Round Background */}
          <View style={styles.roundBackground} />

          {/* Tab (Updates + Explore) */}
          <View style={styles.tabContainer}>
            <TouchableItem
              onPress={() => this.props.navigation.navigate('Updates')}>
              <View style={styles.tabWrapper}>
                <Text style={{fontSize: normalize(12), color: colors.white}}>
                  Updates
                </Text>
              </View>
            </TouchableItem>

            <TouchableItem
              onPress={() => this.props.navigation.navigate('Explore')}>
              <View style={styles.tabWrapperActive}>
                <Text style={{fontSize: normalize(12), color: colors.white}}>
                  Explore
                </Text>
              </View>
            </TouchableItem>
          </View>

          {/* Card () */}
          <FlatList
            contentContainerStyle={styles.listContainer}
            data={dummyExplore}
            keyExtractor={(item) => item.id}
            renderItem={({item}) =>
              item.type === 'absensi' ? (
                <ExploreCard item={item} />
              ) : (
                <ExploreCard
                  type="gotong"
                  item={item}
                  likeButtonHandler={() => {}}
                />
              )
            }
          />
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.grayBack1,
    // paddingTop: 40,
  },
  bodyContainer: {
    overflow: 'hidden',
  },
  roundBackground: {
    paddingTop: 40 + width * 0.15,
    alignSelf: 'center',
    marginTop: width * -0.15,
    width: width * 1.25,
    height: width * 0.5,
    backgroundColor: colors.blue3,
    borderBottomLeftRadius: width * 1.5,
    borderBottomRightRadius: width * 1.5,
  },
  tabContainer: {
    flexDirection: 'row',
    height: 36,
    marginBottom: 0,
    marginTop: width * -0.35,
    overflow: 'hidden',
  },
  tabWrapperActive: {
    flexDirection: 'row',
    width: width * 0.5,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomColor: colors.white,
    borderBottomWidth: 1,
  },
  tabWrapper: {
    flexDirection: 'row',
    width: width * 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContainer: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  headerContainer: {
    // position: 'absolute',
    // top: 0,
    // left: 0,
    // right: 0,
    zIndex: 2,
  },
});

export default Explore;

const dummyExplore = [
  {
    id: '1',
    type: 'absensi',
    category: 'Sangat Baik',
    userName: 'Tri Akhyari',
    userJob: 'Bagian Kesejahteraan Rakyat',
    created_at: '10 Mei 2019, 04:30:00',
    like_count: '761',
  },
  {
    id: '2',
    type: 'gotong royong',
    category: 'Sangat Baik',
    userName: 'Tri Akhyari',
    userJob: 'Bagian Kesejahteraan Rakyat',
    created_at: '10 Mei 2019, 04:30:00',
    like_count: '761',
  },
];
