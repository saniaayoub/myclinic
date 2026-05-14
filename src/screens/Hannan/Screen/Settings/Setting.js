import {ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useState} from 'react';
import Features from '../../Component/Features';
import Feather from 'react-native-vector-icons/Feather';
import {AppStyles} from '../../../../AppStyles';
import CustomButton from '../../../../components/Button';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {useNavigation} from '@react-navigation/native';
import SelectAppointment from '../../Component/SelectAppointment';
import SwitchSms from '../../Component/SwitchSms';

const Setting = () => {
  const navigation = useNavigation();

  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSwitch = () => {
    setIsEnabled(!isEnabled);
  };

  const [followup, setfollowup] = useState(false);

  const followSwitch = () => {
    setfollowup(!followup);
  };

  const [box, setBox] = useState(null);

  const pressed = id => {
    // setBox(id)

    setBox(box === id ? null : id);
  };

  const [information, setInformation] = useState({
    DrugAllergies: false,
    LongConditions: false,
    PreviousProcedures: false,
    Disability: false,
    PreviousMedication: false,
    BloodPressure: false,
    Heartrate: false,
    Temperature: false,
    SPO2: false,
    SugarLevel: false,
  });

  const [show, setShow] = useState(false);

  const detail = () => {
    setShow(!show);
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        paddingVertical: verticalScale(10),
      }}>
      <ScrollView>
        <Features
          nodesc={'notshow'}
          mainTitle={'Dr Fareeha Sheikh'}
          iconName={'cash-multiple'}
          IconType={'MaterialCommunityIcons'}
          arrowName={'arrow-right'}
        />

        <Features
          mainTitle={'Procedure Fees'}
          subTitle={'Add and manage opd and procedure fees'}
          iconName={'cash-multiple'}
          IconType={'MaterialCommunityIcons'}
          arrowName={'arrow-right'}
        />

        <Features
          mainTitle={'Clinic'}
          subTitle={'Manage Clinic Hours'}
          iconName={'hospital-box-outline'}
          IconType={'MaterialCommunityIcons'}
          arrowName={'arrow-right'}
          onPress={() => navigation.navigate('ClinicTime')}
        />

        <Features
          mainTitle={'Appointment '}
          subTitle={'Manage patient schedules'}
          iconName={'calendar-outline'}
          IconType={'MaterialCommunityIcons'}
          toggle={'true'}
          switchValue={isEnabled}
          onValueChangeSwitch={toggleSwitch}
          thumbColor={isEnabled ? AppStyles.color.bluePrimary : 'white'}
          arrowName={'arrow-right'}
        />

        {isEnabled ? (
          <View style={styles.enableAppointment}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Text style={styles.manage}>Manage Appointment</Text>
              <Feather name={'chevron-right'} size={20} />
              {/* <Feather name={'chevron-right'} size={20} /> */}
            </View>
            <Text style={[styles.manage, {marginTop: verticalScale(10)}]}>
              Duration Per Patient
            </Text>
            <View style={styles.time}>
              <TextInput
                placeholder="45"
                style={styles.input}
                keyboardType="number-pad"
                placeholderTextColor="#838799"
              />
              <Text style={styles.minutes}>Minutes</Text>
            </View>
            <Text style={styles.session}>Session time per patient</Text>

            <SelectAppointment
              AppointmentText={'Single Appointment'}
              onPressBox={() => pressed(1)}
              boxViewStyle={{
                backgroundColor:
                  box === 1 ? AppStyles.color.bluePrimary : 'white',
                borderColor:
                  box === 1 ? AppStyles.color.bluePrimary : '#838799',
              }}
            />

            <SelectAppointment
              AppointmentText={'Overlaps Appointment'}
              onPressBox={() => pressed(2)}
              boxViewStyle={{
                backgroundColor:
                  box === 2 ? AppStyles.color.bluePrimary : 'white',
                borderColor:
                  box === 2 ? AppStyles.color.bluePrimary : '#838799',
              }}
            />

            <SelectAppointment
              AppointmentText={'Multi Appointment'}
              onPressBox={() => pressed(3)}
              boxViewStyle={{
                backgroundColor:
                  box === 3 ? AppStyles.color.bluePrimary : 'white',
                borderColor:
                  box === 3 ? AppStyles.color.bluePrimary : '#838799',
              }}
            />

            <SwitchSms
              title={'Follow Up'}
              message={
                'Lorem ipsum dolor sit amet consectetur. Cursus nisl pursus'
              }
              value={followup}
              onValueChange={followSwitch}
            />
          </View>
        ) : null}

        <Features
          mainTitle={'Initial Patient Assessment'}
          subTitle={'Manage patient assessment'}
          iconName={'person-add-alt'}
          IconType={'MaterialIcons'}
          arrowName={show ? 'chevron-right' : 'chevron-down'}
          onPress={detail}
          initialPatient={show}
          drugValue={information?.DrugAllergies}
          onValueChangeDrug={() =>
            setInformation(prevState => ({
              ...prevState,
              DrugAllergies: !prevState.DrugAllergies,
            }))
          }
          longtermValue={information?.LongConditions}
          onValueChangeLong={() =>
            setInformation(prevState => ({
              ...prevState,
              LongConditions: !prevState.LongConditions,
            }))
          }
          procedureValue={information?.PreviousProcedures}
          onValueChangeProcedure={() =>
            setInformation(prevState => ({
              ...prevState,
              PreviousProcedures: !prevState.PreviousProcedures,
            }))
          }
          disabilityValue={information?.Disability}
          onValueChangeDisability={() =>
            setInformation(prevState => ({
              ...prevState,
              Disability: !prevState.Disability,
            }))
          }
          medicationValue={information?.PreviousMedication}
          onValueChangeMedication={() =>
            setInformation(prevState => ({
              ...prevState,
              PreviousMedication: !prevState.PreviousMedication,
            }))
          }
          bloodValue={information?.BloodPressure}
          onValueChangeBlood={() =>
            setInformation(prevState => ({
              ...prevState,
              BloodPressure: !prevState.BloodPressure,
            }))
          }
          heartValue={information?.Heartrate}
          onValueChangeHeart={() =>
            setInformation(prevState => ({
              ...prevState,
              Heartrate: !prevState.Heartrate,
            }))
          }
          temperatureValue={information?.Temperature}
          onValueChangeTemperature={() =>
            setInformation(prevState => ({
              ...prevState,
              Temperature: !prevState.Temperature,
            }))
          }
          sp02Value={information?.SPO2}
          onValueChangeSP02={() =>
            setInformation(prevState => ({...prevState, SPO2: !prevState.SPO2}))
          }
          sugarValue={information?.SugarLevel}
          onValueChangeSugar={() =>
            setInformation(prevState => ({
              ...prevState,
              SugarLevel: !prevState.SugarLevel,
            }))
          }
        />

        <Features
          mainTitle={'Role Management'}
          subTitle={'Manage user roles'}
          iconName={'doctor'}
          IconType={'Ionicons'}
          arrowName={'arrow-right'}
        />
        <Features
          mainTitle={'Manage SMS'}
          subTitle={'Manage SMS and Subscription'}
          iconName={'mail'}
          IconType={'Octicons'}
          arrowName={'arrow-right'}
          onPress={() => navigation.navigate('SMSBundles')}
        />
        <Features
          mainTitle={'Subscription'}
          subTitle={'Manage subscription and purchases'}
          iconName={'shield-check-outline'}
          IconType={'MaterialCommunityIcons'}
          arrowName={'arrow-right'}
          onPress={() => navigation.navigate('Subscription')}
        />

        <View style={{marginVertical: verticalScale(10)}}>
          <CustomButton
            title={'Log Out'}
            align={'center'}
            color={'white'}
            textColor={'#E62E2E'}
            borderColor={AppStyles.color.greyoutline}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  enableAppointment: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    borderRadius: moderateScale(10),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(10),
  },
  manage: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  time: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F6F7F9',
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(10),
  },
  minutes: {
    color: '#BBBFCC',
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
  },
  input: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  session: {
    color: '#6B6F80',
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.regular,
  },
});
