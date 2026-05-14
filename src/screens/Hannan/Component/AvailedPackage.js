import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {AppStyles} from '../../../AppStyles';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
const AvailedPackage = ({
  currentPackage,
  PackageTitle,
  SMSPerMonth,
  Days,
  SMS,
  onPressAvailedPackage,
  onPressSubscriptionPackage,
  month,
}) => {
console.log('currentPackage', month,currentPackage,SMSPerMonth);
const [part1, part2] = month?.split("+").map(part => part.trim());

  return (
    <>
      {currentPackage ? (
        <TouchableOpacity
          style={styles.mainView}
          onPress={onPressAvailedPackage}>
          <View>
            <Text style={styles.standard}>{PackageTitle}</Text>
            <Text style={styles.sms}>{SMSPerMonth} SMS Per Month</Text>
          </View>
          <View>
            <View style={styles.daysView}>
              <FontAwesome
                name={'circle'}
                color={AppStyles.color.bluePrimary}
                style={{}}
              />
              <Text style={styles.dayText}>{Days}</Text>
            </View>
            <View style={styles.daysView}>
              <FontAwesome
                name={'circle'}
                color={AppStyles.color.bluePrimary}
                style={{}}
              />
              <Text style={styles.dayText}>{SMS} SMS</Text>
            </View>
          </View>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.mainView}
          onPress={onPressSubscriptionPackage}>
          <View>
            <Text style={styles.subscription}>Latest Subscription</Text>
            <Text style={styles.time}>{part1}</Text>
          {part2&&  <Text style={styles.time}>{part2}</Text>}
          </View>
          <View>
            <View
              style={[
                styles.daysView,
                {
                  backgroundColor: Days?.includes('ago')
                    ? AppStyles.color.inputBgDanger
                    : AppStyles.color.bluePrimary3,
                },
              ]}>
              <FontAwesome
                name={'circle'}
                color={
                  Days?.includes('ago')
                    ? AppStyles.color.danger
                    : AppStyles.color.bluePrimary
                }
                style={{marginTop: moderateScale(-1)}}
              />
              <Text
                style={[
                  styles.dayText,
                  {
                    color: Days?.includes('ago')
                      ? AppStyles.color.danger
                      : AppStyles.color.bluePrimary,
                    marginBottom: moderateScale(5),
                  },
                ]}>
                {Days}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};

export default AvailedPackage;

const styles = StyleSheet.create({
  mainView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginTop: verticalScale(15),
    marginHorizontal: scale(10),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(10),
    paddingHorizontal: scale(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  daysView: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent:'center',
    backgroundColor: AppStyles.color.bluePrimary3,
    paddingVertical: verticalScale(1),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(20),
    marginVertical: verticalScale(3),
  },
  dayText: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    marginLeft: scale(7),
  },
  standard: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    color: '#191919',
  },
  sms: {
    color: '#6B6F80',
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.regular,
  },

  subscription: {
    color: '#6B6F80',
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  time: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
});
