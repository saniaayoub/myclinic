import {StyleSheet, Text, View, Switch, Image} from 'react-native';
import React from 'react';
import Icon from './Icon';
import Feather from 'react-native-vector-icons/Feather';
import {AppStyles} from '../../../AppStyles';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import SwitchSms from './SwitchSms';
const Features = ({
  initialPatient,
  arrowName,
  onPress,
  nodesc,
  switchValue,
  onValueChangeSwitch,
  toggle,
  thumbColor,
  iconName,
  IconType,
  mainTitle,
  subTitle,
  drugValue,
  sugarValue,
  longtermValue,
  procedureValue,
  disabilityValue,
  medicationValue,
  bloodValue,
  heartValue,
  temperatureValue,
  sp02Value,
  onValueChangeDrug,
  onValueChangeLong,
  onValueChangeProcedure,
  onValueChangeDisability,
  onValueChangeMedication,
  onValueChangeBlood,
  onValueChangeHeart,
  onValueChangeTemperature,
  onValueChangeSP02,
  image,
  onValueChangeSugar,
  mainViewStyle,
  size,
  color,
  titleStyle,
}) => {
  return (
    <View style={[styles.mymainView, mainViewStyle]}>
      <View style={styles.mainView}>
        <View style={styles.firstView}>
          {image ? (
            <View>
              <Image
                source={image}
                style={{
                  height: verticalScale(18),
                  width: scale(18),
                  resizeMode: 'contain',
                }}
              />
            </View>
          ) : (
            <View>
              <Icon
                iconName={iconName}
                IconType={IconType ? IconType : 'MaterialCommunityIcons'}
              />
            </View>
          )}

          <View style={styles.secondView}>
            <Text style={[styles.firstText, titleStyle]}>{mainTitle} </Text>
            {nodesc ? null : <Text style={styles.secondText}>{subTitle} </Text>}
          </View>
        </View>

        <View>
          {toggle ? (
            <Switch
              trackColor={{false: '#9EA2B3', true: '#C1D2FE'}}
              thumbColor={thumbColor}
              ios_backgroundColor="#3e3e3e"
              onValueChange={onValueChangeSwitch}
              value={switchValue}
            />
          ) : (
            <Feather
              name={arrowName ? arrowName : 'plus'}
              size={size ? size : 20}
              color={color ? color : '#6B6F80'}
              onPress={onPress}
            />
          )}
        </View>
      </View>

      {initialPatient ? (
        // Medical Information //
        <View>
          <View style={styles.initialView}>
            <Text style={styles.firstText}>Medical Information</Text>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'Drug Allergies'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={drugValue}
                onValueChange={onValueChangeDrug}
              />
            </View>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'Long-Term conditions'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={longtermValue}
                onValueChange={onValueChangeLong}
              />
            </View>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'Previous procedures'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={procedureValue}
                onValueChange={onValueChangeProcedure}
              />
            </View>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'Disability'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={disabilityValue}
                onValueChange={onValueChangeDisability}
              />
            </View>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'Previous medication'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={medicationValue}
                onValueChange={onValueChangeMedication}
              />
            </View>

            <View
              style={{
                borderTopWidth: 1,
                borderColor: AppStyles.color.greyoutline,
                marginVertical: verticalScale(10),
              }}></View>
          </View>

          {/* VITAL */}

          <View>
            <Text style={styles.firstText}>Vital</Text>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'Blood Pressure'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={bloodValue}
                onValueChange={onValueChangeBlood}
              />
            </View>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'Heart rate'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={heartValue}
                onValueChange={onValueChangeHeart}
              />
            </View>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'Temperature'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={temperatureValue}
                onValueChange={onValueChangeTemperature}
              />
            </View>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'SPO2'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={sp02Value}
                onValueChange={onValueChangeSP02}
              />
            </View>

            <View style={{marginBottom: verticalScale(3)}}>
              <SwitchSms
                title={'Sugar level'}
                titleStyle={{
                  color: '#3E414C',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}
                myMessage={'no'}
                value={sugarValue}
                onValueChange={onValueChangeSugar}
              />
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
};

export default Features;

const styles = StyleSheet.create({
  mymainView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    marginVertical: verticalScale(7),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(10),
  },
  mainView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // borderWidth: 1,
    // borderColor: AppStyles.color.greyoutline,
    // marginHorizontal: scale(10),
    // marginVertical: verticalScale(7),
    // paddingHorizontal: scale(10),
    // paddingVertical: verticalScale(10),
    // borderRadius: moderateScale(10)
  },

  firstView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '75%',
  },
  secondView: {
    marginHorizontal: scale(10),
  },

  firstText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },

  secondText: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#6B6F80',
  },

  initialView: {
    marginTop: verticalScale(10),
  },
});
