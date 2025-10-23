import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {normalize} from 'react-native-elements';
import moment from 'moment';

import TouchableItem from './TouchableItem';
import colors from '../constants/colors';
import {globalText} from '../globalStyles';
import {width, storageUrl2, height} from '../constants/constants';

const PresenceCard = ({type, onGotong, data, userData}) => {
  const [state, setState] = React.useState({
    modalAbsensi: false,
    modalGotong: false,
  });

  const presenceCategory = (id) => {
    if (id === 1) {
      return 'Cukup Baik';
    } else if (id === 2) {
      return 'Baik';
    } else if (id === 3) {
      return 'Sangat Baik';
    } else if (id === 5) {
      return 'Tidak Dihitung';
    } else {
      return '';
    }
  };

  const presenceColor = (id) => {
    if (id === 1) {
      return colors.cukupbaik;
    } else if (id === 2) {
      return colors.baik;
    } else if (id === 3) {
      return colors.sangatbaik;
    } else if (id === 5) {
      return colors.gray2;
    } else {
      return '';
    }
  };

  return (
    <>
      {type === 'absensi' ? (
        <>
          <TouchableItem
            onPress={() => setState({...state, modalAbsensi: true})}>
            <View style={styles.container}>
              <View
                style={{
                  ...styles.headerLabel,
                  backgroundColor: presenceColor(data.presence_category_id),
                }}>
                <Text style={globalText.smallTextWhite}>
                  {presenceCategory(data.presence_category_id)}
                </Text>
              </View>
              <View style={styles.headerInfo}>
                <View>
                  <Text style={styles.userNameText}>{userData.user.nama}</Text>
                  <Text style={{fontSize: normalize(10)}}>
                    {userData.user.jabatan_pns ? userData.user.jabatan_pns : ''}
                  </Text>
                </View>
                <View>
                  <Text
                    style={{fontSize: normalize(10), color: colors.grayText1}}>
                    {moment(data.created_at).format('Do MMMM YYYY, k:mm:ss')}
                  </Text>
                </View>
              </View>
              <View style={styles.imageSeparator} />
              <View style={styles.imageWrapper}>
                <ImageBackground
                  imageStyle={styles.imageStyle}
                  source={{uri: `${storageUrl2}${data.foto}`}}
                  style={{width: width - 32, height: width * 0.3}}
                  resizeMode="cover"
                  resizeMethod="resize">
                  <View
                    style={{
                      ...styles.tagWrapper,
                      backgroundColor: colors.safariSubuh,
                    }}>
                    <Text style={globalText.smallTextWhite}>Safari Subuh</Text>
                  </View>
                </ImageBackground>
              </View>
            </View>
          </TouchableItem>

          <Modal
            visible={state.modalAbsensi}
            onRequestClose={() => setState({...state, modalAbsensi: false})}
            transparent>
            <TouchableOpacity
              onPress={() => setState({...state, modalAbsensi: false})}
              style={styles.modalTransparentBack}>
              <TouchableWithoutFeedback>
                <View style={styles.modalBack}>
                  <View
                    style={{
                      ...styles.headerLabel,
                      backgroundColor: presenceColor(data.presence_category_id),
                    }}>
                    <Text style={globalText.smallTextWhite}>
                      {presenceCategory(data.presence_category_id)}
                    </Text>
                  </View>
                  <View style={styles.headerInfo}>
                    <View>
                      <Text style={styles.userNameText}>
                        {userData.user.nama}
                      </Text>
                      <Text style={{fontSize: normalize(10)}}>
                        {userData.user.jabatan_pns
                          ? userData.user.jabatan_pns
                          : ''}
                      </Text>
                    </View>
                    <View>
                      <Text
                        style={{
                          fontSize: normalize(10),
                          color: colors.grayText1,
                        }}>
                        {moment(data.created_at).format(
                          'Do MMMM YYYY, h:mm:ss',
                        )}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.imageSeparator} />
                  <View style={styles.modalImageWrapper}>
                    <ImageBackground
                      source={{uri: `${storageUrl2}${data.foto}`}}
                      style={{width: width - 16, height: height * 0.65}}
                      resizeMode="contain"
                      resizeMethod="resize">
                      <View
                        style={{
                          ...styles.tagWrapper,
                          backgroundColor: colors.safariSubuh,
                        }}>
                        <Text style={globalText.smallTextWhite}>
                          Safari Subuh
                        </Text>
                      </View>
                    </ImageBackground>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </TouchableOpacity>
          </Modal>
        </>
      ) : type === 'gotongroyong' ? (
        <>
          <TouchableItem
            onPress={() => setState({...state, modalGotong: true})}>
            <View style={styles.container}>
              <View
                style={{
                  ...styles.headerLabel,
                  backgroundColor: colors.blue3,
                }}>
                <Text style={{fontSize: normalize(10), color: colors.white}}>
                  Gotong Royong
                </Text>
              </View>
              <View style={styles.headerInfo}>
                <View>
                  <Text style={styles.userNameText}>{userData.user.nama}</Text>
                  <Text
                    style={{fontSize: normalize(10), width: width * 0.5 - 16}}>
                    {userData.user.jabatan_pns ? userData.user.jabatan_pns : ''}
                  </Text>
                </View>
                <View>
                  <Text style={styles.dateText}>
                    {data.waktu_foto_sesudah
                      ? moment(data.waktu_foto_sebelum).format(
                          'Do MMMM YYYY, h:mm:ss',
                        )
                      : moment(data.waktu_foto_sebelum).format(
                          'Do MMMM YYYY, h:mm:ss',
                        )}
                  </Text>
                  <Text style={styles.gotongTitleText}>
                    {data.gotong_royong.judul}
                  </Text>
                </View>
              </View>
              <View style={styles.imageSeparator} />
              <View style={styles.gotongImageWrapper}>
                <ImageBackground
                  imageStyle={styles.imageStyle}
                  source={{uri: `${storageUrl2}${data.foto_sebelum}`}}
                  style={{width: width - 32, height: width * 0.3}}
                  resizeMode="cover"
                  resizeMethod="resize">
                  <View
                    style={{
                      ...styles.tagWrapper,
                      backgroundColor: colors.sebelum,
                    }}>
                    <Text style={globalText.smallTextWhite}>Sebelum</Text>
                  </View>
                </ImageBackground>
              </View>
              <View style={styles.gotongImageWrapperBottom}>
                {data.foto_sesudah ? (
                  <ImageBackground
                    imageStyle={styles.imageStyle}
                    source={{uri: `${storageUrl2}${data.foto_sesudah}`}}
                    style={{width: width - 32, height: width * 0.3}}
                    resizeMode="cover"
                    resizeMethod="resize">
                    <View
                      style={{
                        ...styles.tagWrapper,
                        backgroundColor: colors.setelah,
                      }}>
                      <Text style={globalText.smallTextWhite}>Sesudah</Text>
                    </View>
                  </ImageBackground>
                ) : (
                  <TouchableItem onPress={onGotong}>
                    <View style={styles.emptyImageStyle}>
                      <Ionicons
                        name="md-qr-scanner"
                        size={normalize(80)}
                        color={colors.grayIcon1}
                        backgroundColor="transparent"
                        style={styles.outerIcon}
                      />
                      <Ionicons
                        name="ios-camera"
                        size={normalize(48)}
                        color={colors.grayIcon1}
                        backgroundColor="transparent"
                        style={styles.innerIcon}
                      />
                      <View
                        style={{
                          ...styles.tagWrapper,
                          backgroundColor: colors.setelah,
                        }}>
                        <Text style={globalText.smallTextWhite}>Sesudah</Text>
                      </View>
                    </View>
                  </TouchableItem>
                )}
              </View>
            </View>
          </TouchableItem>

          <Modal
            visible={state.modalGotong}
            onRequestClose={() => setState({...state, modalGotong: false})}
            transparent>
            <ScrollView>
              <TouchableOpacity
                onPress={() => setState({...state, modalGotong: false})}
                style={styles.modalTransparentBack}>
                <TouchableWithoutFeedback>
                  <View style={styles.gotongModalBack}>
                    <View
                      style={{
                        ...styles.headerLabel,
                        backgroundColor: colors.blue3,
                      }}>
                      <Text
                        style={{fontSize: normalize(10), color: colors.white}}>
                        Gotong Royong
                      </Text>
                    </View>
                    <View style={styles.headerInfo}>
                      <View>
                        <Text style={styles.userNameText}>
                          {userData.user.nama}
                        </Text>
                        <Text
                          style={{
                            fontSize: normalize(10),
                            width: width * 0.5 - 16,
                          }}>
                          {userData.user.jabatan_pns
                            ? userData.user.jabatan_pns
                            : ''}
                        </Text>
                      </View>
                      <View>
                        <Text style={styles.dateText}>
                          {data.waktu_foto_sesudah
                            ? moment(data.waktu_foto_sebelum).format(
                                'Do MMMM YYYY, h:mm:ss',
                              )
                            : moment(data.waktu_foto_sebelum).format(
                                'Do MMMM YYYY, h:mm:ss',
                              )}
                        </Text>
                        <Text style={styles.gotongTitleText}>
                          {data.gotong_royong.judul}
                        </Text>
                        {/* <Text style={{ ...globalText.smallText, textAlign: 'right' }}></Text> */}
                      </View>
                    </View>
                    <View style={styles.imageSeparator} />
                    <View style={styles.gotongModalImageWrapper}>
                      <ImageBackground
                        source={{uri: `${storageUrl2}${data.foto_sebelum}`}}
                        style={{width: width - 32, height: height * 0.62}}
                        resizeMode="contain"
                        resizeMethod="resize">
                        <View
                          style={{
                            ...styles.tagWrapper,
                            backgroundColor: colors.sebelum,
                          }}>
                          <Text style={globalText.smallTextWhite}>Sebelum</Text>
                        </View>
                      </ImageBackground>
                    </View>
                    <View style={styles.gotongModalImageWrapperBottom}>
                      {data.foto_sesudah ? (
                        <ImageBackground
                          source={{uri: `${storageUrl2}${data.foto_sesudah}`}}
                          style={{width: width - 32, height: height * 0.62}}
                          resizeMode="contain"
                          resizeMethod="resize">
                          <View
                            style={{
                              ...styles.tagWrapper,
                              backgroundColor: colors.setelah,
                            }}>
                            <Text style={globalText.smallTextWhite}>
                              Sesudah
                            </Text>
                          </View>
                        </ImageBackground>
                      ) : (
                        // : <TouchableItem onPress={() => setState({ ...state, modalGotong: false }), onGotong} >
                        <TouchableItem
                          disabled={true}
                          onPress={
                            (() => setState({...state, modalGotong: false}),
                            onGotong)
                          }>
                          <View style={styles.modalEmptyImageStyle}>
                            <Ionicons
                              name="md-qr-scanner"
                              size={normalize(80)}
                              color={colors.grayIcon1}
                              backgroundColor="transparent"
                              style={styles.outerIcon}
                            />
                            <Ionicons
                              name="ios-camera"
                              size={normalize(48)}
                              color={colors.grayIcon1}
                              backgroundColor="transparent"
                              style={styles.innerIcon}
                            />
                            <View
                              style={{
                                ...styles.tagWrapper,
                                backgroundColor: colors.setelah,
                              }}>
                              <Text style={globalText.smallTextWhite}>
                                Sesudah
                              </Text>
                            </View>
                          </View>
                        </TouchableItem>
                      )}
                    </View>
                  </View>
                </TouchableWithoutFeedback>
              </TouchableOpacity>
            </ScrollView>
          </Modal>
        </>
      ) : type === 'beranda' ? (
        <>
          <TouchableItem
            onPress={() => setState({...state, modalAbsensi: true})}>
            <View style={styles.container}>
              <View
                style={{
                  ...styles.headerLabel,
                  backgroundColor: presenceColor(data.presence_category_id),
                }}>
                <Text style={globalText.smallTextWhite}>
                  {presenceCategory(data.presence_category_id)}
                </Text>
              </View>
              <View style={{maxWidth: width * 0.8}}>
                <ImageBackground
                  imageStyle={styles.imageStyle}
                  source={{uri: `${storageUrl2}${data.foto}`}}
                  style={{width: width - 32, height: width * 0.3}}
                  resizeMode="cover"
                  resizeMethod="resize">
                  <View
                    style={{
                      ...styles.tagWrapper,
                      backgroundColor: colors.safariSubuh,
                    }}>
                    <Text style={globalText.smallTextWhite}>Safari Subuh</Text>
                  </View>
                </ImageBackground>
              </View>
            </View>
          </TouchableItem>

          <Modal
            visible={state.modalAbsensi}
            onRequestClose={() => setState({...state, modalAbsensi: false})}
            transparent>
            <TouchableOpacity
              onPress={() => setState({...state, modalAbsensi: false})}
              style={styles.modalTransparentBack}>
              <TouchableWithoutFeedback>
                <View style={styles.modalBack}>
                  <View
                    style={{
                      ...styles.headerLabel,
                      backgroundColor: presenceColor(data.presence_category_id),
                    }}>
                    <Text style={globalText.smallTextWhite}>
                      {presenceCategory(data.presence_category_id)}
                    </Text>
                  </View>
                  <View style={styles.headerInfo}>
                    <View>
                      <Text style={styles.userNameText}>
                        {userData.user.nama}
                      </Text>
                      <Text style={{fontSize: normalize(10)}}>
                        {userData.user.jabatan_pns
                          ? userData.user.jabatan_pns
                          : ''}
                      </Text>
                    </View>
                    <View>
                      <Text
                        style={{
                          fontSize: normalize(10),
                          color: colors.grayText1,
                        }}>
                        {moment(data.created_at).format(
                          'Do MMMM YYYY, h:mm:ss',
                        )}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.imageSeparator} />
                  <View style={styles.modalImageWrapper}>
                    <ImageBackground
                      source={{uri: `${storageUrl2}${data.foto}`}}
                      style={{width: width - 16, height: height * 0.65}}
                      resizeMode="contain"
                      resizeMethod="resize">
                      <View
                        style={{
                          ...styles.tagWrapper,
                          backgroundColor: colors.safariSubuh,
                        }}>
                        <Text style={globalText.smallTextWhite}>
                          Safari Subuh
                        </Text>
                      </View>
                    </ImageBackground>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </TouchableOpacity>
          </Modal>
        </>
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 8,
    borderWidth: 1,
    borderColor: colors.gray2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  headerLabel: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  headerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 8,
    marginVertical: 4,
  },
  userNameText: {
    fontSize: normalize(10),
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: normalize(10),
    color: colors.grayText1,
    textAlign: 'right',
  },
  gotongTitleText: {
    ...globalText.smallText,
    textAlign: 'right',
    width: width * 0.5 - 16,
  },
  imageSeparator: {
    backgroundColor: colors.gray2,
    width: '98%',
    height: 1,
    alignSelf: 'center',
  },
  imageWrapper: {
    margin: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
  gotongImageWrapper: {
    margin: 8,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 0,
  },
  gotongImageWrapperBottom: {
    margin: 8,
    marginTop: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  modalImageWrapper: {
    margin: 8,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  gotongModalImageWrapper: {
    margin: 8,
    marginBottom: 0,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  gotongModalImageWrapperBottom: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    margin: 8,
    marginTop: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  imageStyle: {
    width: '100%',
    height: width - 32,
    transform: [{rotate: '90deg'}],
  },
  emptyImageStyle: {
    width: width - 32,
    height: width * 0.3,
    backgroundColor: colors.gray1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalEmptyImageStyle: {
    width: width - 32,
    height: height * 0.62,
    backgroundColor: colors.gray1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerIcon: {
    paddingHorizontal: 4,
    zIndex: 1,
  },
  innerIcon: {
    position: 'absolute',
    paddingHorizontal: 4,
    zIndex: 5,
  },
  tagWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderBottomRightRadius: 40,
  },
  modalTransparentBack: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalBack: {
    width: width - 16,
    borderWidth: 1,
    borderColor: colors.gray2,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.white,
  },
  gotongModalBack: {
    backgroundColor: colors.white,
    marginVertical: 32,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: colors.gray2,
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default PresenceCard;
