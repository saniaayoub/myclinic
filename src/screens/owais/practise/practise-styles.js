import React from 'react';
import {Platform, StyleSheet} from 'react-native';
import {windowWidth, windowHeight} from '../../../utils/Dimensions';
import {AppStyles} from '../../../AppStyles';
import {moderateScale} from 'react-native-size-matters';
import {block} from 'react-native-reanimated';

const styles = StyleSheet.create({
  img: {
    width: windowWidth * 0.8,
    height: windowHeight * 0.07,
  },
  'main-page': {
    width: 'auto',
    height: moderateScale(50),
  },
  'action-box': {
    display: 'flex',
    padding: 24,
    justifyContent: 'center',
    background: '#fff',
  },
  roundedbtn: {
    height: 40,
    width: 40,
    backgroundColor: '#E8EEFF',
  },
  heading: {
    fontSize: 24,
  },
  description: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
  },
  wrapper: {
    marginTop: 20,
    display: 'flex',
    flexDirection: 'row',
    height: 5,
    padding: 40,
    gap: 4,
  },
  socket: {
    height: 200,
    width: 200,
    flex: 1,
    backgroundColor: '#ffff',
  },
  //owais
  subBlueHeading: {
    color: AppStyles.color?.bluePrimary,
    fontWeight: '600',
    lineHeight: moderateScale(24),
    fontFamily: AppStyles?.fontTypes?.regular,
    fontSize: AppStyles?.fontSize?.normal,
  },
  mediumBlack: {
    color: AppStyles.color?.textColor,
    lineHeight: moderateScale(24),
    fontFamily: AppStyles?.fontTypes?.semiBold,
    fontSize: AppStyles?.fontSize?.HSmall,
  },
  smallHeading: {
    color: AppStyles?.color?.greyoutline,
    fontFamily: AppStyles?.fontTypes?.regular,
    fontWeight: '600',
    lineHeight: moderateScale(16),
    fontSize: moderateScale(12),
  },
  simpleBoldText: {
    color: AppStyles?.color?.textColor,
    fontFamily: AppStyles?.fontTypes?.regular,
    fontWeight: '400',
    fontSize: moderateScale(10),
    lineHeight: moderateScale(16),
  },
});

export default styles;
