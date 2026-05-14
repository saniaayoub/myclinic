import {Dimensions, StyleSheet} from 'react-native';
const {width, height} = Dimensions.get('window');
const SCREEN_WIDTH = width < height ? width : height;
import {moderateScale} from 'react-native-size-matters';
const numColumns = 2;

export const AppStyles = {
  color: {
    bluePrimary: '#2960EC',
    blue80: '#174FDF',
    blue90: '#0A41CC',
    blue100: '#0335B4',
    inputbg: '#F6F7F9',
    inputbg2: '#F8F5FF',
    placeholder: '#6B6F80',
    inputBgDanger: '#FFE6E6',
    tokenBack: '#E1D6F9',
    bordercol: '#F6F7F9',
    bluetertiary: '#D6F3F9',
    bluetertiary1: '#F5FDFF',
    bluePrimary2: '#DBE5FE',
    bluePrimary3: '#E8EEFF',
    purpleText: '#5422C6',
    textColor: '#292B33',
    danger: '#E62E2E',
    greenSuccess: '#EEFFF7',
    greenOutline: '#18B368',
    white: '#fff',
    greyoutline: '#DCDEE6',
    lightpurple: '#E1D6F9',
    lightGreen: '#E6FFF3',
    lightblue: '#F5FDFF',
    darkblue: '#1363DF',
    darkColor: '#3E414C',
    neutral: '#838799',
    blueAppointment: '#39B6D2',
    purpleAppointment: '#5422C6',
    greenColor: '#39B6D2',
    switch: '#C1D2FE',
    warning: '#FFFF00',
    disable: '#EDEEF2',
    disableText: '#9EA2B3',
    fullred: '#CC0000',
    inputBlackColor: '#141519',
    disableButtonColor: '#EDEEF2',
    walkinPatient: '#18B368',
    appointmentPatient: '#39B6D2',
    followupPatient: '#6739D2',
    greenPaid: '#069952',
    greenPaidBorder: '#3DCC87',
    recieptText: '#707070',
  },
  fontSize: {
    title: moderateScale(32),
    content: moderateScale(24),
    HSmall: moderateScale(20),
    normal: moderateScale(16),
    normalSmall: moderateScale(14),
    small: moderateScale(12),
    verySmall: moderateScale(10),
  },
  buttonWidth: {
    // main: wp('70%')
  },
  textInputWidth: {
    // height:hp('10%')
    // width:wp('70%'),
  },
  borderRadius: {
    main: 8,
    small: 5,
    btnRadius: 25,
  },
  fontTypes: {
    regular: 'NotoSans-Regular',
    semiBold: 'NotoSans-SemiBold',
    bold: 'NotoSans-Bold',
  },
  globalPads: {
    onlyLeft: moderateScale(20),
    all: moderateScale(20),
    onlyRight: moderateScale(20),
    top: moderateScale(16),
  },
  fontWeights: {
    sixHundered: '600',
    fiveHundered: '500',
    sevenHundered: '700',
  },
  lineHeight: {
    twentyPx: 20,
    twentyFourPx: 24,
  },
  flexDirection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
};

export const AppIcon = {
  container: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 8,
    marginRight: 10,
  },
  style: {
    // tintColor: AppStyles.color.tint,
    width: 25,
    height: 25,
  },
};

export const HeaderButtonStyle = StyleSheet.create({
  multi: {
    flexDirection: 'row',
  },
  container: {
    padding: 10,
  },
  image: {
    justifyContent: 'center',
    width: 35,
    height: 35,
    margin: 6,
  },
  rightButton: {
    color: AppStyles.color.tint,
    marginRight: 10,
    fontWeight: 'normal',
  },
});

export const ListStyle = StyleSheet.create({
  title: {
    fontSize: 16,
    color: AppStyles.color.subtitle,
    fontWeight: 'bold',
  },
  subtitleView: {
    minHeight: 55,
    flexDirection: 'row',
    paddingTop: 5,
    marginLeft: 10,
  },
  leftSubtitle: {
    flex: 2,
  },
  avatarStyle: {
    height: 80,
    width: 80,
  },
});
