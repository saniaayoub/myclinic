import {Keyboard, StyleSheet, Text, View} from 'react-native';
import React, {useRef, useState} from 'react';
import FormInput from '../form';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import AgeSelector from '../AgeRbSheet';
import RBSheeet from '../BottomSheet';
import moment from 'moment';

const AgeInput = ({
  ageInput,
  createPatient,
  disableFlag,
  setAgeInput,
  setAgeError,
  ageError,
  selected,
  setSelected,
}) => {
  const [date, setDate] = useState('');

  const ageRbRef = useRef();

  const convertIntoDate = (ageInput, selected) => {
    let todayDate = new Date();
    let DOB;

    if (selected === 'Yrs') {
      // Adjust the year
      DOB = new Date(todayDate.setFullYear(todayDate.getFullYear() - ageInput));
    } else if (selected === 'Mon') {
      // Adjust the month
      DOB = new Date(todayDate.setMonth(todayDate.getMonth() - ageInput));
    } else if (selected === 'Day') {
      // Adjust the day
      DOB = new Date(todayDate.setDate(todayDate.getDate() - ageInput));
    } else {
      console.error('Invalid selection for "selected" parameter.');
      return;
    }
    createPatient.form.setFieldValue(
      'dateOfBirth',
      moment(DOB)?.format('YYYY-MM-DD'),
    );
    console.log('when', ageInput, selected, moment(DOB)?.format('YYYY-MM-DD'));
  };

  const validateAge = text => {
    setAgeInput(text);
    // createPatient.form.setFieldValue('age', text);
    var validNumber = new RegExp(/^-?\d+$/); // for comma
    if (Number(text) < 0 || Number(text) === 0) {
      setAgeError('Age must be greater than 0');
    } else if (validNumber.test(text)) {
      if (selected === 'Yrs' && (Number(text) > 110 || Number(text) === 110)) {
        setAgeError('Age is surpassed');
      } else {
        setAgeError('');
      }
    } else {
      if (!text) {
        setAgeError('Required');
      } else {
        setAgeError('Incorrect Age');
      }
    }
  };

  return (
    <View style={{width: wp(45)}}>
      <FormInput
        keyboardType={'numeric'}
        labelValue={ageInput}
        label={'Age'}
        required
        padL={0}
        max={3}
        rightText={selected}
        dropdown={true}
        onPressDropdown={() => {
          ageRbRef?.current?.open();
        }}
        disableDropdwon={disableFlag ? true : false}
        disableFlag={disableFlag ? true : false}
        width={wp(45)}
        placeholderText="Age"
        error={ageError === 'Required' ? '' : ageError}
        customError={ageError}
        onChangeText={text => {
          validateAge(text);
          convertIntoDate(text, selected);
        }}
      />

      <RBSheeet refRBSheet={ageRbRef} height={moderateScale(350)}>
        <AgeSelector
          selectedOption={selected}
          onPress={item => {
            Keyboard.dismiss();
            setSelected(item?.label);
            convertIntoDate(ageInput, item?.label);
            ageRbRef.current.close();
          }}
        />
      </RBSheeet>
    </View>
  );
};

export default AgeInput;

const styles = StyleSheet.create({});
