import {StyleSheet, StatusBar, Platform} from 'react-native';
import {normalize} from 'react-native-elements';
// import {Header, useHeaderHeight} from 'react-navigation-stack';

import colors from './constants/colors';
import {height} from './constants/constants';

// const headerHeight = useHeaderHeight()

export const globalText = StyleSheet.create({
  // Text
  alertTitle: {
    fontSize: normalize(20),
    textAlign: 'center',
  },
  alertContent: {
    fontSize: normalize(16),
  },
  alertButton: {
    fontSize: normalize(16),
    textAlign: 'center',
    color: colors.blue2,
    fontWeight: 'bold',
  },

  miniText: {
    fontSize: normalize(8),
    // fontFamily: fontType,
  },
  smallText: {
    fontSize: normalize(10),
    // fontFamily: fontType,
  },
  regularText: {
    fontSize: normalize(12),
    // fontFamily: fontType,
  },
  headerText: {
    fontSize: normalize(14),
    fontWeight: 'bold',
    // fontFamily: fontType,
  },
  titleText: {
    fontSize: normalize(16),
    fontWeight: 'bold',
    // fontFamily: fontType,
  },
  miniTextWhite: {
    fontSize: normalize(8),
    color: colors.white,
    // fontFamily: fontType,
  },
  smallTextWhite: {
    fontSize: normalize(10),
    color: colors.white,
    // fontFamily: fontType,
  },
  regularTextWhite: {
    fontSize: normalize(12),
    color: colors.white,
    // fontFamily: fontType,
  },
  headerTextWhite: {
    fontSize: normalize(14),
    color: colors.white,
    fontWeight: 'bold',
    // fontFamily: fontType,
  },
  titleTextWhite: {
    fontSize: normalize(16),
    color: colors.white,
    fontWeight: 'bold',
    // fontFamily: fontType,
  },
  miniTextGray: {
    fontSize: normalize(8),
    color: colors.grayText1,
    // fontFamily: fontType,
  },
  smallTextGray: {
    fontSize: normalize(10),
    color: colors.grayText1,
    // fontFamily: fontType,
  },
  regularTextGray: {
    fontSize: normalize(12),
    color: colors.grayText1,
    // fontFamily: fontType,
  },
  headerTextGray: {
    fontSize: normalize(14),
    color: colors.grayText1,
    fontWeight: 'bold',
    // fontFamily: fontType,
  },
  titleTextGray: {
    fontSize: normalize(16),
    color: colors.grayText1,
    fontWeight: 'bold',
    // fontFamily: fontType,
  },
  miniTextBlue: {
    fontSize: normalize(8),
    color: colors.blue3,
    // fontFamily: fontType,
  },
  smallTextBlue: {
    fontSize: normalize(10),
    color: colors.blue3,
    // fontFamily: fontType,
  },
  regularTextBlue: {
    fontSize: normalize(12),
    color: colors.blue3,
    // fontFamily: fontType,
  },
  headerTextBlue: {
    fontSize: normalize(14),
    color: colors.blue3,
    fontWeight: 'bold',
    // fontFamily: fontType,
  },
  titleTextBlue: {
    fontSize: normalize(16),
    color: colors.blue3,
    fontWeight: 'bold',
    // fontFamily: fontType,
  },
});

export const globalContainer = StyleSheet.create({
  noItemCard: {
    margin: 8,
    padding: 8,
    borderRadius: 8,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'space-around',
    elevation: 5,
  },
  textInputContainer: {
    borderBottomWidth: 1,
    borderColor: colors.gray2,
    width: '80%',
    marginTop: 15,
  },
});

const globalStyles = StyleSheet.create({
  growContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  h1Center: {
    textAlign: 'center',
    fontSize: 20,
  },
  h2Center: {
    textAlign: 'center',
    fontSize: 14,
  },
  h1Left: {
    fontSize: 20,
    color: colors.dark,
  },
  h2Left: {
    fontSize: 18,
    color: colors.dark,
  },
  h3Left: {
    fontSize: 16,
    color: colors.dark,
  },
  h4Left: {
    fontSize: 14,
    color: colors.dark,
  },
  h4Center: {
    fontSize: 14,
    color: colors.dark,
    textAlign: 'center',
  },
  h5Center: {
    fontSize: 12,
    color: colors.dark,
    textAlign: 'center',
  },
  h5LeftGray: {
    fontSize: 12,
    color: colors.gray2,
  },
  h5Left: {
    fontSize: 12,
    color: colors.dark,
  },
  h3Center: {
    fontSize: 16,
    color: colors.dark,
    textAlign: 'center',
  },
  h4LeftGray: {
    fontSize: 14,
    color: colors.gray2,
  },
  formLabel: {
    fontSize: 12,
    color: colors.gray3,
    fontWeight: 'bold',
  },
  textInputContainer: {
    borderBottomWidth: 1,
    borderColor: colors.gray2,
    width: '80%',
    marginTop: 15,
  },
  grayTextInputContainer: {
    backgroundColor: colors.white,
    width: '100%',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderColor: colors.gray1,
  },
  graySmallTextInputContainer: {
    backgroundColor: colors.gray1,
    width: '100%',
    marginBottom: 15,
  },
  $15innerContainer: {
    padding: 15,
    paddingTop: Platform.OS === 'ios' ? 44 + 15 : StatusBar.currentHeight + 15,
  },
  rowContainer: {
    flexDirection: 'row',
  },
  rowSpaceBetweenContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallLeftRowContainer: {
    width: '20%',
    height: height * 0.06,
    padding: '1%',
    justifyContent: 'center',
  },
  centerMediumRowContainer: {
    width: '60%',
  },
  ContentCard: {
    width: '30%',
    height: height * 0.15,
    marginBottom: 15,
    backgroundColor: colors.white,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
  },
  headerContainer: {
    // height: headerHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'absolute',
    width: '100%',
  },
  absoluteFooter: {
    // height: headerHeight,
    width: '100%',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderTopWidth: 0.5,
    borderColor: 'rgba(0,0,0,0)',
  },
  absoluteFooterContainer: {
    flex: 1,
    marginTop: height * 0.9,
    alignSelf: 'center',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'transparent',
    position: 'absolute',
  },
});

export default globalStyles;
