import {Layout} from '@ui-kitten/components';
import React, {useState} from 'react';
import {Image, Platform, Text, TextInput, View} from 'react-native';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';

const FormRemarks = ({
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
  height,
  formStyle,
  marginTop,
  ...rest
}) => {
  const [focus, setFocus] = useState(false);
  return (
    <Layout style={{alignSelf:align}}
    // style={{
    //   padding: AppStyles.globalPads.all,
    //   // marginTop: -15,
    //   paddingTop: 0,
    //   paddingBottom: 0,
    //   width: width,
    //   paddingRight: padR,
    //   paddingLeft: padL,
    // }}
    >
      <View
        style={[
          formStyle,
          {
            flexDirection: 'row',
            marginBottom: verticalScale(10),
            marginTop: marginTop ? marginTop : verticalScale(15),
           
          },
        ]}>
        <Text
          style={[
            styles.inputLabelStyle,
          

            // !error && labelValue
            //   ? {color: AppStyles.color.greenOutline}
            //   : labelValue && error
            //   ? {color: AppStyles.color.danger}
            //   : !labelValue && focus
            //   ? {color: AppStyles.color.bluePrimary}
            //   : null,
          ]}>
          {label}
        </Text>
        <Text style={[styles.inputLabelStyle, {color: AppStyles.color.danger}]}>
          {' '}
          {required ? '*' : null}
        </Text>
      </View>
      <View
        style={[
          {overflow: 'hidden'},
          !labelValue && !focus
            ? styles.inputContainer
            : !labelValue && focus
            ? styles.focusContainer
            : labelValue && error
            ? styles.errorCon
            : !error && labelValue
            ? styles.validatedContainer
            : null,
          {
            alignSelf: align,
            width: width,
            height: height,
            marginTop: -10,
            marginBottom: hp(4),
            // paddingHorizontal: moderateScale(10),
          },
        ]}>
        {iconType ? (
          <Image
            style={styles.imgInput}
            resizeMode="contain"
            source={iconType}></Image>
        ) : null}
        <TextInput
          multiline
          numberOfLines={4}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          value={labelValue}
          style={[
            styles.input,
            {paddingHorizontal: moderateScale(10)},
            labelValue && error
              ? {backgroundColor: AppStyles.color.inputBgDanger}
              : !labelValue && focus
              ? {backgroundColor: AppStyles.color.bluePrimary3}
              : !error && labelValue
              ? {backgroundColor: AppStyles.color.greenSuccess}
              : styles.input,
            height ? {height: height} : null,
            {
              verticalAlign: 'top',
              paddingTop: moderateScale(10),
            },
          ]}
          scrollEnabled
          //   numberOfLines={1}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          maxLength={max}
          placeholder={placeholderText}
          placeholderTextColor={'#838799'}
          {...rest}
        />
        {/* {error && <Text style={styles.errorText}>{error}</Text>} */}
      </View>
      {error && labelValue ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </Layout>
  );
};

export default FormRemarks;
