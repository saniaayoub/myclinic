import {useNavigation} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import {useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import SearchablePicker from '../../../components/SearchablePicker';
import FormInput from '../../../components/form';
import {useOnboarding} from '../../../context/Onboarding.context';
import country_data from '../../../api/country_data';
import RBSheet from 'react-native-raw-bottom-sheet';
import {useIsFocused} from '@react-navigation/native';
import DropDownPicker from 'react-native-dropdown-picker';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import BTPicker from '../../../components/BTPicker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PhoneNumInput from '../../../components/phoneinput/index1';

const ClinicInfo = () => {
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const provinceRBSheetRef = useRef();
  const cityRBSheetRef = useRef();

  const {registerClinic} = useOnboarding();
  const [cities, setCities] = useState([]);
  const [province, setProvince] = useState();
  const [items, setItems] = useState([]);
  const [city, setCity] = useState(null);
  const [searchCity, setSearchCity] = useState('karachi');

  useEffect(() => {
    registerClinic.form.resetForm();
  }, []);

  useEffect(() => {
    Pop();
  }, [0]);

  const FetchCity = province => {
    setSearchCity('');
    setCities([]);
    const array = new Array();

    if (province) {
      const filteredItems = country_data?.countries[0]?.states.filter(
        item => item.name.toLowerCase() === province.toLowerCase(),
      );
      setCities(filteredItems[0]?.cities);
      var i;
      for (i = 0; i < filteredItems[0]?.cities.length; i++) {
        const arr = {
          label: filteredItems[0]?.cities[i]?.name,
          value: filteredItems[0]?.cities[i]?.name,
        };
        array.push(arr);
      }
      setCities(array);
    } else {
      setCities([]);
    }
  };

  const Pop = () => {
    var i;
    for (i = 0; i < country_data?.countries[0]?.states.length; i++) {
      const arr = {
        label: country_data?.countries[0]?.states[i]?.name,
        value: country_data?.countries[0]?.states[i]?.name,
      };

      items.push(arr);
    }
  };

  const provinceHandler = item => {
    Keyboard.dismiss();
    setProvince(item);
    setCity('');
    // setCities([]);
    registerClinic.form.setFieldValue('clinicState', item);
    registerClinic.form.setFieldValue('clinicCity', null);
    registerClinic.form.validateField('clinicState');
    FetchCity(item);
    provinceRBSheetRef.current.close();
  };

  const cityHandler = item => {
    setCity(item);
    registerClinic.form.setFieldValue('clinicCity', item);
    registerClinic.form.validateField('clinicCity');
    cityRBSheetRef.current.close();
  };

  const filteredCities =
    cities &&
    cities?.filter(item =>
      item.value.toLowerCase().includes(searchCity?.toLowerCase()),
    );

  return (
    <Layout>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{paddingBottom: moderateScale(100)}}>
        <View style={[styles.container, {height: 'auto'}]}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{marginTop: wp(6), marginHorizontal: wp(5)}}>
            <Feather
              name="arrow-left"
              size={wp(6)}
              color={AppStyles.color.textColor}
            />
          </TouchableOpacity>
          <Text style={[styles.H1, styles.space]}>Clinic Information</Text>

          <FormInput
            placeholderText="Enter Name"
            required
            onChangeText={registerClinic.form.handleChange('clinicName')}
            error={registerClinic.form.errors.clinicName}
            labelValue={registerClinic.form.values.clinicName}
            label={'Clinic Name'}
            max={55}
          />
          <FormInput
            placeholderText="Enter Address"
            required
            onChangeText={registerClinic.form.handleChange('clinicAddress')}
            error={registerClinic.form.errors.clinicAddress}
            labelValue={registerClinic.form.values.clinicAddress}
            label={'Address'}
          />

          {/* //    BOTTOM SHEET   // */}

          <View
            style={[{flexDirection: 'row', justifyContent: 'space-between'}]}>
            <BTPicker
              selectText={
                province && province.length > 11
                  ? `${province.substring(0, 11)}...`
                  : province
                  ? province
                  : 'Select'
              }
              selectTextstyle={{
                color: province ? AppStyles.color.textColor : '#838799',
              }}
              onPressSelect={() => provinceRBSheetRef.current.open()}
              width={wp(42)}
              required
              padL={AppStyles.globalPads.all}
              padR={0}
              searchable={false}
              labelValue={province}
              label={'Province'}
            />

            <RBSheet
              ref={provinceRBSheetRef}
              closeOnPressBack={true}
              closeOnPressMask={true}
              closeOnDragDown
              customStyles={{
                wrapper: {
                  backgroundColor: 'rgba(0,0,0,0.5)',
                },
                container: style.container,
              }}>
              <ScrollView
                contentContainerStyle={{paddingBottom: verticalScale(30)}}>
                {items?.map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        style.stateWrapper,
                        province === item?.label && style.focus,
                      ]}
                      onPress={() => provinceHandler(item?.value)}>
                      <Text style={style.stateName}>{item?.label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </RBSheet>

            <BTPicker
              selectText={
                city && city.length > 11
                  ? `${city.substring(0, 11)}...`
                  : city
                  ? city
                  : 'Select'
              }
              selectTextstyle={{
                color: city ? AppStyles.color.textColor : '#838799',
              }}
              onPressSelect={() => province && cityRBSheetRef.current.open()}
              width={wp(42)}
              required
              disableFlag={!province}
              padR={AppStyles.globalPads.all}
              labelValue={city}
              label={'City'}
            />
            <RBSheet
              ref={cityRBSheetRef}
              closeOnPressBack={true}
              closeOnPressMask={true}
              closeOnDragDown
              customStyles={{
                wrapper: {
                  backgroundColor: 'rgba(0,0,0,0.5)',
                },
                container: style.container,
              }}>
              <View>
                <View
                  style={[
                    style.back,
                    Platform.OS === 'ios' ? {padding: moderateScale(15)} : 0,
                  ]}>
                  <Ionicons
                    name="search"
                    size={moderateScale(18)}
                    color={AppStyles.color.bluePrimary}
                  />
                  <TextInput
                    value={searchCity}
                    onChangeText={text => setSearchCity(text)}
                    placeholder="Search"
                    style={{paddingLeft: moderateScale(10), width: '90%'}}
                  />
                </View>

                <ScrollView
                  contentContainerStyle={{paddingBottom: verticalScale(100)}}>
                  {filteredCities?.length ? (
                    filteredCities?.map((item, index) => {
                      return (
                        <TouchableOpacity
                          key={index}
                          style={[
                            style.stateWrapper,
                            city === item?.label && style.focus,
                          ]}
                          onPress={() => cityHandler(item?.value)}>
                          <Text style={style.stateName}>{item?.label}</Text>
                        </TouchableOpacity>
                      );
                    })
                  ) : (
                    <Text style={style.stateName}>No City Found</Text>
                  )}
                </ScrollView>
              </View>
            </RBSheet>
          </View>
          <View style={[style.view, {marginTop: moderateScale(15)}]}>
            <FormInput
              required
              width={wp(47)}
              padR={0}
              labelValue={registerClinic.form.values.speciality}
              error={registerClinic.form.errors.speciality}
              onChangeText={registerClinic.form.handleChange('speciality')}
              label={'Specialty'}
              placeholderText={'Specialty'}
            />

            <View style={{marginLeft: -20}}>
              <FormInput
                required
                width={wp(47)}
                padL={0}
                keyboardType={'numeric'}
                labelValue={registerClinic.form.values.feeAmount}
                error={registerClinic.form.errors.feeAmount}
                onChangeText={text => {
                  let value = text.replace(/\D/g, '');

                  // Add commas for thousands separator
                  value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

                  registerClinic.form.setFieldValue('feeAmount', value);
                }}
                label={'Primary Fee'}
                max={9}
                placeholderText={'Select'}
              />
            </View>
          </View>
          <PhoneNumInput
            placeholderText="xxx xxx xxxx"
            keyboardType={'numeric'}
            onChangeText={registerClinic.form.handleChange(
              'secondaryCellNumber',
            )}
            labelValue={registerClinic.form.values.secondaryCellNumber}
            error={registerClinic.form.errors.secondaryCellNumber}
            label={'Clinic Number'}
          />
          {/*  END    */}

          <View style={{marginTop: moderateScale(25)}}>
            <CustomButton
              onPress={() => {
                if (registerClinic.form.isValid) {
                  registerClinic.form.handleSubmit();
                } else {
                  Alert.alert(
                    'Incomplete Form',
                    'Please fill all required fields correctly to proceed.',
                  );
                  // Optionally touch all fields to show errors
                  Object.keys(registerClinic.form.values).forEach(field => {
                    registerClinic.form.setFieldTouched(field, true);
                  });
                }
              }}
              align={'center'}
              // disabled={!registerClinic.form.isValid}
              marginT={moderateScale(25)}
              title={'Continue'}
              fontSize={AppStyles.fontSize.normalSmall}
            />
          </View>
        </View>
      </ScrollView>
    </Layout>
  );
};

export default ClinicInfo;

const style = StyleSheet.create({
  view: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '50%',
  },
  stateWrapper: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: moderateScale(7),
    marginHorizontal: moderateScale(20),
    borderRadius: moderateScale(8),
    padding: moderateScale(15),
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '50%',
  },
  focus: {
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,
    backgroundColor: AppStyles.color.bluePrimary3,
  },
  back: {
    borderWidth: 1,
    marginHorizontal: scale(10),
    marginVertical: verticalScale(10),
    borderColor: AppStyles.color.bluePrimary,
    borderRadius: moderateScale(25),
    paddingLeft: scale(10),
    flexDirection: 'row',
    alignItems: 'center',
  },
  stateName: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    textAlign: 'center',
  },
});
