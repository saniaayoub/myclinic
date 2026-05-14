import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';

import {AppStyles} from '../../AppStyles';
import CustomButton from '../Button';
import styles from '../../GlobalStyles';
import {moderateScale} from 'react-native-size-matters';
import {windowWidth} from '../../utils/Dimensions';

export const PopUp = data => {
  return (
    <View style={{paddingBottom: moderateScale(20)}}>
      <View
        style={[
          styles.notiView,
          {
            marginTop: moderateScale(0),
            marginBottom: moderateScale(20),
          },
        ]}>
        <View
          style={[
            styles.notiIcon,
            {
              backgroundColor:
                data?.icon === 'check-outline'
                  ? AppStyles.color.greenSuccess
                  : AppStyles.color.bluePrimary3,
            },
          ]}>
          {data?.icon === 'users' ? (
            <Feather
              name={data?.icon}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          ) : (
            <MaterialCommunityIcons
              name={data?.icon}
              size={moderateScale(24)}
              color={
                data?.icon === 'check-outline'
                  ? AppStyles.color.greenPaidBorder
                  : AppStyles.color.bluePrimary
              }
            />
          )}
        </View>
        <Text style={[styles.H2, styles.heading]}>{data?.title}</Text>
        <Text style={[styles.textSmall, styles.notiText, {paddingBottom: 0}]}>
          {data?.description}
        </Text>
      </View>
      {
        // data?.title === 'Error' ||
        // data?.title === 'Success' ||
        // data?.description === 'Your session has started.'
        data?.btnText === 'Okay' ? (
          <View style={[styles.buttonView]}>
            <CustomButton
              // MarginL={AppStyles.globalPads.all}
              Width={windowWidth * 0.9}
              align={'center'}
              title={data?.btnText}
              onPress={() => {
                data?.function();
              }}
              fontSize={AppStyles.fontSize.normalSmall}
            />
          </View>
        ) : (
          <View style={styles.buttonView}>
            <CustomButton
              borderColor={AppStyles.color.greyoutline}
              textColor={AppStyles.color.bluePrimary}
              color={AppStyles.color.white}
              Width={windowWidth * 0.42}
              align={'center'}
              leftIcon={data?.btnText1 == 'Call' ? 'phone-outline' : null}
              leftIconColor={
                data?.btnText1 == 'Call' ? AppStyles.color.bluePrimary : null
              }
              title={data?.btnText1 ?? 'Cancel'}
              onPress={() => {
                data?.function1
                  ? data?.function1()
                  : data?.refRBSheet?.current.close();
              }}
              fontSize={AppStyles.fontSize.normalSmall}
            />
            <CustomButton
              MarginL={AppStyles.globalPads.all}
              Width={windowWidth * 0.42}
              align={'center'}
              title={data?.btnText ? data?.btnText : 'Confirm'}
              onPress={() => {
                data?.function();
              }}
              leftIcon={data?.btnText == 'SMS' ? 'email-outline' : null}
              fontSize={AppStyles.fontSize.normalSmall}
            />
          </View>
        )
      }
    </View>
  );
};
