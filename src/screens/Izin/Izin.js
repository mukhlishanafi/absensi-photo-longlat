import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import CustomHeader from '../../assets/components/CustomHeader';
import Beta from '../../assets/components/Beta';
import colors from '../../assets/constants/colors';
import {normalize} from 'react-native-elements';
import {width} from '../../assets/constants/constants';
import {globalText} from '../../assets/globalStyles';
import InProgressModal from '../../assets/components/InProgressModal';

class TambahIzin extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
      endLoading: false,
      currentPage: 1,
      period_id: 1,
      onMomentumScrollBegin: true,
      periodList: [],
      selectedPeriod: null,
      pickerModal: false,
      rank: {},
      isLoading: false,
      devModal: false,
      devFeature: '',
    };
  }

  componentDidMount() {}

  render() {
    // const userData = this.props.userContext.user2;
    const userData = {user: {nama: 'dummy user'}};
    return (
      <View style={{flex: 1, backgroundColor: colors.grayBack1}}>
        <CustomHeader
          type="Izin"
          title="Izin Siabuh"
          goBack={() => this.props.navigation.navigate('MenuProfil')}
          // izinHandler={() => this.props.navigation.navigate('TambahIzin')}
          izinHandler={() =>
            this.setState({devFeature: 'Tambah Izin', devModal: true})
          }
        />
        {/* Card */}
        <FlatList
          data={daftarIzin}
          keyExtractor={(item) => item.id}
          renderItem={(itemData) => (
            <View
              style={{
                flexDirection: 'row',
                padding: 8,
                backgroundColor: colors.white,
                borderTopColor: colors.gray2,
                borderBottomColor: colors.gray2,
                borderTopWidth: 1,
                borderBottomWidth: 1,
              }}>
              <View
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  borderWidth: 1,
                  borderColor: colors.gray1,
                  padding: 4,
                  margin: 4,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Ionicons
                  name="airplane-outline"
                  size={normalize(14)}
                  color={colors.blue1}
                />
              </View>
              <View style={{width: width * 0.57, marginRight: 8}}>
                <Text style={{color: 'orange', fontSize: normalize(10)}}>
                  {itemData.item.jenisIzin}
                </Text>
                <Text style={{fontSize: normalize(10), fontWeight: 'bold'}}>
                  {userData.user.nama}
                </Text>
                <Text style={{fontSize: normalize(10)}}>
                  {itemData.item.keterangan}
                </Text>
              </View>
              <View style={{width: width * 0.3}}>
                <Text style={{fontSize: normalize(10), color: colors.gray2}}>
                  {itemData.item.mulai === itemData.item.selesai
                    ? itemData.item.mulai
                    : `${itemData.item.mulai} - ${itemData.item.selesai}`}
                </Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            this.state.isLoading ? (
              <ActivityIndicator
                style={{paddingTop: 16}}
                size="large"
                color={colors.blue2}
              />
            ) : (
              <View style={{marginTop: 24, alignItems: 'center'}}>
                <View
                  style={{
                    width: 80,
                    height: 80,
                    padding: 8,
                    backgroundColor: colors.blue1,
                    borderRadius: 80,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <MaterialCommunityIcons
                    name="timetable"
                    size={56}
                    color={colors.white}
                  />
                </View>
                <Text
                  style={{
                    ...globalText.regularTextGray,
                    textAlign: 'center',
                    marginVertical: 8,
                  }}>
                  Anda tidak memiliki data Izin Siabuh
                </Text>
              </View>
            )
          }
        />
        <InProgressModal
          visible={this.state.devModal}
          onClose={() => this.setState({devModal: false})}
          feature={this.state.devFeature}
        />
        <Beta />
      </View>
    );
  }
}

const styles = StyleSheet.create({});

export default TambahIzin;

const daftarIzin = [
  {
    id: '1',
    jenisIzin: 'Keluar Kota',
    nama: 'Tri Akhyari',
    keterangan:
      'Menghadiri rapat bersama presiden dan membahas mengenai kinerja pemerintahan kota seluruh indonesia',
    mulai: '2 Oktober 2019',
    selesai: '5 Oktober 2019',
  },
  {
    id: '2',
    jenisIzin: 'Keluar Kota',
    nama: 'Tri Akhyari',
    keterangan:
      'Menghadiri rapat bersama presiden dan membahas mengenai kinerja pemerintahan kota seluruh indonesia',
    mulai: '2 Oktober 2019',
    selesai: '2 Oktober 2019',
  },
  {
    id: '3',
    jenisIzin: 'Keluar Kota',
    nama: 'Tri Akhyari',
    keterangan:
      'Menghadiri rapat bersama presiden dan membahas mengenai kinerja pemerintahan kota seluruh indonesia',
    mulai: '2 Oktober 2019',
    selesai: '5 Oktober 2019',
  },
];
