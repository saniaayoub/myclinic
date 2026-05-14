import React from 'react';
import {View, TextInput, StyleSheet, Image} from 'react-native';
import {windowHeight, windowWidth} from '../../utils/Dimensions';

import AntDesign from 'react-native-vector-icons/AntDesign';
import { AppStyles } from '../../AppStyles';

const Form = ({labelValue, placeholderText, iconType,max,align, ...rest}) => {
  return (
    <View style={[styles.inputContainer,{alignSelf:align}]}>
      
      <TextInput
        value={labelValue}
        style={styles.input}
        numberOfLines={1}
        maxLength={max}
        placeholder={placeholderText}
        placeholderTextColor={AppStyles.color.placeholder}
        {...rest}
      />
      
    </View>
  );
};

export default Form;

const styles = StyleSheet.create({
  inputContainer: {
    marginTop: 5,
    marginBottom: 10,
    width: windowWidth/1.15,
    height: windowHeight / 15,
    // borderColor: '#ccc',
    borderRadius: 5,
    // borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppStyles.color.inputbg,
  },
  iconStyle: {
    padding: 10,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    // borderRightColor: '#ccc',
    // borderRightWidth: 1,
    width: 50,
  },img:{
width:50,
height:40,
marginLeft:5
  },
  input: {
    padding: 10,
    flex: 1,
    fontSize: 16,
    color: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily:"NotoSans-Regular",
  },
});