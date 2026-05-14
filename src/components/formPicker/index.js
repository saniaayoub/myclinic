import React, {useEffect, useState} from 'react';
import {View, TextInput, StyleSheet, Image, Text} from 'react-native';
import {windowHeight, windowWidth} from '../../utils/Dimensions';
import DropDownPicker from 'react-native-dropdown-picker';
import styles from '../../GlobalStyles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {AppStyles} from '../../AppStyles';
import {Layout} from '@ui-kitten/components';

//{open,setOpen,value,setValue,items,setItems, ...rest}
const FormHalfPicker = ({
  labelValue,
  keyboardType,
  pad,
  placeholderText,
  onChangeText,
  iconType,
  max,
  width,
  error,
  align,
  label,
  required,
  ...rest
}) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    {label: 'male', value: 'male'},
    {label: 'female', value: 'female'},
  ]);

  useEffect(() => {
    if (labelValue) {
      // console.log(labelValue);
      setValue(labelValue);
    }
  }, []);
  return (
    <View
      style={{
        padding: AppStyles.globalPads.all,
        paddingBottom: 0,
        paddingLeft: pad,
      }}>
      <View style={{flexDirection: 'row'}}>
        <Text
          style={[
            styles.inputLabelStyle,
            error ? {color: AppStyles.color.danger} : null,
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
          error ? styles.errorCon : styles.inputContainer,
          {alignSelf: align, width: width},
        ]}>
        <DropDownPicker
          textStyle={[styles.tStyle, {color: AppStyles.color.placeholder}]}
          dropDownDirection="TOP"
          autoScroll
          arrowIconContainerStyle={styles.conStyle}
          //   disableBorderRadius={true}
          containerStyle={[
            styles.input,
            {backgroundColor: AppStyles.color.inputbg},
          ]}
          arrowIconStyle={{borderColor: AppStyles.color.inputbg}}
          dropDownContainerStyle={[
            styles.pConStyle,
            {backgroundColor: AppStyles.color.inputbg},
          ]}
          style={styles.input}
          open={open}
          value={value}
          placeholder={placeholderText}
          items={items}
          setOpen={setOpen}
          setValue={onChangeText}
          setItems={setItems}
        />
      </View>
    </View>
  );
};

export default FormHalfPicker;

// const styles = StyleSheet.create({
//   inputContainer: {
//     marginTop: 5,
//     marginBottom: 10,
//     width: windowWidth/2.4,
//     height: windowHeight / 15,
//     // borderColor: '#ccc',
//     borderRadius: 5,
//     // borderWidth: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: AppStyles.color.inputbg,
//   },
//   conStyle:{
// borderWidth:0,

// borderColor:AppStyles.color.inputbg
//     // color:
//   },
//   iconStyle: {
//     padding: 10,
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     // borderRightColor: '#ccc',
//     // borderRightWidth: 1,
//     width: 50,
//   },img:{
// width:50,
// height:40,
// marginLeft:5
//   },
// pConStyle:{
// backgroundColor:AppStyles.color.inputbg,
// borderColor:AppStyles.color.inputbg
// },
//   tStyle:{
//     color:AppStyles.color.placeholder,
//     fontFamily:"NotoSans-Regular",
//     fontSize:AppStyles.fontSize.normal
//   },
// arrowI:{
//     color:AppStyles.color.inputbg
// },
//   input: {
//     padding: 10,
//     flex: 1,
//     fontSize: 16,
//     color: '#333',
//     justifyContent: 'center',
//     alignItems: 'center',
//     fontFamily:"NotoSans-Regular",
//     backgroundColor:AppStyles.color.inputbg
//   },
// });
