import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import CustomButton from '../../../components/Button';
import {windowWidth} from '../../../utils/Dimensions';

const RenderAlert = ({
  rbFunc,
  refRBSheet,
  rbText,
  rbTitle,
  name = '',
  success,
}) => {
  return (
    <View style={{flex: 1}}>
      <View
        style={[
          {
            backgroundColor: AppStyles.color.white,
            alignItems: 'center',
            width: widthPercentageToDP(100),
            alignSelf: 'baseline',
          },
        ]}>
        <View
          style={{
            alignItems: 'center',
            borderRadius: moderateScale(48 / 2),
            backgroundColor:
              rbTitle === 'Delete Patient'
                ? AppStyles.color.inputBgDanger
                : AppStyles.color.bluePrimary3,
            width: moderateScale(48),
            height: moderateScale(48),
            justifyContent: 'center',
            marginVertical: moderateScale(5),
          }}>
          {rbTitle === 'Delete Patient' ? (
            <MaterialCommunityIcons
              name={'trash-can-outline'}
              size={moderateScale(24)}
              color={AppStyles.color.danger}
            />
          ) : (
            <MaterialCommunityIcons
              name={'calendar-outline'}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          )}
        </View>
        <Text
          style={[
            styles.H2,
            {
              paddingLeft: 0,
              fontSize: AppStyles.fontSize.HSmall,
              fontFamily: AppStyles.fontTypes.bold,
            },
          ]}>
          {rbTitle}
        </Text>
        <Text
          style={[
            styles.textSmall,
            {
              fontSize: AppStyles.fontSize.normalSmall,
              paddingHorizontal: AppStyles.globalPads.all,
              paddingTop: moderateScale(10),
              paddingBottom: moderateScale(15),
              color: AppStyles.color.placeholder,
              alignItems: 'flex-start',
              lineHeight: moderateScale(20),
            },
          ]}>
          {rbText}
        </Text>
      </View>

      <View style={[styles.buttonView, {gap: 10}]}>
        <CustomButton
          Width={windowWidth * 0.42}
          borderColor={AppStyles.color.greyoutline}
          align={'center'}
          color={AppStyles.color.white}
          onPress={() => {
            refRBSheet.current.close();
          }}
          title={'Cancel'}
        />
        <CustomButton
          Width={windowWidth * 0.42}
          align={'center'}
          title={'Confirm'}
          onPress={() => {
            refRBSheet.current.close();
            if (rbFunc) {
              rbFunc();
            }
            if (rbTitle === 'Delete Patient') {
              setTimeout(() => {
                success();
              }, 200);
            }
          }}
        />
      </View>
    </View>
  );
};

export default RenderAlert;

const styless = StyleSheet.create({});
