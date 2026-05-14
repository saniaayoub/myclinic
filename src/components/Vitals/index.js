import moment from 'moment';
import React, {useState} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';

const Vitals = ({prevInfo, style, margin}) => {
  const [vitalSwitch, setVitalSwitch] = useState(false);
  const vitalsData = [
    {
      id: '1',
      label: 'Time',
      value: moment(prevInfo?.vitalsDateTime).format('h:mm:ss a'),
      image: null, // No image for time, but you could add an icon if needed
    },
    {
      id: '2',
      label: 'Blood Pressure',
      value: prevInfo?.bloodPressure ?? '-',
      image: require('../../assets/images/blood_pressure.png'),
    },
    {
      id: '3',
      label: 'Heart Rate',
      value: `${prevInfo?.heartRate ?? '-'} bpm`,
      image: require('../../assets/images/cardiology.png'),
    },
    {
      id: '4',
      label: 'Temperature',
      value: `${prevInfo?.temperature ?? '-'}°F`,
      image: require('../../assets/images/thermometer.png'),
    },
    {
      id: '5',
      label: 'SPO2',
      value: `${prevInfo?.spo2 ?? '-'}%`,
      image: require('../../assets/images/spo2.png'),
    },
    {
      id: '6',
      label: 'Sugar Level',
      value: `${prevInfo?.sugarLevel ?? '-'} mg/dl`,
      image: require('../../assets/images/glucose.png'),
    },
  ];

  const VitalsItem = ({label, value, image}) => (
    <View style={styles.vital}>
      <View style={styless.view}>
        {image && (
          <Image
            source={image}
            resizeMode="contain"
            style={{height: verticalScale(20), width: scale(20)}}
          />
        )}
        <Text style={styless.vitalText}>{label}</Text>
      </View>
      <Text style={styless.time}>{value}</Text>
    </View>
  );

  return (
    <View
      style={[
        styless.firstView,
        {margin: margin, marginRight: 0},
        {
          width: margin === 0 ? '100%' : '90%',
          marginTop: margin !== 0 ? moderateScale(15) : 0,
          marginBottom: 0,
        },
      ]}>
      <TouchableOpacity
        onPress={() => setVitalSwitch(!vitalSwitch)}
        style={[styless.secondView, {paddingVertical: moderateScale(5)}]}>
        <Text
          style={[
            styles.H1,
            {
              fontSize: AppStyles.fontSize.normal,
              paddingLeft: moderateScale(4),
            },
          ]}>
          Previous Vitals
        </Text>

        <Feather
          name={vitalSwitch ? 'chevron-right' : 'chevron-down'}
          size={moderateScale(20)}
        />
      </TouchableOpacity>
      {vitalSwitch &&
        vitalsData.map(vital => (
          <VitalsItem
            key={vital.id}
            label={vital.label}
            value={vital.value}
            image={vital.image}
          />
        ))}
    </View>
  );
};

export default Vitals;

const styless = StyleSheet.create({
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
    margin: AppStyles.globalPads.all,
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
});
