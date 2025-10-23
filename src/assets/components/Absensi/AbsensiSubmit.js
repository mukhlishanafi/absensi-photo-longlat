import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';
import momentHijri from 'moment-hijri';
import CountDown from 'react-native-countdown-component';

import TouchableItem from '../TouchableItem';
import PresenceCard from '../PresenceCard';
import colors from '../../constants/colors';
import {globalText} from '../../globalStyles';
import {width} from '../../constants/constants';
import {normalize} from 'react-native-elements';

const AbsensiSubmit = ({
  user,
  enableButton,
  loading,
  gpsEnabled,
  submitAbsensi,
  onProgressHandler,
  loginHandler,
  openCamera,
  isBlink,
  duration,
  durationHandler,
  getCurrentLocation,
  address,
  prayTimes,
  startDate,
  startHijri,
  hijriCorrection,
  backwardDateHandler,
  forwardDateHandler,
}) => {
  return (
    <View style={styles.container}>
      {/* Absensi */}
      {user &&
      // && this.props.presensiContext.todayPresence.length > 0
      // && moment(this.props.presensiContext.todayPresence[0].created_at).format('L') === moment().format('L')
      enableButton ? (
        <PresenceCard
        // data={this.props.presensiContext.todayPresence[0]}
        // type="beranda"
        // userData={this.props.userContext.user}
        />
      ) : (
        <TouchableItem
          disabled={loading ? true : gpsEnabled ? false : true}
          onPress={
            user
              ? enableButton
                ? submitAbsensi
                : onProgressHandler
              : loginHandler
            // user ? submitAbsensi : loginHandler
            // user ? openCamera : loginHandler
          }>
          <View style={styles.submitContainer}>
            <View style={styles.submitInfoContainer}>
              {enableButton ? (
                <Text
                  style={
                    isBlink ? styles.blinkTextWhite : styles.blinkTextBlue
                  }>
                  #Silahkan Absensi Sekarang
                </Text>
              ) : (
                <>
                  <Text style={styles.countDownText}>
                    Hitungan mundur menuju waktu shubuh
                  </Text>
                  <View style={styles.countDownContainer}>
                    <CountDown
                      size={normalize(8)}
                      until={duration}
                      // onChange={duration => durationHandler(duration)}
                      onFinish={getCurrentLocation}
                      digitStyle={styles.digitStyle}
                      digitTxtStyle={styles.digitTxtStyle}
                      timeLabelStyle={styles.timeLabelStyle}
                      separatorStyle={styles.separatorStyle}
                      timeToShow={['H', 'M', 'S']}
                      timeLabels={{m: null, s: null}}
                      showSeparator={true}
                    />
                  </View>
                </>
              )}
            </View>
            <View style={styles.submitSeparator} />
            <View style={styles.submitIconContainer}>
              {enableButton ? (
                <Ionicons
                  name="md-qr-scanner"
                  size={normalize(40)}
                  color={colors.grayIcon1}
                  backgroundColor="transparent"
                  style={styles.submitIconOutside}
                />
              ) : (
                <MaterialCommunityIcons
                  name="cancel"
                  size={normalize(40)}
                  color={colors.grayIcon1}
                  backgroundColor="transparent"
                  style={styles.submitIconOutside}
                />
              )}
              <Ionicons
                name="ios-camera"
                size={normalize(24)}
                color={colors.grayIcon1}
                backgroundColor="transparent"
                style={styles.submitIconInside}
              />
            </View>
            <View style={styles.submitSeparator} />
            <Text style={styles.locationText}>
              Lokasi Absensi {'\n'}
              {address.split(',').join(', ')}
            </Text>
          </View>
        </TouchableItem>
      )}

      {/* Jadwal Shalat */}
      {prayTimes ? (
        <View style={styles.prayTimesContainer}>
          <View style={styles.dateContainer}>
            <TouchableItem onPress={backwardDateHandler}>
              <Ionicons
                name="chevron-back"
                size={normalize(32)}
                color={colors.white}
                style={styles.dateIcon}
              />
            </TouchableItem>
            <View style={styles.dateWrapper}>
              <Text style={styles.dateText}>
                {/* {currentDate} */}
                {moment(startDate).format('dddd, Do MMMM YYYY')}
              </Text>
              <Text style={styles.dateText}>
                {/* {momentHijri(currentHijri).format('iD iMMMM iYYYY')} H */}
                {momentHijri(startHijri)
                  .add(hijriCorrection, 'days')
                  .format('iD iMMMM iYYYY')}{' '}
                H
              </Text>
            </View>
            <TouchableItem onPress={forwardDateHandler}>
              <Ionicons
                name="chevron-forward"
                size={normalize(32)}
                color={colors.white}
                style={styles.dateIcon}
              />
            </TouchableItem>
          </View>

          <View style={styles.timeDetailsContainer}>
            {/* <View>
              <Text style={styles.timeDetailsText}>
                Imsak{'\n'}04.09
                    </Text>
            </View>
            <Ionicons name='chevron-forward-circle' size={normalize(12)} color={colors.white} /> */}
            <View>
              <Text style={styles.timeDetailsText}>
                Shubuh{'\n'}
                {prayTimes.fajr}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward-circle"
              size={normalize(12)}
              color={colors.white}
            />
            <View>
              <Text style={styles.timeDetailsText}>
                Dzuhur{'\n'}
                {prayTimes.dhuhr}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward-circle"
              size={normalize(12)}
              color={colors.white}
            />
            <View>
              <Text style={styles.timeDetailsText}>
                Ashar{'\n'}
                {prayTimes.asr}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward-circle"
              size={normalize(12)}
              color={colors.white}
            />
            <View>
              <Text style={styles.timeDetailsText}>
                Maghrib{'\n'}
                {prayTimes.maghrib}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward-circle"
              size={normalize(12)}
              color={colors.white}
            />
            <View>
              <Text style={styles.timeDetailsText}>
                Isya{'\n'}
                {prayTimes.isha}
              </Text>
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    maxWidth: width - 24,
    marginHorizontal: 8,
    marginTop: -24,
    alignSelf: 'center',
    backgroundColor: colors.white,
    overflow: 'hidden',
    borderRadius: 4,
  },
  submitContainer: {
    backgroundColor: '#FAFAFA',
    padding: 8,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  submitInfoContainer: {
    maxWidth: '40%',
  },
  blinkTextWhite: {
    ...globalText.smallTextWhite,
  },
  blinkTextBlue: {
    ...globalText.smallTextBlue,
  },
  countDownText: {
    ...globalText.smallTextGray,
  },
  countDownContainer: {
    backgroundColor: colors.orange2,
    borderRadius: 8,
  },
  digitStyle: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderColor: '#11A6C0',
  },
  digitTxtStyle: {
    color: colors.white,
  },
  timeLabelStyle: {
    color: 'red',
    fontWeight: 'bold',
  },
  separatorStyle: {
    color: colors.white,
  },
  submitSeparator: {
    height: '100%',
    borderWidth: 1,
    borderColor: colors.grayIcon1,
  },
  submitIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitIconOutside: {
    paddingHorizontal: 4,
    zIndex: 1,
  },
  submitIconInside: {
    position: 'absolute',
    paddingHorizontal: 4,
    zIndex: 5,
  },
  locationText: {
    ...globalText.smallTextGray,
    maxWidth: '30%',
  },
  prayTimesContainer: {
    backgroundColor: colors.blue4,
    padding: 4,
  },
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateIcon: {
    paddingHorizontal: 8,
  },
  dateWrapper: {
    width: width * 0.4,
    marginHorizontal: 8,
    alignItems: 'center',
  },
  dateText: {
    ...globalText.smallTextWhite,
  },
  timeDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  timeDetailsText: {
    ...globalText.smallTextWhite,
    textAlign: 'center',
  },
});

export default AbsensiSubmit;
