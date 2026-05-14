import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {
  Alert,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {useDispatch, useSelector} from 'react-redux';
import {useApi} from '../../../../api';
import {AppStyles} from '../../../../AppStyles';
import CustomButton from '../../../../components/Button';
import VitalInput from '../../../../components/Vitalinput.js/VitalInput';
import Vitals from '../../../../components/Vitals';
import styles from '../../../../GlobalStyles';
import {setLoader, setVitals, VITALS} from '../../../../redux/actions';

const ConfirmVitals = ({route}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const api = useApi();
  const {vitals} = useSelector(state => state.auth);
  const {data} = route.params;

  const [newspo2, setnewSPO2] = useState('');
  const [opdVitals, setopdVitals] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const [lastVitals, setLastVitals] = useState(null);
  const [newheartRate, setnewHeartRate] = useState('');
  const [newsugarLevel, setnewSugarLevel] = useState('');
  const [newtemperature, setnewTemperature] = useState('');
  const [newbloodPressure, setnewBloodPressure] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [isCelsius, setIsCelsius] = useState(true); // Toggle for temperature unit

  useEffect(() => {
    getVitals();
  }, []);

  useEffect(() => {
    if (opdVitals.length > 0) {
      setLastVitals(opdVitals[opdVitals.length - 1]);
    }
  }, [opdVitals]);

  const inputToggle = () => {
    setShowInput(!showInput);
  };

  const getVitals = async () => {
    try {
      const res = await api.getOPDetails({opdId: data?.opdId});
      setopdVitals(res?.data.body.patientOPDVitals);
    } catch (err) {
      console.log(err.response, 'err response');
    }
  };

  const addVitals = async () => {
    try {
      Keyboard.dismiss();
      dispatch(setLoader(true));
      const res = await api.addVitalsApi({
        patientId: data?.patientId,
        bloodPressure: newbloodPressure || vitals?.bloodPressure,
        heartRate: newheartRate || vitals?.heartRate,
        temperature: isCelsius
          ? ((newtemperature * 9) / 5 + 32)?.toString()
          : newtemperature, // Convert to Fahrenheit
        spo2: newspo2 || vitals?.spo2,
        sugarLevel: newsugarLevel || vitals?.sugarLevel,
      });

      const newVital = {
        bloodPressure: newbloodPressure || vitals?.bloodPressure,
        heartRate: newheartRate || vitals?.heartRate,
        temperature: isCelsius ? (newtemperature * 9) / 5 + 32 : newtemperature, // Convert to Fahrenheit
        spo2: newspo2 || vitals?.spo2,
        sugarLevel: newsugarLevel || vitals?.sugarLevel,
        weight: weight || vitals?.weight,
        height: height || vitals?.height,
      };

      setopdVitals(prevVitals => [...prevVitals, newVital]);
      setLastVitals(newVital);

      // Reset input fields
      setnewBloodPressure('');
      setnewHeartRate('');
      setnewTemperature('');
      setnewSPO2('');
      setnewSugarLevel('');
      setHeight('');
      setWeight('');

      dispatch(setVitals(newVital));
      Alert.alert('Successfully Added');
      setShowInput(false);
      dispatch(setLoader(false));
    } catch (err) {
      dispatch(setLoader(false));
      Alert.alert('Error', 'Failed to add vitals. Please try again.');
    }
  };

  const allnewFieldsFilled =
    newbloodPressure ||
    newheartRate ||
    newtemperature ||
    newspo2 ||
    newsugarLevel ||
    height ||
    weight;

  const handleSave = () => {
    // Validation checks for negative or invalid values
    if (
      parseFloat(newbloodPressure) < 0 ||
      parseFloat(newheartRate) < 0 ||
      parseFloat(newtemperature) < 0 ||
      parseFloat(newspo2) < 0 ||
      parseFloat(newsugarLevel) < 0 ||
      parseFloat(height) < 0 ||
      parseFloat(weight) < 0
    ) {
      Alert.alert('Error', 'Vital values cannot be negative.');
      return;
    }

    // Maximum validation limits
    const MAX_LIMITS = {
      bloodPressure: 250, // systolic only; diastolic could also be split
      heartRate: 200,
      temperature: isCelsius ? 43.3 : 110, // Adjust based on unit
      spo2: 100,
      sugarLevel: 400,
      height: 300, // cm
      weight: 300, // kg
    };

    // if (newbloodPressure > MAX_LIMITS.bloodPressure) {
    //   Alert.alert('Error', 'Blood Pressure exceeds maximum limit.');
    //   return;
    // }
    // if (newheartRate > MAX_LIMITS.heartRate) {
    //   Alert.alert('Error', 'Heart Rate exceeds maximum limit.');
    //   return;
    // }
    // if (newtemperature > MAX_LIMITS.temperature) {
    //   Alert.alert('Error', `Temperature exceeds maximum limit (${isCelsius ? '43.3°C' : '110°F'}).`);
    //   return;
    // }
    // if (newspo2 > MAX_LIMITS.spo2) {
    //   Alert.alert('Error', 'SPO2 exceeds maximum limit.');
    //   return;
    // }
    // if (newsugarLevel > MAX_LIMITS.sugarLevel) {
    //   Alert.alert('Error', 'Sugar Level exceeds maximum limit.');
    //   return;
    // }
    // if (height > MAX_LIMITS.height) {
    //   Alert.alert('Error', 'Height exceeds maximum limit.');
    //   return;
    // }
    // if (weight > MAX_LIMITS.weight) {
    //   Alert.alert('Error', 'Weight exceeds maximum limit.');
    //   return;
    // }

    if (allnewFieldsFilled) {
      addVitals();
    }
  };

  const toggleTemperatureUnit = () => {
    setIsCelsius(!isCelsius);

    if (isCelsius) {
      // Convert current temperature to Fahrenheit if toggled

      if (newtemperature) {
        let newTemperature2 = parseFloat(newtemperature);
        let fahrenheit = (parseFloat(newTemperature2) * 9) / 5 + 32;
        setnewTemperature(fahrenheit?.toString());
      }
    } else {
      if (newtemperature) {
        // Convert current temperature to Celsius if toggled
        let newTemperature2 = parseFloat(newtemperature);
        const celsius = ((parseFloat(newTemperature2) - 32) * 5) / 9;
        setnewTemperature(celsius?.toString());
      }
    }
  };

  return (
    <View style={[styles.container, style.mainView]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Vitals prevInfo={lastVitals} margin={0} />
        {showInput ? null : (
          <TouchableOpacity
            onPress={inputToggle}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: verticalScale(15),
              marginBottom: verticalScale(5),
            }}>
            <FontAwesome6
              name={'plus'}
              size={25}
              color={AppStyles.color.bluePrimary}
            />
            <Text
              style={[
                style.time,
                {
                  marginLeft: scale(12),
                  color: AppStyles.color.bluePrimary,
                },
              ]}>
              Record Vitals
            </Text>
          </TouchableOpacity>
        )}

        {showInput ? (
          <View>
            <View style={style.inputView}>
              <VitalInput
                label={'Blood Pressure'}
                value={newbloodPressure}
                onChangeText={text => setnewBloodPressure(text)}
              />
              <VitalInput
                label={'Heart Rate'}
                inputLabel={'bpm'}
                value={newheartRate}
                max={3}
                onChangeText={text => setnewHeartRate(text)}
              />
            </View>

            <View style={style.inputView}>
              <VitalInput
                label={'Temperature'}
                inputLabel={isCelsius ? '°C' : '°F'}
                value={newtemperature}
                // onChangeText={text => {
                //   const numericValue = parseFloat(text);
                //   if (!isNaN(numericValue)) {
                //     // Store the value in the current unit
                //     if (isCelsius) {
                //       setnewTemperature(numericValue); // Store in Celsius
                //     } else {
                //       // Convert to Celsius and store
                //       setnewTemperature(((numericValue - 32) * 5/9).toFixed(2));
                //     }
                //   } else {
                //     // Handle non-numeric input if necessary
                //     setnewTemperature(''); // Reset if input is invalid
                //   }
                // }}
                swaping={true}
                swapPress={() => {
                  toggleTemperatureUnit();
                }}
                onChangeText={text => {
                  console.log(isCelsius);
                  setnewTemperature(text); // Store in the current unit
                }}
              />

              <VitalInput
                label={'SPO2'}
                inputLabel={'%'}
                value={newspo2}
                onChangeText={text => setnewSPO2(text)}
              />
            </View>
            <View
              style={[
                styles.inputView,
                {flexDirection: 'row', justifyContent: 'space-between'},
              ]}>
              <VitalInput
                label={'Height'}
                inputLabel={'f/i'}
                value={height}
                onChangeText={text => setHeight(text)}
              />
              <VitalInput
                label={'Weight'}
                inputLabel={'kg'}
                value={weight}
                onChangeText={text => setWeight(text)}
              />
            </View>

            <VitalInput
              label={'Sugar Level'}
              inputLabel={'mg/dl'}
              value={newsugarLevel}
              onChangeText={text => setnewSugarLevel(text)}
            />
          </View>
        ) : null}
      </ScrollView>

      {showInput ? (
        <View style={style.buttonView}>
          <View>
            <CustomButton
              onPress={() => navigation.goBack()}
              title={'Back'}
              color={'white'}
              Width={widthPercentageToDP(43)}
              borderColor={AppStyles.color.greyoutline}
            />
          </View>

          <View>
            <CustomButton
              onPress={handleSave}
              title={'Save'}
              Width={widthPercentageToDP(43)}
              color={
                allnewFieldsFilled
                  ? AppStyles.color.bluePrimary
                  : AppStyles.color.disableButtonColor
              }
              textColor={
                allnewFieldsFilled
                  ? AppStyles.color.white
                  : AppStyles.color.disableText
              }
              borderColor={AppStyles.color.disableButtonColor}
              disabled={!allnewFieldsFilled}
            />
          </View>
        </View>
      ) : null}
    </View>
  );
};

export default ConfirmVitals;

const style = StyleSheet.create({
  mainView: {
    padding: AppStyles.globalPads.all,
    flex: 1,
  },
  text: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  firstView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    borderRadius: moderateScale(5),
  },
  secondView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  time: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  view: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vitalText: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
    marginLeft: scale(10),
  },
  inputView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: verticalScale(10),
  },
});
