import React, {useRef, useState, useEffect} from 'react';
import {
  StyleSheet,
  Modal,
  TouchableOpacity,
  Text,
  View,
  ScrollView,
  Image,
  TextInput,
} from 'react-native';
import PhoneInput from 'react-native-phone-input';
import {AppStyles} from '../../AppStyles';
import {Input} from '@ui-kitten/components';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from '../../GlobalStyles';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import RBSheet from 'react-native-raw-bottom-sheet';
import Error from '../../assets/images/Error.svg';
import Ionicons from 'react-native-vector-icons/Ionicons';

const keys = [232, 233, 234, 235, 236, 238, 239, 240, 241, 242];

const PhoneNumInput = ({
  value,
  labelValue,
  keyboardType,
  placeholderText,
  onChangeText,
  touched,
  iconType,
  max,
  error,
  align,
  padR,
  padL,
  label,
  required,
  width,
  disableFlag,
  rightIcon,
  deleteFunc,
  setValue,
  readOnly,
  initialValue,
  setPhError,
  phError,
  ...rest
}) => {
  // console.log(labelValue, initialValue, 'check');
  const phonenum = useRef();
  const countryRBSheet = useRef();

  const [isValid, setIsValid] = useState(initialValue ? true : false);
  const [error1, setError1] = useState(error);
  const [focus, setFocus] = useState(error);
  const [countryData, setCountryData] = useState([]);
  const [focusNum, setFocusNum] = useState(false);

  useEffect(() => {
    // console.log(phonenum.current.getPickerData());

    let data = phonenum.current.getPickerData();
    setCountryData(data);
  }, []);

  useEffect(() => {
    // console.log(phonenum.current.getValue());
    if (initialValue == '+92' || !labelValue) {
      setFocus(false);
      phonenum.current.setValue('+92');
    }
  }, [initialValue]);

  // useEffect(() => {
  //   if (!labelValue) {
  //     phonenum.current.setValue('+92');
  //     setFocus(0);
  //   }
  // }, [labelValue]);

  useEffect(() => {
    if (phonenum?.current?.getValue() === '+92') {
      setFocus(false);
      setError1(null);
      // setPhError('');
    }
  }, [phonenum?.current?.getValue()]);

  const onSearch = text => {
    if (!text) {
      let data = phonenum.current.getPickerData();
      setCountryData(data);
    } else {
      const results = phonenum?.current?.getPickerData()?.filter(item => {
        // Filter based on name and age
        return (
          item?.label?.toLowerCase()?.includes(text?.toLowerCase()) ||
          item?.dialCode?.includes(text)
        );
      });
      // console.log(results);
      setCountryData(results);
    }
  };
  // useEffect(() => {
  //   setError1(phError);
  // }, [phError]);

  return (
    <TouchableOpacity
      disabled={disableFlag}
      onPress={() => {
        setFocus(true);
        phonenum.current.focus();
      }}
      onPressOut={() => {
        phonenum.current.blur();
      }}
      style={{
        padding: AppStyles.globalPads.all,
        paddingBottom: 0,
        width: width,
        paddingRight: padR,
        paddingLeft: padL,
      }}>
      <TouchableOpacity
        disabled={disableFlag}
        onPress={() => {
          setFocus(true);
          phonenum.current.focus();
        }}
        style={{flexDirection: 'row', marginBottom: moderateScale(5)}}>
        {label ? (
          <Text
            style={[
              styles.inputLabelStyle,
              phonenum?.current?.isValidNumber() && labelValue
                ? {color: AppStyles.color.greenOutline}
                : labelValue && error1
                ? {color: AppStyles.color.danger}
                : !labelValue && focus
                ? {color: AppStyles.color.bluePrimary}
                : null,
            ]}>
            {label}
          </Text>
        ) : null}
        <Text style={[styles.inputLabelStyle, {color: AppStyles.color.danger}]}>
          {' '}
          {required ? '*' : null}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        disabled={disableFlag}
        onPress={() => {
          setFocus(true);
          phonenum.current.focus();
        }}
        style={[
          !labelValue && !focus
            ? styles.inputContainer
            : !labelValue && focus
            ? [styles.focusContainer]
            : !error1 && labelValue !== '+92'
            ? styles.validatedContainer
            : labelValue !== '+92' && !phonenum?.current?.isValidNumber()
            ? styles.errorCon
            : styles.inputContainer,
          {alignSelf: align},
        ]}>
        <PhoneInput
          initialCountry={'pk'}
          textProps={{
            height: '50%',
            placeholder: 'Enter Phone Number',
            placeholderTextColor: AppStyles.color.textColor,
            fontSize: AppStyles.fontSize.normalSmall,
            color: disableFlag
              ? AppStyles.color.greyoutline
              : AppStyles.color.textColor,
          }}
          style={[
            styles.input,
            labelValue && error
              ? {backgroundColor: AppStyles.color.inputBgDanger}
              : !labelValue && focus
              ? {backgroundColor: AppStyles.color.bluetertiary, width: width}
              : !error1 && labelValue
              ? {backgroundColor: AppStyles.color.greenSuccess}
              : [styles.input],
            {
              backgroundColor: 'transparent',
              marginHorizontal: moderateScale(10),
              width: 300,
              color: AppStyles.color.textColor,
            },
          ]}
          flagStyle={{height: moderateScale(15), width: moderateScale(25)}}
          disabled={disableFlag}
          initialValue={initialValue}
          onPressFlag={() => {
            countryRBSheet.current.open();
          }}
          autoFormat={true}
          pickerBackgroundColor={'#CCCCCC'}
          // textStyle={[s.inputStyle]}
          isValidNumber={e => console.log(e, 'here')}
          ref={phonenum}
          onChangePhoneNumber={phNumber => {
            if (phonenum.current.isValidNumber()) {
              setIsValid(true);
              setError1(null);
              setPhError ? setPhError('') : null;
            } else {
              setIsValid(false);
              setError1('Invalid Cell Number');
              setPhError ? setPhError('Invalid Cell Number') : null;
            }
            onChangeText(phNumber);
          }}
          // onPressFlag={showBS}
        />
        {/* <TextInput
          onFocus={() => {
            handleFocus();
            console.log('heeeee');
            phonenum.current.onFocus();
          }}
          onBlur={() => {
            handleBlur();
            phonenum.current.onBlur();
          }}
        /> */}
        {/* {phonenum?.current && (
         
        )} */}
        {deleteFunc && phonenum?.current?.getValue() !== '+92' ? (
          <View style={style.delete}>
            <TouchableOpacity onPress={deleteFunc}>
              <MaterialCommunityIcons
                name={'close-circle-outline'}
                size={moderateScale(24)}
                color={AppStyles.color.bluePrimary}
              />
            </TouchableOpacity>
          </View>
        ) : null}
      </TouchableOpacity>
      {(!isValid && labelValue) || error1 ? (
        error1 ? (
          <Text style={styles.errorText}>{error1}</Text>
        ) : null
      ) : phError && !labelValue ? (
        <Text style={styles.errorText}>{phError}</Text>
      ) : null}
      {/* {phError && !labelValue ? (
        <Text style={styles.errorText}>{phError}</Text>
      ) : null} */}

      {/*  =========== Country Picker ============= */}
      <RBSheet
        ref={countryRBSheet}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        onClose={() => {
          setCountryData(phonenum.current.getPickerData());
          setFocusNum(false);
        }}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: style.container,
        }}>
        <Text style={[styles.t1, style.heading]}>Country</Text>
        <View
          style={[
            style.back,
            {
              borderColor: focusNum
                ? AppStyles.color.bluePrimary
                : AppStyles.color.greyoutline,
            },
            Platform.OS === 'ios' ? {padding: moderateScale(15)} : 0,
          ]}>
          <Ionicons
            name="search"
            size={moderateScale(18)}
            color={
              focusNum
                ? AppStyles.color.bluePrimary
                : AppStyles.color.greyoutline
            }
          />
          <TextInput
            onFocus={() => setFocusNum(true)}
            onBlur={() => setFocusNum(false)}
            onChangeText={onSearch}
            placeholder="Search"
            placeholderTextColor={AppStyles.color.darkColor}
            style={{paddingLeft: scale(10), width: '90%'}}
          />
        </View>

        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          contentContainerStyle={{paddingBottom: verticalScale(30)}}>
          {countryData?.map((item, index) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  phonenum.current.setValue(item?.dialCode);
                  countryRBSheet.current.close();
                  setCountryData(phonenum.current.getPickerData());
                  setFocusNum(false);
                }}
                key={index}
                style={[style.stateWrapper]}>
                <View style={style.round}>
                  {!keys.includes(item?.key) ? (
                    <Image
                      source={item?.image}
                      style={{borderWidth: 1, width: '100%', height: '100%'}}
                      resizeMode="cover"
                    />
                  ) : (
                    <Error width={'100%'} height={'100%'} />
                  )}
                </View>
                <View style={style.row}>
                  <Text style={[style.stateName, style.left]}>
                    {item?.label}
                  </Text>
                  <Text style={[style.stateName, style.right]}>
                    {item?.dialCode}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </RBSheet>
    </TouchableOpacity>
  );
};

