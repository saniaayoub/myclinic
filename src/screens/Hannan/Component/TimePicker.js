import { StyleSheet, Text, View ,Platform} from 'react-native'
import React,{useState} from 'react'
import DateTimePicker from '@react-native-community/datetimepicker';

const TimePicker = () => {
    
    const [date, setDate] = useState(new Date());
    const [mode, setMode] = useState('time');
    const [show, setShow] = useState(false);
    const [selectedTime, setSelectedTime] = useState('');



    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
        // Time ko format karke store kar rahe hain
        let tempDate = new Date(currentDate);
        let fTime = tempDate.getHours() + ':' + tempDate.getMinutes();
        setSelectedTime(fTime); // Selected time ko update kar rahe hain
    };

    const showMode = (currentMode) => {
        setShow(true);
        setMode(currentMode);
    };

    const showTimepicker = () => {
        showMode('time');
    };


  return (
    <View>
      <Text>TimePicker</Text>


<DateTimePicker
    testID="dateTimePicker"
    value={date}
    mode={mode}
    is24Hour={true}
    display="default"
    onChange={onChange}
/>


    </View>
  )
}

export default TimePicker

const styles = StyleSheet.create({})