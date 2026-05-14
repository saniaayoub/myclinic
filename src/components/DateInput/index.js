import React, { useState } from 'react';
import { View, TouchableOpacity,Image, Text, StyleSheet,Dimensions, Alert } from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { Dimensions } from 'react-native';
import styles from '../../GlobalStyles';
import { AppStyles } from '../../AppStyles';
import DatePicker from 'react-native-date-picker'
import { Icon, IconElement, Layout,Datepicker  } from '@ui-kitten/components';
import { CalendarIcon } from '../Icons/Icons';

const CustomDateTimePicker = ({labelValue,
   placeholderText
   ,onChangeText ,
   iconType,
   max,
   error,
   align,
    label,required,
    maxDate,
    minDate,
    value,
    padR,
    padL
    ,...rest}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { width } = Dimensions.get('window');
  const buttonWidth = width - 20;

  const handleDateChange = (event, date) => {
    setShowPicker(false);
    if (date) {
      setSelectedDate(date);
      // Handle selected date
    }
  };
//  const maxDatee = new Date();
//   maxDatee.setFullYear(maxDate.getFullYear() - 21);

//   const minDatee = new Date();
//   minDatee.setFullYear(maxDate.getFullYear() - 110);
  const [open, setOpen] = useState(false)
const [focus,setFocus]=useState(false)
  // value=maxDatee
  
  return (
    <Layout
      style={{
        padding: AppStyles.globalPads.all,
        paddingBottom: 0,
        width: width,
        paddingRight: padR,
        paddingLeft: padL,
      }}
      level="1">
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
          {alignSelf: align},
        ]}>
        {/* <View style={[!labelValue && !focus ? styles.inputContainer:!labelValue && focus ?styles.focusContainer:labelValue && error ? styles.errorCon:!error && labelValue  ? styles.validatedContainer:null,{alignSelf:align,width:width}]}> */}

        <Datepicker
          // label='Label'
          // caption='Caption'
          style={[
            {
              // position: 'absolute',
              flex: 1,
              fontSize: AppStyles.fontSize.normal,
              zIndex: 1000,
              color: AppStyles.color.textColor,
              // justifyContent: 'center',
              // alignItems: 'center',
              fontFamily: 'NotoSans-Regular',
              borderColor: AppStyles.color.inputbg,
              backgroundColor: AppStyles.color.inputbg,
            },
          ]}
          placement={'top'}
          zIndex={10000}
          theme={'dark'}
          placeholder="Pick Date"
          date={value}
          min={minDate}
          max={maxDate}
          onSelect={onChangeText}
          accessoryRight={CalendarIcon}
        />

        {/* <DatePicker
   style={[styles.input,{backgroundColor:AppStyles.color.greenSuccess}]}
   textColor='#000'
        modal
        mode='date'
        
        open={open}
        date={maxDatee}
        maximumDate={maxDate}
        minimumDate={minDate}
        
        onDateChange={onChangeText}
        onConfirm={(date) => {
          setOpen(false)
          onChangeText
          
        }}
        onCancel={() => {
          setOpen(false)
        }}
      /> 
       <View style={{alignSelf:'center'}}>
      <TouchableOpacity onPress={()=>setOpen(true)} style={[styles.iconStyle,{marginLeft:320}]}>
   <Image resizeMode='center' source={iconType} style={[styles.imgInput,]}/>
  </TouchableOpacity>
</View> */}
      </View>
    </Layout>
  );
};

export default CustomDateTimePicker;
