import React, {useRef} from 'react';
import {
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import {AppStyles} from '../../../AppStyles';

const SwitchSms = ({
  onPressHour,
  onPressMinute,
  inputValue,
  onChangeText,
  title,
  message,
  input,
  myMessage,
  titleStyle,
  switchViewStyle,
  onValueChange,
  value,
  timeType,
  setTimeType,
}) => {
  const arrow = () => {
    refRBSheet.current.open();
  };

  const refRBSheet = useRef();

  // State to manage the text for Hour or Minute

  const hourSelect = () => {
    setTimeType('Hours');
    refRBSheet.current.close(); // Optionally close the bottom sheet
  };

  const minuteSelect = () => {
    setTimeType('Minutes');
    refRBSheet.current.close(); // Optionally close the bottom sheet
  };

  return (
    <View>
      <View style={[styles.switchView, switchViewStyle]}>
        <View style={{width: '80%'}}>
          <Text style={[styles.title, titleStyle]}>{title}</Text>
          {myMessage ? null : <Text style={styles.para}>{message}</Text>}
        </View>

        <View>
          <Switch
            trackColor={{false: '#9EA2B3', true: '#C1D2FE'}}
            thumbColor={value ? AppStyles.color.bluePrimary : 'white'}
            ios_backgroundColor={AppStyles.color.white}
            onValueChange={onValueChange}
            value={value}
          />
        </View>
      </View>
      {input ? (
        <View style={[styles.timeView]}>
          <View style={styles.inputView}>
            <TextInput
              maxLength={2}
              placeholder={inputValue ? inputValue : '24'}
              style={styles.input}
              placeholderTextColor={AppStyles.color.placeholder}
              keyboardType="number-pad"
              value={inputValue}
              onChangeText={onChangeText}
            />
          </View>

          <TouchableOpacity style={styles.dropdownView} onPress={arrow}>
            <Text
              style={[
                styles.hour,
                {
                  color:
                    timeType === null ? '#838799' : AppStyles.color.textColor,
                },
              ]}>
              {timeType === null ? 'Hour' : timeType}
            </Text>
            <Feather name={'chevron-down'} size={18} color={'#6B6F80'} />
          </TouchableOpacity>

          <RBSheet
            ref={refRBSheet}
            closeOnDragDown={true}
            closeOnPressMask={true}
            // closeOnPressBack={false}
            customStyles={{
              wrapper: {
                // backgroundColor: "transparent"
              },
              container: {
                height: '30%',

                // height: '85%',
                width: '100%',
                borderTopLeftRadius: 15,
                borderTopRightRadius: 15,
                borderWidth: 1,
                borderColor: AppStyles.color.greyoutline,
              },
              draggableIcon: {
                backgroundColor: '#9EA2B3',
                width: '11%',
                height: '7%',
              },
            }}>
            <View style={{flex: 1, marginTop: verticalScale(-10)}}>
              <Text style={styles.selectType}>Select Type</Text>
              <TouchableOpacity
                style={[
                  styles.time,
                  {
                    borderColor:
                      timeType !== 'Minutes'
                        ? AppStyles.color.greyoutline
                        : AppStyles.color.bluePrimary,
                    backgroundColor:
                      timeType !== 'Minutes'
                        ? 'white'
                        : AppStyles.color.bluePrimary3,
                  },
                ]}
                onPress={minuteSelect}>
                <Text style={styles.minute}>Minutes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.time,
                  {
                    borderColor:
                      timeType !== 'Hours'
                        ? AppStyles.color.greyoutline
                        : AppStyles.color.bluePrimary,
                    backgroundColor:
                      timeType !== 'Hours'
                        ? 'white'
                        : AppStyles.color.bluePrimary3,
                  },
                ]}
                onPress={hourSelect}>
                <Text style={styles.minute}>Hours</Text>
              </TouchableOpacity>
            </View>
          </RBSheet>
        </View>
      ) : null}
    </View>
  );
};

export default SwitchSms;

const styles = StyleSheet.create({
  switchView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(4),
  },
  title: {
    color: '#191919',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  para: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#6B6F80',
  },
  timeView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(5),
  },

  inputView: {
    backgroundColor: '#F6F7F9',
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRadius: 5,

    width: '48%',
    paddingVertical: verticalScale(5),
  },
  input: {
    padding: 0,
    // paddingVertical: verticalScale(3),
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    paddingHorizontal: scale(5),
    color: AppStyles.color.textColor,
  },
  dropdownView: {
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '48%',
    paddingVertical: verticalScale(3.8),
    backgroundColor: '#F6F7F9',
    borderColor: AppStyles.color.greyoutline,
    borderRadius: 5,
    paddingHorizontal: scale(5),
  },

  button: {
    backgroundColor: '#F6F7F9',
    paddingHorizontal: scale(5),
    paddingVertical: verticalScale(6.9),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
  },
  hour: {
    color: '#838799',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  selectType: {
    textAlign: 'center',
    fontSize: AppStyles.fontSize.HSmall,
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.bold,
  },
  time: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginVertical: verticalScale(7),
    marginHorizontal: scale(10),
    borderRadius: moderateScale(5),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(10),
  },
  minute: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
});
