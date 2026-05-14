import React, {useState, useEffect} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {windowHeight, windowWidth} from '../../utils/Dimensions';
import {Input, Layout} from '@ui-kitten/components';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {AppStyles} from '../../AppStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import styles from '../../GlobalStyles';
import {moderateScale} from 'react-native-size-matters';
const FormAni = ({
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
  ani,
  closePress,
  pencilPress,
  marL,
  mainFunc,
  ind,
  setCurIndex,
  ...rest
}) => {
  const [Ani, setAni] = useState(ani);
  const [focus, setFocus] = useState(false);
  const [old, setOld] = useState(labelValue);

  useEffect(() => {
    if (focus === true) {
      setOld(labelValue);
      setAni('saved');
      console.log(Ani, 'dfd');
    }

    if (focus === false) {
      setAni('Edit');
    }
  }, [focus]);

  const ShowAni = () => {
    return Ani === 'saved' ? (
      <TouchableOpacity
        disabled={labelValue === old}
        onPress={() => {
          mainFunc();
          setFocus(false);
        }}>
        <Text
          style={[
            {
              color: AppStyles.color.bluePrimary,
              marginHorizontal: wp(2),
              fontFamily: AppStyles.fontTypes.semiBold,
            },
          ]}>
          Save
        </Text>
      </TouchableOpacity>
    ) : Ani === 'Edit' ? (
      <TouchableOpacity
        style={{marginRight: 5}}
        onPress={() => {
          setFocus(true);
          setCurIndex(ind);
        }}>
        <MaterialCommunityIcons
          name="pencil-outline"
          size={moderateScale(25)}
          color={AppStyles.color.placeholder}
        />
      </TouchableOpacity>
    ) : null;
  };

  return (
    <Layout
      style={{
        padding: AppStyles.globalPads.all,
        paddingBottom: 0,
        width: width,
        paddingRight: padR,
        paddingLeft: padL,
        marginLeft: marL,
        paddingVertical: hp(2),
        paddingHorizontal: wp(2),
      }}>
      <View style={{flexDirection: 'row'}}>
        {label ? (
          <Text
            style={[
              styles.inputLabelStyle,
              // !error && labelValue
              //   ? {color: AppStyles.color.greenOutline}
              //   :
              labelValue && error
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
      </View>
      {Ani === 'Edit' ? (
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
          }}>
          <View
            style={[
              !labelValue && !focus
                ? styles.inputContainer
                : !labelValue && focus
                ? [
                    styles.focusContainer,
                    {width: Ani == 'Edit' ? '90%' : '100%'},
                  ]
                : labelValue && error
                ? [styles.errorCon, {width: Ani == 'Edit' ? '90%' : '100%'}]
                : !error && labelValue
                ? [
                    styles.inputContainer,
                    {width: Ani == 'Edit' ? '90%' : '100%'},
                  ]
                : null,
              {
                alignSelf: align,
                width: Ani == 'Edit' ? '85%' : '90%',
              },
            ]}>
            {iconType ? (
              <Image
                style={styles.imgInput}
                resizeMode="contain"
                source={iconType}></Image>
            ) : null}
            <Input
              onFocus={() => {
                console.log('heer');
                // setCurIndex(ind);
                setFocus(true);
              }}
              onBlur={() => {
                setFocus(false);
                setCurIndex(null);
              }}
              value={labelValue}
              // value={(keyboardType=='numeric')?`${labelValue.substring(0, 3)} ${labelValue.substring(
              //     3,
              //     6
              //   )} ${labelValue.substring(6, 10)}`.trim():labelValue}

              style={[
                styles.input,
                labelValue && error
                  ? [
                      styles.input,
                      {
                        backgroundColor: AppStyles.color.inputBgDanger,
                        width: width,
                      },
                    ]
                  : !labelValue && focus
                  ? {backgroundColor: AppStyles.color.bluetertiary}
                  : // : !error && labelValue
                    // ? {backgroundColor: AppStyles.color.greenSuccess}
                    [styles.input, {width: width}],
                {borderWidth: 0},
                // Ani === 'Edit' && labelValue && !error?{width:'80%'}:null
              ]}
              textStyle={{fontSize: AppStyles.fontSize.normalSmall}}
              disabled={disableFlag}
              numberOfLines={1}
              onChangeText={onChangeText}
              keyboardType={keyboardType}
              maxLength={max}
              placeholder={placeholderText}
              placeholderTextColor={AppStyles.color.placeholder}
              {...rest}
            />
            <ShowAni />

            {/* {error && <Text style={styles.errorText}>{error}</Text>} */}
          </View>
          <View
            style={{
              width: '15%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <TouchableOpacity onPress={closePress}>
              <MaterialCommunityIcons
                name={'close-circle-outline'}
                size={moderateScale(25)}
                color={AppStyles.color.bluePrimary}
              />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View
          style={{
            width: '97%',
            flexDirection: 'row',
            paddingRight: wp(1),
          }}>
          <View
            style={[
              !labelValue && !focus
                ? styles.inputContainer
                : !labelValue && focus
                ? [
                    styles.focusContainer,
                    {width: Ani == 'Edit' ? '90%' : '100%'},
                  ]
                : labelValue && error
                ? [styles.errorCon, {width: Ani == 'Edit' ? '90%' : '100%'}]
                : !error && labelValue
                ? [
                    styles.validatedContainer,
                    {width: Ani == 'Edit' ? '90%' : '100%'},
                  ]
                : null,
              {alignSelf: align, width: Ani == 'Edit' ? '85%' : '100%'},
            ]}>
            {iconType ? (
              <Image
                style={styles.imgInput}
                resizeMode="contain"
                source={iconType}></Image>
            ) : null}
            <Input
              onFocus={() => {
                console.log('current index', ind);
                setFocus(true);
                setCurIndex(ind);
              }}
              onBlur={() => {
                setFocus(false);
                setCurIndex(null);
              }}
              textStyle={{fontSize: AppStyles.fontSize.normalSmall}}
              value={labelValue}
              // value={(keyboardType=='numeric')?`${labelValue.substring(0, 3)} ${labelValue.substring(
              //     3,
              //     6
              //   )} ${labelValue.substring(6, 10)}`.trim():labelValue}
              style={[
                styles.input,
                labelValue && error
                  ? [
                      styles.input,
                      {
                        backgroundColor: AppStyles.color.inputBgDanger,
                        width: width,
                      },
                    ]
                  : !labelValue && focus
                  ? {backgroundColor: AppStyles.color.bluetertiary}
                  : !error && labelValue
                  ? {backgroundColor: AppStyles.color.greenSuccess}
                  : [styles.input, {width: width}],
                {borderWidth: 0},
                // Ani === 'Edit' && labelValue && !error?{width:'80%'}:null
              ]}
              disabled={disableFlag}
              numberOfLines={1}
              onChangeText={onChangeText}
              keyboardType={keyboardType}
              maxLength={max}
              placeholder={placeholderText}
              placeholderTextColor={AppStyles.color.placeholder}
              {...rest}
            />
            <ShowAni />

            {/* {error && <Text style={styles.errorText}>{error}</Text>} */}
          </View>
          {Ani == 'Edit' ? (
            <View
              style={{
                width: '15%',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <TouchableOpacity onPress={closePress}>
                <MaterialCommunityIcons
                  name={'close-circle-outline'}
                  size={moderateScale(24)}
                  color={AppStyles.color.bluePrimary}
                />
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      )}
      {/* {
        Ani === 'Edit'?
        <TouchableOpacity>
            <MaterialCommunityIcons name={'close-circle-outline'} size={25} color={AppStyles.color.bluePrimary}/>
        </TouchableOpacity>
        :null
      } */}
      {error && labelValue ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </Layout>
  );
};

export default FormAni;
