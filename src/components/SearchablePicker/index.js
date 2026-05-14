import React, {useEffect, useRef, useState} from 'react';
import {View, Keyboard, TextInput, StyleSheet, Image, Text} from 'react-native';
import {windowHeight, windowWidth} from '../../utils/Dimensions';
import {Input, Layout} from '@ui-kitten/components';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {AppStyles} from '../../AppStyles';
import DropDownPicker from 'react-native-dropdown-picker';

import styles from '../../GlobalStyles';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';

const SearchablePicker = ({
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
  open,
  data,
  onOpen,
  searchable,
  labelP,
  disableFlag,
  onPress,
  setOpen,
  onSelectItem,
  ...rest
}) => {
  const [focus, setFocus] = useState(false);
  const [flag, setFlag] = useState();
  const searchRef = useRef();

  useEffect(() => {
    if (!labelValue) {
      setFocus(false);
    }
  }, [labelValue]);

  return (
    <View
      style={{
        padding: AppStyles.globalPads.all,
        paddingBottom: 0,
        paddingRight: padR,
        paddingLeft: padL,
      }}>
      <TouchableWithoutFeedback
        onPress={
          disableFlag
            ? null
            : () => {
                onPress ? onPress() : null;
                setFocus(!focus);
              }
        }
        style={{flexDirection: 'row'}}>
        <Text
          style={[
            styles.inputLabelStyle,
            !error && labelValue
              ? {
                  color: AppStyles.color.greenOutline,
                }
              : labelValue && error
              ? {color: AppStyles.color.danger}
              : !labelValue && open
              ? {color: AppStyles.color.bluePrimary}
              : null,
            {marginBottom: moderateScale(5)},
          ]}>
          {label}
        </Text>
        <Text style={[styles.inputLabelStyle, {color: AppStyles.color.danger}]}>
          {' '}
          {required ? '*' : null}
        </Text>
      </TouchableWithoutFeedback>

      <View
        style={[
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
            overflow: 'hidden',
          },
        ]}>
        <DropDownPicker
          listMode="SCROLLVIEW"
          scrollViewProps={{
            nestedScrollEnabled: true,
          }}
          style={[
            styles.input,
            // open && !labelValue ? styles.focusContainer : styles.inputContainer,
            (disableFlag && !searchable) || (!error && labelValue)
              ? {
                  backgroundColor: AppStyles.color.greenSuccess,
                }
              : null,
            {
              alignSelf: 'center',
              zIndex: 1000,
            },
          ]}
          labelStyle={{
            zIndex: 1000,
            fontSize: AppStyles.fontSize.normal,
            color: disableFlag ? AppStyles.color.greyoutline : null,
          }}
          open={open}
          enabled={disableFlag}
          // open={flag}
          value={labelValue} //genderValue
          items={data}
          searchable={searchable}
          disabled={disableFlag}
          onSelectItem={item => {
            onSelectItem ? onSelectItem(item) : null;
          }}
          dropDownDirection="BOTTOM"
          setValue={onChangeText}
          onClose={() => {
            setFlag(false);
            setFocus(false);
          }}
          setOpen={setOpen}
          placeholder={labelP}
          placeholderStyle={[
            {
              fontSize: AppStyles.fontSize.normal,
              color: disableFlag
                ? AppStyles.color.greyoutline
                : AppStyles.color.textColor,
            },
          ]}
          onOpen={() => {
            Keyboard.dismiss();
            setFlag(true);
            setFocus(true);
            onOpen ? onOpen() : null;
          }}
          autoScroll
          closeOnBackPressed={true}
          onChangeValue={text => {
            onChangeText(text);
          }}
        />
      </View>
      {error && labelValue ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </View>
  );
};

export default SearchablePicker;
