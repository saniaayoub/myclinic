import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import styles from '../../../GlobalStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {heightPercentageToDP} from 'react-native-responsive-screen';

const Swiper = ({data, editHandler, deleteHandler}) => {
  return (
    <View style={styless.rowBack}>
      <TouchableOpacity
        onPress={() => {
          editHandler(data?.item);
        }}
        style={{
          backgroundColor: AppStyles.color.bluePrimary,
          width: windowWidth * 0.5,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <MaterialCommunityIcons
              name="pencil-outline"
              size={moderateScale(15)}
              color={AppStyles.color.white}
            />
            <Text
              style={[
                styles.textSmall,
                {
                  fontFamily: 'NotoSans-Bold',
                  fontSize: AppStyles.fontSize.normalSmall,
                  color: AppStyles.color.white,
                  marginLeft: moderateScale(5),
                },
              ]}>
              Edit
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          deleteHandler(data?.item);
        }}
        style={{
          backgroundColor: AppStyles.color.danger,
          //   height: windowHeight * 0.2,
          width: windowWidth * 0.5,
          alignItems: 'center',
          justifyContent: 'center',
          // marginRight: moderateScale(10),
        }}>
        <View onPress={() => {}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={moderateScale(15)}
              color={AppStyles.color.white}
            />
            <Text
              style={[
                styles.textSmall,
                {
                  fontFamily: 'NotoSans-Bold',
                  fontSize: AppStyles.fontSize.normalSmall,
                  color: AppStyles.color.white,
                  marginLeft: moderateScale(5),
                },
              ]}>
              Delete
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Swiper;

const styless = StyleSheet.create({
  rowBack: {
    flex: 1,
    // minHeight: heightPercentageToDP(5),
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
