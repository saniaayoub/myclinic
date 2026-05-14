import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {moderateScale} from 'react-native-size-matters';
import styles from '../../../../GlobalStyles';
import BlueStethoscope from '../../../../assets/images/blue-stethoscope.svg';
import RightCheveron from '../../../../assets/images/chevron-right.svg';
import Plus from '../../../../assets/images/plus.svg';
import {AppStyles} from '../../../../AppStyles';
import AddFees from '../AddFees';

const Services = ({
  selectedFee,
  unSelectedFee,
  selectFeeHandler,
  unselectFeeHandler,
}) => {
  const [press, setPress] = useState(false);

  const testArr = [
    {
      description: 't',
      amount: 0,
    },
    {
      description: 'test',
      amount: 0,
    },
    {
      description: 'test',
      amount: 0,
    },
    {
      description: 'test',
      amount: 10,
    },
    {
      description: 'test',
      amount: 10,
    },
    {
      description: 'test',
      amount: 10,
    },
  ];

  return (
    <View style={classes.commoncard}>
      <View style={classes.topWrapper}>
        <View style={classes.roundedWrapper}>
          <View style={classes.rounded}>
            <BlueStethoscope />
          </View>
          <View>
            <Text style={classes.textStyle}>Service(s)</Text>
          </View>
        </View>
        <Pressable onPress={() => setPress(prev => !prev)}>
          <View>
            <RightCheveron
              style={{transform: [{rotate: press ? '90deg' : '0deg'}]}}
            />
          </View>
        </Pressable>
      </View>
      <View
        style={{
          height: press ? 0 : 'auto',
          overflow: 'hidden',
        }}>
        <View style={classes.availedServices}>
          <AddFees
            billItemsList={selectedFee}
            isEditable={true}
            handler={unselectFeeHandler}
          />
        </View>
        <View style={classes.tagsWrapper}>
          <View style={classes.action}>
            <View>
              <Text style={classes.textStyle}>Include More</Text>
            </View>
            <View style={classes.createBtn}>
              <Plus />
              <Text
                // onPress={}
                style={[
                  classes.textStyle,
                  {color: AppStyles.color.bluePrimary},
                ]}>
                Create New
              </Text>
            </View>
          </View>
        </View>
        <View style={classes.availedServices}>
          <AddFees
            billItemsList={unSelectedFee}
            isMore={true}
            isEditable={true}
            handler={selectFeeHandler}
          />
        </View>
      </View>
    </View>
  );
};

export default Services;

const classes = StyleSheet.create({
  commoncard: {
    padding: moderateScale(16),
    borderColor: '#DCDEE6',
    borderWidth: 1,
    borderRadius: moderateScale(8),
    marginTop: moderateScale(16),
    marginHorizontal: moderateScale(15),
  },
  availedServices: {
    marginTop: moderateScale(5),
    marginLeft: moderateScale(-3),
  },
  action: {
    marginTop: moderateScale(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  textStyle: {
    fontFamily: AppStyles?.fontTypes?.semiBold,
    fontWeight: AppStyles?.fontWeights?.sixHundered,
    fontSize: moderateScale(16),
    lineHeight: moderateScale(24),
    color: AppStyles?.color?.textColor,
  },

  description: {
    color: AppStyles.color.placeholder,
    lineHeight: 24,
    fontSize: 16,
    fontWeight: '400',
  },
  phoneNumber: {
    fontSize: AppStyles.fontSize.normal,
    fontWeight: AppStyles?.fontWeights?.sixHundered,
    color: AppStyles?.color?.textColor,
    lineHeight: 24,
  },
  infoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  left: {
    width: '55%',
  },
  rightSide: {
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: 'red',
  },
  textCenter: {
    textAlign: 'center',
    borderColor: 'red',
    borderWidth: 1,
  },
  moneyDescriptionStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'right',
  },
  rounded: {
    borderRadius: 999,
    width: moderateScale(48),
    height: moderateScale(48),
    backgroundColor: '#E8EEFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(12),
  },
  roundedWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  topWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  tagsWrapper: {
    // flexDirection: 'row',
    // overflow: 'hidden',
  },
  tag: {
    width: 100,
    borderWidth: 1,
    borderColor: 'red',
  },
  services: {
    marginTop: moderateScale(20),
    flexDirection: 'row',
    borderColor: 'red',
    borderWidth: 2,
  },
  holdActions: {
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(20),
  },
  feeTag: {
    marginRight: moderateScale(8),
    marginTop: moderateScale(8),
    backgroundColor: '#fff',
    borderColor: AppStyles?.color?.greyoutline,
    borderWidth: 1,
    borderRadius: moderateScale(40),
    textAlign: 'center',
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(6),
  },
  subBlueHeading: {
    color: AppStyles.color?.bluePrimary,
    fontWeight: AppStyles?.fontWeights?.sixHundered,
    lineHeight: moderateScale(24),
    fontFamily: AppStyles?.fontTypes?.regular,
    fontSize: AppStyles?.fontSize?.normal,
  },

  smallHeading: {
    color: AppStyles?.color?.greyoutline,
    fontFamily: AppStyles?.fontTypes?.regular,
    fontWeight: AppStyles?.fontWeights?.sixHundered,
    lineHeight: moderateScale(16),
    fontSize: moderateScale(12),
  },
});
