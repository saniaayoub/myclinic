import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {AppStyles} from '../../../AppStyles';
import Icon from './Icon';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import CustomButton from '../../../components/Button';

const PaymentMethod = ({
  paymentMethodTitle,
  keyoneStyle,
  subscriptionEndDateTitle,
  subscriptionStartDateTitle,
  subscriptionEndDate,
  subscriptionStartDate,
  purchasedOnTitle,
  subscription,
  invoice,
  payment,
  purchasedOn,
  sms,
  packageName,
  onPressBack,
  IconType,
  iconName,
  icon,
  source,
  title,
  iconViewStyle,
  size,
  onPressPayment,
  buttonStyle,
  BundleHistory,
  packageTitle,
}) => {
  return (
    <>
      {BundleHistory ? (
        <View style={{marginTop: verticalScale(-5)}}>
          <View style={{alignSelf: 'center'}}>
            <Icon iconName={'mail'} IconType={'Feather'} />
          </View>
          <Text style={styles.title}>{packageTitle}</Text>
          <View style={styles.detail}>
            <Text style={styles.key}>Package Name</Text>
            <Text style={styles.value}>{packageName}</Text>
          </View>

          <View style={styles.detail}>
            <Text style={styles.key}>{subscriptionStartDateTitle}</Text>
            <Text style={styles.value}>{subscriptionStartDate}</Text>
          </View>

          <View style={styles.detail}>
            <Text style={styles.key}>{subscriptionEndDateTitle}</Text>
            <Text style={styles.value}>{subscriptionEndDate}</Text>
          </View>

          {subscription ? null : (
            <View style={styles.detail}>
              <Text style={styles.key}>SMS</Text>

              <Text style={styles.value}>{sms}/Month</Text>
            </View>
          )}
          <View style={styles.detail}>
            <Text style={[styles.keyone, keyoneStyle]}>{purchasedOnTitle}</Text>
            <Text style={styles.value}>{purchasedOn}</Text>
          </View>
          <View style={styles.detail}>
            <Text style={styles.key}>{paymentMethodTitle}</Text>
            <Text style={styles.value}>{payment}</Text>
          </View>
          <View style={styles.detail}>
            {/* <Text style={styles.key}>Invoice</Text> */}
            {/* <Text style={[styles.value, { color: AppStyles.color.bluePrimary, fontFamily: AppStyles.fontTypes.semiBold, textDecorationLine: 'underline' }]}>{invoice}</Text> */}
          </View>
          <View style={styles.buttonView}>
            <CustomButton
              align={'center'}
              color={'white'}
              borderColor={AppStyles.color.greyoutline}
              title={'Back'}
              onPress={onPressBack}
            />
          </View>
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.mainView, buttonStyle]}
          onPress={onPressPayment}>
          <View style={styles.imageView}>
            <View style={styles.iconView}>
              {icon ? (
                <Icon
                  IconType={IconType}
                  iconName={iconName}
                  iconViewStyle={iconViewStyle}
                  size={size}
                />
              ) : (
                <Image
                  source={source}
                  style={{resizeMode: 'contain', height: verticalScale(40)}}
                />
              )}
            </View>
            <Text style={styles.textStyle}>{title}</Text>
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};

export default PaymentMethod;

const styles = StyleSheet.create({
  mainView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    // paddingVertical: verticalScale(12),
    height: verticalScale(80),
    // backgroundColor:'red'
    justifyContent: 'center',
    paddingHorizontal: scale(15),
    borderRadius: moderateScale(10),
    marginVertical: verticalScale(7),
  },
  imageView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: moderateScale(5),
    paddingVertical: verticalScale(5),
    paddingHorizontal: scale(5),
  },
  textStyle: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    marginLeft: scale(10),
  },
  title: {
    color: AppStyles.color.textColor,
    textAlign: 'center',
    fontSize: AppStyles.fontSize.HSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
    marginTop: verticalScale(5),
  },
  detail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(10),
    marginHorizontal: scale(10),
  },
  key: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  value: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#6B6F80',
  },
  buttonView: {
    marginVertical: verticalScale(10),
  },
  keyone: {
    color: '#069952',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },
});
