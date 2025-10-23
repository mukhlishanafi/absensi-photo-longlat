import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {normalize} from 'react-native-elements';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CountDown from 'react-native-countdown-component';

import TouchableItem from '../TouchableItem';
import colors from '../../constants/colors';
import {globalText} from '../../globalStyles';

const GotongSubmit = ({
  user,
  dataGotong,
  selectedGotongId,
  loading,
  gpsEnabled,
  grEnableButton,
  submitGotong,
  onProgressHandler,
  loginHandler,
  openCameraGotong,
  grDuration,
  getSettingGotong,
  grDurationHandler,
  grText,
  isBlink,
  fotoSebelum,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>SiAbuh Gotong Royong</Text>
        <Text style={globalText.smallText}>
          Lokasi:{' '}
          <Text style={globalText.smallTextBlue}>
            {dataGotong &&
            dataGotong.length > 0 &&
            dataGotong.filter((item) => item.id === selectedGotongId).length > 0
              ? dataGotong.filter((item) => item.id === selectedGotongId)[0]
                  .judul
              : emptyLocation[0].judul}
          </Text>
        </Text>
      </View>
      <TouchableItem
        disabled={
          loading ? true : gpsEnabled /*&& grEnableButton*/ ? false : true
        }
        onPress={
          user
            ? grEnableButton
              ? submitGotong
              : onProgressHandler
            : loginHandler
        }
        // onPress={user ? submitGotong : loginHandler}
        // onPress={user ? openCameraGotong : loginHandler}
      >
        <View style={styles.gotongWrapper}>
          <View style={styles.gotongWrapperLeft}>
            <Text style={globalText.smallTextWhite}>
              {grEnableButton
                ? '#Gotong Royong sekarang, \nselesai dalam'
                : '#Gotong Royong \nakan dimulai dalam'}
            </Text>
            <View style={grEnableButton ? styles.greenBack : styles.orangeBack}>
              <CountDown
                size={normalize(8)}
                until={grDuration}
                // onChange={(grDuration) => grDurationHandler(grDuration)}
                onFinish={getSettingGotong}
                digitStyle={styles.digitStyle}
                digitTxtStyle={{color: colors.white}}
                timeLabelStyle={styles.timeLabelStyle}
                separatorStyle={{color: colors.white}}
                timeToShow={['D', 'H', 'M', 'S']}
                timeLabels={{m: null, s: null}}
                showSeparator={true}
              />
            </View>
          </View>
          <View style={styles.verticalSeparator} />
          <View style={styles.gotongWrapperMid}>
            {grEnableButton ? (
              <>
                <Ionicons
                  name="md-qr-scanner"
                  size={normalize(40)}
                  color={colors.white}
                  backgroundColor="transparent"
                  style={styles.outerIcon}
                />
                <Ionicons
                  name="ios-camera"
                  size={normalize(24)}
                  color={colors.white}
                  backgroundColor="transparent"
                  style={styles.innerIcon}
                />
              </>
            ) : (
              <>
                <MaterialCommunityIcons
                  name="cancel"
                  size={normalize(40)}
                  color={colors.white}
                  backgroundColor="transparent"
                  style={styles.outerIcon}
                />
                <Ionicons
                  name="ios-camera"
                  size={normalize(24)}
                  color={colors.white}
                  backgroundColor="transparent"
                  style={styles.innerIcon}
                />
              </>
            )}
          </View>
          <View style={styles.verticalSeparator} />
          <View
            style={
              grEnableButton
                ? styles.gotongWrapperRightWhite
                : styles.gotongWrapperRight
            }>
            <Text
              style={{
                ...globalText.smallText,
                color: grEnableButton ? colors.red1 : colors.white,
              }}>
              {grText
                ? grText
                : grEnableButton
                ? 'Datang ke lokasi Gotong Royong dan upload foto absensi!'
                : 'Bersiap menunggu Gotong Royong Berikutnya'}
            </Text>
            {isBlink && grEnableButton ? (
              <View
                style={
                  fotoSebelum
                    ? styles.iconWrapperYellow
                    : styles.iconWrapperGreen
                }>
                <Ionicons
                  name="ios-notifications"
                  size={normalize(20)}
                  color={colors.white}
                />
              </View>
            ) : null}
          </View>
        </View>
      </TouchableItem>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 16,
    marginTop: 8,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: colors.grayIcon1,
  },
  headerContainer: {
    padding: 8,
    backgroundColor: colors.white,
  },
  headerText: {
    ...globalText.headerText,
    textAlign: 'center',
  },
  gotongWrapper: {
    padding: 8,
    flexDirection: 'row',
    backgroundColor: colors.blue2,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  gotongWrapperLeft: {
    maxWidth: '30%',
    alignItems: 'center',
  },
  orangeBack: {
    backgroundColor: colors.orange2,
    borderRadius: 8,
  },
  greenBack: {
    backgroundColor: colors.green3,
    borderRadius: 8,
  },
  digitStyle: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderColor: '#11A6C0',
  },
  timeLabelStyle: {
    color: 'red',
    fontWeight: 'bold',
  },
  verticalSeparator: {
    height: '100%',
    borderWidth: 1,
    borderColor: colors.white,
  },
  gotongWrapperMid: {
    justifyContent: 'center',
    alignItems: 'center',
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
  gotongWrapperRight: {
    maxWidth: '30%',
    padding: 4,
    backgroundColor: 'rgba(0,0,0,0)',
    borderRadius: 8,
  },
  gotongWrapperRightWhite: {
    maxWidth: '30%',
    padding: 4,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 8,
  },
  iconWrapperYellow: {
    position: 'absolute',
    top: -8,
    right: -16,
    height: 32,
    width: 32,
    padding: 4,
    borderRadius: 50,
    backgroundColor: colors.yellow,
    opacity: 0.9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapperGreen: {
    position: 'absolute',
    top: -8,
    right: -16,
    height: 32,
    width: 32,
    padding: 4,
    borderRadius: 50,
    backgroundColor: colors.green3,
    opacity: 0.9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default GotongSubmit;

const emptyLocation = [
  {
    id: 1,
    judul: 'Lokasi Gotong Royong belum ditetapkan',
  },
];