export default PhoneNumInput;

// const PhoneNumInput = () => {
//   const phonenum = useRef();
//   return (
//     <View style={[s.input, s.inputContainerStyle]}>
//       <PhoneInput
//         initialCountry={'pk'}
//         textProps={{
//           placeholder: 'Enter Phone Number',
//           placeholderTextColor: AppStyles.color.textColor,
//         }}
//         autoFormat={true}
//         pickerBackgroundColor={'#CCCCCC'}
//         textStyle={[s.inputStyle]}
//         isValidNumber={e => console.log(e, 'here')}
//         ref={phonenum}
//         onChangePhoneNumber={phNumber => {
//           // setPhone(phonenum.current.getValue());
//           // if (phonenum.current.isValidNumber()) {
//           //   setIsPhoneValid(true);
//           // } else {
//           //   setIsPhoneValid(false);
//           // }
//         }}
//       />
//     </View>
//   );
// };

// export default PhoneNumInput;

const style = StyleSheet.create({
  delete: {
    width: '15%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '80%',
    // backgroundColor,
  },
  round: {
    // borderWidth: 1,
    width: moderateScale(30),
    borderRadius: moderateScale(30 / 2),
    height: moderateScale(30),
    overflow: 'hidden',
  },
  stateWrapper: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: moderateScale(7),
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
    marginHorizontal: moderateScale(15),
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
  right: {
    width: '20%',
    alignSelf: 'flex-start',
    textAlign: 'right',
  },
  left: {
    width: '75%',
    alignSelf: 'flex-start',
    textAlign: 'left',
  },
});
