import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';

const ClinicTimeBTSheet = ({
  onPressCrossStart,
  CrossStart,
  onPressCrossClose,
  CrossClose,
  maintitle,
  editStart,
  onPressStartTimeEdit,
  editClose,
  onPressCloseTimeEdit,
  onPressCloseTime,
  onPressStartTime,
  SetTimeClose,
  SetTimeStart,
  marginT,
}) => {
  return (
    <View>
      <Text style={[styles.timeStyle, {marginTop: marginT}]}>{maintitle}</Text>
      <View style={styles.firstView}>
        <View style={styles.secondView}>
          <Text style={styles.time}>
            Start Time <Text style={styles.star}>*</Text>
          </Text>

          <View style={styles.wholeTimeView}>
            <TouchableOpacity
              style={styles.timeView}
              onPress={onPressStartTime}>
              <Image source={require('../../../assets/images/alarm.png')} />
              <Text style={styles.setTime}>{SetTimeStart}</Text>
            </TouchableOpacity>

            {editStart ? (
              <TouchableOpacity onPress={onPressStartTimeEdit}>
                <MaterialCommunityIcons
                  name={'pencil-outline'}
                  size={20}
                  color={'#6B6F80'}
                />
              </TouchableOpacity>
            ) : null}

            {CrossStart ? (
              <TouchableOpacity onPress={onPressCrossStart}>
                <Entypo name={'cross'} size={20} color={'#6B6F80'} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        <View style={styles.secondView}>
          <Text style={styles.time}>
            Close Time <Text style={styles.star}>*</Text>
          </Text>

          <View style={styles.wholeTimeView}>
            <TouchableOpacity
              style={styles.timeView}
              onPress={onPressCloseTime}>
              <Image source={require('../../../assets/images/alarm.png')} />
              <Text style={styles.setTime}>{SetTimeClose}</Text>
            </TouchableOpacity>

            {editClose ? (
              <TouchableOpacity onPress={onPressCloseTimeEdit}>
                <MaterialCommunityIcons
                  name={'pencil-outline'}
                  size={moderateScale(20)}
                  color={'#6B6F80'}
                />
              </TouchableOpacity>
            ) : null}

            {CrossClose ? (
              <TouchableOpacity onPress={onPressCrossClose}>
                <Entypo name={'cross'} size={20} color={'#6B6F80'} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </View>
    </View>
  );
};

export default ClinicTimeBTSheet;

const styles = StyleSheet.create({
  timeStyle: {
    textAlign: 'center',
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
  },
  firstView: {
    marginHorizontal: scale(10),
  },
  time: {
    color: '#141519',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  star: {
    color: '#E62E2E',
  },
  timeView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
  },
  wholeTimeView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: AppStyles.color.inputbg,
    paddingHorizontal: scale(10),
    marginTop: verticalScale(5),
    paddingVertical: verticalScale(5),
    borderRadius: 5,
  },
  setTime: {
    color: '#838799',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    marginBottom: verticalScale(3.5),
    marginLeft: scale(5),
  },
  secondView: {
    marginVertical: verticalScale(7),
  },
});
