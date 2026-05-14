import {Text} from '@ui-kitten/components';
import React from 'react';
import {Platform, StyleSheet, TouchableOpacity, View} from 'react-native';
import {Switch} from 'react-native-paper';
import {moderateScale} from 'react-native-size-matters';
import UserAvatar from 'react-native-user-avatar';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import {AppStyles} from '../../AppStyles';
import {windowWidth} from '../../utils/Dimensions';
import styles from '../../GlobalStyles';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const SubViews = ({
  icon,
  title,
  text,
  iconName,
  width,
  flag,
  marginL,
  marginT,
  type,
  onPress,
  value,
}) => {
  const IconShow = () => {
    return iconName === 'edit' ? (
      <MaterialCommunityIcons
        name={'pencil-outline'}
        color={AppStyles.color.placeholder}
        size={moderateScale(25)}
      />
    ) : iconName === 'arrow' ? (
      <AntDesign
        name={'arrowright'}
        color={AppStyles.color.placeholder}
        size={moderateScale(25)}
      />
    ) : iconName === 'switch' ? (
      <TouchableOpacity onPress={onPress}>
        <Switch
          value={value}
          thumbColor={value ? AppStyles.color.bluePrimary : '#f4f3f4'}
          trackColor={{
            false: AppStyles.color.disableText,
            true: AppStyles.color.bluePrimary2,
          }}
          onValueChange={onPress}
          ios_backgroundColor={AppStyles.color.bluePrimary2}
        />
      </TouchableOpacity>
    ) : null;
  };
  const Type = () => {
    return type === 'phone' ? (
      <MaterialCommunityIcons
        name={'phone-outline'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      />
    ) : type === 'lock' ? (
      <MaterialCommunityIcons
        name={'lock-outline'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      />
    ) : type === 'avatar' ? (
      <UserAvatar
        bgColor={AppStyles.color.bluePrimary3}
        textColor={AppStyles.color.bluePrimary}
        size={50}
        name={title}
      />
    ) : type === 'payments' ? (
      <MaterialCommunityIcons
        name={'cash-multiple'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      />
    ) : type === 'clock' ? (
      <MaterialCommunityIcons
        name={'clock-outline'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      />
    ) : type === 'calendar' ? (
      <MaterialCommunityIcons
        name={'calendar'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      />
    ) : type === 'email-outline' ? (
      <MaterialCommunityIcons
        name={'email-outline'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      />
    ) : type === 'user-follow' ? (
      <SimpleLineIcons
        name={'user-follow'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      />
    ) : type === 'users' ? (
      <Feather
        name={'users'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      />
    ) : type === 'user' ? (
      <AntDesign
        name={'user'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      />
    ):type === 'pill' ? (
      <MaterialCommunityIcons
        name={'pill'}
        size={moderateScale(20)}
        color={AppStyles.color.bluePrimary}
      /> ): null;
  };

  return onPress ? (
    <TouchableOpacity onPress={onPress}>
      <View
        style={[
          styless.cardMain,
          {
            justifyContent: 'center',
            alignItems: 'center',
          },
          width ? {width: width} : null,
          marginL ? {marginLeft: 0} : null,
          marginT ? {marginTop: 0} : null,
        ]}>
        <View
          style={[
            {
              flexDirection: 'row',
              width: '100%',
              alignSelf: 'center',
              justifyContent: 'space-between',
            },
          ]}>
          <View
            style={{
              alignItems: 'center',
              backgroundColor: AppStyles.color.bluePrimary3,
              borderRadius: moderateScale(40 / 2),
              height: moderateScale(40),
              width: moderateScale(40),
              margin: AppStyles.globalPads.all,
              justifyContent: 'center',
              marginRight: 0,
              // marginTop: 15,
            }}>
            <Type />
          </View>
          <View
            style={[
              {
                flexDirection: 'column',
                marginRight: AppStyles.globalPads.onlyRight,
                marginLeft: 0,
                justifyContent: 'center',
              },
              flag ? {width: '70%'} : {width: '90%'},
            ]}>
            <Text
              style={[
                styles.t1,
                {
                  fontFamily: AppStyles.fontTypes.semiBold,
                  fontSize: AppStyles.fontSize.normal,
                },
              ]}>
              {title}
            </Text>
            {text ? (
              <Text
                style={[
                  styles.textSmall,
                  {
                    marginTop: Platform.OS === 'ios' ? moderateScale(5) : 0,
                    color: AppStyles.color.placeholder,
                    marginLeft: AppStyles.globalPads.all,
                  },
                ]}>
                {text}
              </Text>
            ) : null}
          </View>
          {icon ? null : (
            <TouchableOpacity
              onPress={onPress}
              style={[
                {
                  marginRight: AppStyles.globalPads.onlyRight,
                  width: windowWidth * 0.5,
                  alignItems: 'flex-start',
                },
                iconName === 'switch'
                  ? {marginLeft: -moderateScale(35)}
                  : {marginLeft: -moderateScale(15)},
              ]}>
              <View style={[{justifyContent: 'center', flex: 1}]}>
                <IconShow />
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  ) : (
    <View
      style={[
        styless.cardMain,
        {
          justifyContent: 'center',
          alignItems: 'center',
        },
        width ? {width: width} : null,
        marginL ? {marginLeft: 0} : null,
        marginT ? {marginTop: 0} : null,
      ]}>
      <View
        style={[
          {
            flexDirection: 'row',
            width: '100%',
            alignSelf: 'center',
            justifyContent: 'space-between',
          },
        ]}>
        <View
          style={{
            alignItems: 'center',
            backgroundColor: AppStyles.color.bluePrimary3,
            borderRadius: moderateScale(40 / 2),
            height: moderateScale(40),
            width: moderateScale(40),
            margin: AppStyles.globalPads.all,
            justifyContent: 'center',
            marginRight: 0,

            // marginTop: 15,
          }}>
          <Type />
        </View>
        <View
          style={[
            {
              flexDirection: 'column',
              marginRight: AppStyles.globalPads.onlyRight,
              marginLeft: 0,
              justifyContent: 'center',
            },
            flag ? {width: '70%'} : {width: '90%'},
          ]}>
          <Text
            style={[
              styles.t1,
              {
                fontFamily: AppStyles.fontTypes.semiBold,
                fontSize: AppStyles.fontSize.normal,
              },
            ]}>
            {title}
          </Text>
          {text ? (
            <Text
              style={[
                styles.textSmall,
                {
                  color: AppStyles.color.placeholder,
                  marginLeft: AppStyles.globalPads.all,
                  marginTop: Platform.OS === 'ios' ? moderateScale(5) : 0,
                },
              ]}>
              {text}
            </Text>
          ) : null}
        </View>
        {icon ? null : (
          <TouchableOpacity
            onPress={onPress}
            style={{marginRight: AppStyles.globalPads.onlyRight}}>
            <View
              style={[
                {justifyContent: 'center', flex: 1},
                iconName === 'switch'
                  ? {marginLeft: -moderateScale(35)}
                  : {marginLeft: -moderateScale(15)},
              ]}>
              <IconShow />
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default SubViews;
const styless = StyleSheet.create({
  card: {
    height: '60%',
    width: wp(90),
    alignSelf: 'center',
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    borderBottomEndRadius: 0,
  },
  cardin1: {
    width: '70%',
    height: '50%',
  },
  cardMain: {
    width: wp(90),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    borderWidth: 1,
    alignSelf: 'center',
    marginHorizontal: wp(2),
    marginVertical: hp(2),
  },
  searchCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(20),
    alignSelf: 'center',
  },
  summaryCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(25),
    alignSelf: 'center',
    flexDirection: 'row',
  },
  enableAppointment: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: AppStyles.globalPads.all,
    marginBottom: moderateScale(15),
    borderRadius: moderateScale(10),
    paddingHorizontal: AppStyles.globalPads.all,
    paddingVertical: moderateScale(10),
  },
  manage: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  time: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F6F7F9',
    paddingHorizontal: moderateScale(15),
    borderRadius: moderateScale(8),
    paddingVertical:
      Platform.OS === 'ios' ? moderateScale(10) : moderateScale(5),
    marginVertical: moderateScale(5),
  },
  minutes: {
    color: '#BBBFCC',
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
  },
  input: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    width: '80%',
  },
  session: {
    color: '#6B6F80',
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.regular,
  },
  savebtn: {
    alignSelf: 'center',
    marginTop: moderateScale(20),
    paddingLeft: 0,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.bluePrimary,
    marginBottom: moderateScale(5),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
