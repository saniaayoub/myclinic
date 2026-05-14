import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

const GenderComp = ({onPress, gender}) => {
  const [items, setItems] = useState([
    {
      label: 'Male',
      value: 'male',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
    {
      label: 'Female',
      value: 'female',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
    {
      label: 'Rather not say',
      value: 'other',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
  ]);

  return (
    <ScrollView contentContainerStyle={{paddingBottom: moderateScale(30)}}>
      <Text style={[styles.t1, styless.heading, {paddingLeft: 0}]}>Gender</Text>
      {items?.map((item, index) => {
        return (
          <TouchableOpacity
            key={index}
            style={[
              styless.stateWrapper,
              gender === item?.label && styless.focus,
            ]}
            onPress={() => onPress(item)}>
            {item?.value === 'other' ? (
              <Entypo
                name={'cross'}
                size={moderateScale(24)}
                color={
                  gender === item?.label
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder
                }
              />
            ) : (
              <MaterialCommunityIcons
                name={item?.value === 'male' ? 'gender-male' : 'gender-female'}
                size={moderateScale(24)}
                color={
                  gender === item?.label
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder
                }
              />
            )}

            <Text style={styless.stateName}>{item?.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default GenderComp;

const styless = StyleSheet.create({
  headerStyle: {
    height: moderateScale(150),
    marginTop: moderateScale(-50),
  },
  cancel: {
    marginTop: moderateScale(-20),
    marginRight: moderateScale(-10),
    alignSelf: 'flex-end',
  },
  option: {
    width: '100%',
    marginVertical: moderateScale(10),
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    backgroundColor: AppStyles.color.bluePrimary3,
    borderRadius: moderateScale(10),
    padding: moderateScale(30),
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: moderateScale(300),
    height: Platform.OS === 'android' ? moderateScale(550) : moderateScale(500),
  },
  view: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: 'red',
    width: moderateScale(90),
  },
  pickerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  txt: {
    fontFamily: 'NotoSans-Regular',
    fontWeight: '400',
    fontSize: AppStyles.fontSize.normalSmall,
    paddingLeft: moderateScale(15),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '95%',
  },
  half: {width: '45%', marginLeft: -moderateScale(60)},
  calBtns: {
    alignSelf: 'flex-end',
    marginTop: heightPercentageToDP(-5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginHorizontal: widthPercentageToDP(10),
  },
  btn: {
    color: '#2960EC',
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  iosCalendar: {
    height: heightPercentageToDP('50%'),
    marginTop: heightPercentageToDP(2),
    marginHorizontal: widthPercentageToDP(1),
    borderRadius: moderateScale(15),
    width: widthPercentageToDP('90%'),
  },
  calendar: {
    height: moderateScale(400),
    borderRadius: moderateScale(15),
    width: widthPercentageToDP('90%'),
    alignSelf: 'center',
  },
  theme: {
    calendarBackground: AppStyles.color.bluePrimary3,
    selectedDayBackgroundColor: AppStyles.color.bluePrimary,
    arrowColor: AppStyles.color.bluePrimary,
  },

  feeCard: {
    minHeight: heightPercentageToDP(20),
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRadius: AppStyles.borderRadius.main,
    margin: AppStyles.globalPads.all,
  },
  addCards: {
    minHeight: heightPercentageToDP(7),
    margin: AppStyles.globalPads.all,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    alignItems: 'center',
    padding: 12,
  },
  input: {
    width: '90%',
    alignSelf: 'center',
    marginTop: heightPercentageToDP(2),
  },
  dateInput: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: heightPercentageToDP(1.5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: moderateScale(15),
  },

  stateWrapper: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: verticalScale(7),
    marginHorizontal: moderateScale(20),
    borderRadius: moderateScale(8),
    padding: moderateScale(15),
  },
  stateName: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    textAlign: 'center',
    marginLeft: moderateScale(20),
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '50%',
  },
  focus: {
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,
    backgroundColor: AppStyles.color.bluePrimary3,
  },
  back: {
    borderWidth: 1,
    marginHorizontal: scale(10),
    marginVertical: verticalScale(10),
    borderColor: AppStyles.color.bluePrimary,
    borderRadius: moderateScale(25),
    paddingLeft: scale(10),
    flexDirection: 'row',
    alignItems: 'center',
  },
  heading: {
    fontSize: AppStyles.fontSize.HSmall,
    marginVertical: moderateScale(10),
    alignSelf: 'center',
  },
});
