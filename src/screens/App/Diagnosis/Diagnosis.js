import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Image,
  Keyboard,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import {useApi} from '../../../api';
import {validation} from '../../../api/customtest';
import {AppStyles} from '../../../AppStyles';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import {PopUp} from '../../../components/Popup';
import DropdownComponent from '../../../components/SearchableDropdown';
import styles from '../../../GlobalStyles';
import Features from '../../Hannan/Component/Features';
import {useSelector} from 'react-redux';

const Diagnosis = ({route}) => {
  const data = route?.params?.data;
  const api = useApi();
  const {medicines} = useSelector(state => state.auth);
  const inputRef = useRef();
  const inputRef1 = useRef();
  const refRBSheet = useRef();
  const navigation = useNavigation();
  const [bottomSheetContent, setBottomSheetContent] = useState({
    title: '',
    image: null,
    labelTitle: '',
  });

  const [focus, setFocus] = useState(false);
  const [focus1, setFocus1] = useState(false);
  const [gameChanger, setGameChanger] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [diagnosisInput, setDiagnosisInput] = useState('');
  const [longTermArray, setLongTermArray] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [medications, setMedications] = useState([].concat(type));
  const [filteredMedications, setFilteredMedications] = useState(medications);
  const [items, setItems] = useState({});
  const [inputValue, setInputValue] = useState('');
  const [currentFeature, setCurrentFeature] = useState('');
  const [savedSymptoms, setSavedSymptoms] = useState([]);
  const [searchQueryPrevious, setSearchQueryPrevious] = useState('');
  const [prevMed, setprevMed] = useState([].concat(type));
  const [filteredprevMed, setFilteredprevMed] = useState(prevMed);
  const type = [
    {label: 'Generic', value: '7'},
    {label: 'Medicine', value: '8'},
  ];

  useEffect(() => {
    if (medicines?.length) {
      setMedications(medicines);
      setFilteredMedications(medicines);
      setFilteredprevMed(medicines);
    } else {
      getData();
    }
  }, []);

  const featuresData = [
    {
      type: 'drugAllergy',
      rbheading: 'Drug Allergy',
      title: 'Drug Allergies',
      image: require('../../../assets/images/bluepill_off.png'),
    },
    {
      type: 'longTermConditions',
      rbheading: 'Condition(s)',
      title: 'Long-Term Conditions',
      image: require('../../../assets/images/blueacute.png'),
    },
    {
      type: 'previousServices',
      rbheading: 'Service(s)',
      title: 'Previous Service(s)',
      image: require('../../../assets/images/bluestethoscope.png'),
    },
    {
      type: 'disability',
      rbheading: 'Disability',
      title: 'Disabilities',
      image: require('../../../assets/images/blueblind.png'),
    },
    {
      type: 'previousMedications',
      rbheading: 'Medicine',
      title: 'Previous Medications',
      image: require('../../../assets/images/blueprescriptions.png'),
    },
  ];

  const essentialsData = [
    {
      title: 'Vitals',
      subTitle: 'Blood Pressure, Heart Rate, Temperature ...',
      image: require('../../../assets/images/vital_signs.png'),
      onPress: () => navigation.navigate('confirmvitals', {data: data}),
    },
    {
      type: 'Symptoms',
      rbheading: 'Symptoms',
      title: 'Symptoms',
      image: require('../../../assets/images/blueconditions.png'),
    },
  ];

  const getData = () => {
    api
      .getMedicines({
        search: '',
        pageNumber: 1,
        pageSize: 8000,
      })
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            if (res?.data?.body?.data?.medicines !== undefined) {
              setMedications(res?.data?.body?.data?.medicines);
              setprevMed(res?.data?.body?.data?.medicines);
              setFilteredMedications(res?.data?.body?.data?.medicines);
              setFilteredprevMed(res?.data?.body?.data?.medicines);
            }
          },
        });
      })
      .catch(err => {
        console.log(err);
      });
  };

  const saveAPIHit = () => {
    if (items && items[currentFeature]) {
      let originalArray = items[currentFeature];
      let transformedArray;

      if (!Array.isArray(originalArray)) {
        originalArray = [originalArray];
      }

      if (
        currentFeature === 'drugAllergy' ||
        currentFeature === 'previousMedications'
      ) {
        transformedArray = originalArray.map(value => ({
          medicineName: value,
          genericName: 'Generic',
          isGenericName: true,
        }));
      } else {
        transformedArray = originalArray.map(value => ({dataValue: value}));
      }

      if (currentFeature === 'longTermConditions') {
        api
          .addLongTermCondition({
            patientId: data?.patientId,
            data: transformedArray,
          })
          .then(res => {
            console.log(res?.data, 'LongTerm Api HITTTTTTTTT');
            setSuccessMessage(currentFeature);
            setGameChanger(true);
          })
          .catch(err => {
            console.log(err, 'err');
          });
      } else if (currentFeature === 'drugAllergy') {
        api
          .addDrugAllergy({
            patientId: data?.patientId,
            data: transformedArray,
          })
          .then(res => {
            console.log(res?.data, 'DrugAllergy API');
            setSuccessMessage(currentFeature);
            setGameChanger(true);
          })

          .catch(err => {
            console.log(err, 'err');
          });
      } else if (currentFeature === 'previousMedications') {
        api
          .addPreviousMedication({
            patientId: data?.patientId,
            data: transformedArray,
          })
          .then(res => {
            console.log(res?.data, 'Previous Medication Api');
            setSuccessMessage(currentFeature);
            setGameChanger(true);
          })
          .catch(err => {
            console.log(err, 'err');
          });
      } else if (currentFeature === 'previousServices') {
        api
          .addPreviousService({
            patientId: data?.patientId,
            data: transformedArray,
          })
          .then(res => {
            console.log(res?.data, 'Previous Services Api');
            setSuccessMessage(currentFeature);
            setGameChanger(true);
          })
          .catch(err => {
            console.log(err, 'err');
          });
      } else if (currentFeature === 'disability') {
        api
          .addDisability({
            patientId: data?.patientId,
            data: transformedArray,
          })
          .then(res => {
            console.log(res?.data, 'Disability Api');
            setSuccessMessage(currentFeature);
            setGameChanger(true);
          })
          .catch(err => {
            console.log(err, 'err');
          });
      } else if (currentFeature === 'Symptoms') {
        api
          .addSymptom({
            patientId: data?.patientId,
            data: transformedArray,
          })
          .then(res => {
            console.log(
              {
                patientId: data?.patientId,
                data: transformedArray,
              },
              'su,',
            );
            setSuccessMessage(currentFeature);
            setGameChanger(true);
          })
          .catch(err => {
            console.log(err, 'err');
          });
      }
    }
  };

  const diagnosisSubmit = () => {
    api
      .addDiagnosis({
        patientId: data?.patientId,
        data: [{dataValue: diagnosisInput}],
      })
      .then(res => {
        Alert.alert('Diagnosis added successfully');
        navigation.goBack();
      })
      .catch(err => {
        console.log(err, 'err');
      });
  };

  const handleSearchQueryChange = searchQuery => {
    setSearchQuery(searchQuery);

    if (searchQuery.length === 0) {
      setFilteredMedications(medications);
    } else {
      setFilteredMedications(
        medications?.filter(medication =>
          medication?.medicineName
            .toLowerCase()
            .includes(searchQuery.toLowerCase()),
        ),
      );
    }
  };

  const handleSearchQueryChangePrevious = searchQueryPrevious => {
    setSearchQueryPrevious(searchQueryPrevious);

    if (searchQueryPrevious.length === 0) {
      setFilteredprevMed(prevMed);
    } else {
      setFilteredprevMed(
        prevMed?.filter(medicationPrevious =>
          medicationPrevious?.medicineName
            .toLowerCase()
            .includes(searchQueryPrevious.toLowerCase()),
        ),
      );
    }
  };

  const handleAddItem = () => {
    if (currentFeature === 'Symptoms' && inputValue.trim()) {
      setSavedSymptoms([inputValue]);
      setItems({...items, [currentFeature]: inputValue});
      setInputValue('');
    } else if (currentFeature === 'drugAllergy' && searchQuery.trim()) {
      const updatedItems = {
        ...items,
        [currentFeature]: [...(items[currentFeature] || []), searchQuery],
      };
      setItems(updatedItems);
      setSearchQuery('');
    } else if (
      currentFeature === 'previousMedications' &&
      searchQueryPrevious.trim()
    ) {
      const updatedItems = {
        ...items,
        [currentFeature]: [
          ...(items[currentFeature] || []),
          searchQueryPrevious,
        ],
      };
      setItems(updatedItems);
      setSearchQueryPrevious('');
    } else {
      if (inputValue.trim()) {
        const updatedItems = {
          ...items,
          [currentFeature]: [...(items[currentFeature] || []), inputValue],
        };
        setItems(updatedItems);
        setInputValue('');
      }
    }
  };

  const handleDeleteItem = index => {
    const updatedItems = {
      ...items,
      [currentFeature]: items[currentFeature].filter((_, i) => i !== index),
    };
    setItems(updatedItems);
  };

  const closeBottomSheet = () => {
    refRBSheet.current.close();
  };

  const openBottomSheet = (feature, title, image, labelTitle) => {
    setBottomSheetContent({title, image, labelTitle});
    setCurrentFeature(feature);
    setGameChanger(false);
    setSuccessMessage('');
    refRBSheet.current.open();
  };

  const mainSave = () => {
    saveAPIHit();
  };

  const FeaturesComp = ({title, image, type, rbheading, subTitle, onPress}) => {
    return (
      <TouchableOpacity
        onPress={
          onPress
            ? onPress
            : () => {
                Keyboard.dismiss();
                openBottomSheet(type, title, image, rbheading);
              }
        }>
        <Features
          nodesc={'notshow'}
          mainTitle={title}
          image={image}
          mainViewStyle={{marginHorizontal: 0}}
          size={25}
          color={AppStyles.color.bluePrimary}
          titleStyle={{marginBottom: 2, marginLeft: 5}}
          subTitle={subTitle}
        />
      </TouchableOpacity>
    );
  };

  const handleKeyPress = ({nativeEvent}) => {
    if (nativeEvent.key === 'Enter') {
      // Handle the Enter key press
      console.log('Enter key pressed!');
      // For example, you could submit or clear the text
      // setText(''); // to clear the input
    }
  };

  return (
    <View style={[styles.container, style.mainView]}>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}>
        <Text style={style.medicalText}>Medical Information</Text>
        {featuresData.map((feature, index) => (
          <FeaturesComp
            key={index}
            type={feature.type}
            rbheading={feature.rbheading}
            title={feature.title}
            image={feature.image}
          />
        ))}
        <Text style={style.medicalText}>Diagnosis</Text>
        {essentialsData.map((essential, index) => (
          <FeaturesComp
            type={essential.type}
            rbheading={essential.rbheading}
            title={essential.title}
            subTitle={essential.subTitle}
            image={essential.image}
            onPress={essential.onPress}
          />
        ))}
        <TouchableOpacity
          onPress={() => {
            setFocus(true);
          }}
          style={styles.textAreaInput}>
          <TextInput
            value={diagnosisInput}
            onChangeText={text => setDiagnosisInput(text)}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            ref={inputRef}
            placeholder="Enter Diagnosis"
            placeholderTextColor={'#838799'}
            multiline={true}
            style={[
              styles.textArea,
              {
                backgroundColor: focus
                  ? AppStyles.color.bluePrimary3
                  : AppStyles.color.inputbg,
                borderColor: focus
                  ? AppStyles.color.bluePrimary
                  : AppStyles.color.inputbg,
                borderWidth: focus ? 1 : 0,
              },
            ]}
          />
        </TouchableOpacity>
        <RBSheeet
          refRBSheet={refRBSheet}
          onClose={() => {
            setGameChanger(false);
            setSuccessMessage('');
            setInputValue('');
            setFocus(false);
            setFocus1(false);
            setSearchQuery('');
            setSearchQueryPrevious('');
          }}
          height={
            gameChanger
              ? moderateScale(260)
              : currentFeature === 'Symptoms'
              ? moderateScale(420)
              : moderateScale(380)
          }>
          {gameChanger ? (
            PopUp({
              refRBSheet: refRBSheet,
              title: 'Success',
              btnText: 'Okay',
              icon: 'check',
              description: `${successMessage
                .replace(/([a-z])([A-Z])/g, '$1 $2')
                .replace(/^./, str =>
                  str.toUpperCase(),
                )} is added successfully`,
              function: closeBottomSheet,
            })
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: 'space-between',
                paddingTop: moderateScale(10),
              }}>
              <View>
                <View
                  style={{
                    backgroundColor: AppStyles.color.bluePrimary3,
                    alignSelf: 'center',
                    padding: moderateScale(12),
                    borderRadius: moderateScale(100),
                  }}>
                  <Image
                    source={bottomSheetContent.image}
                    style={{height: verticalScale(20), width: scale(20)}}
                    resizeMode="contain"
                  />
                </View>

                <Text
                  style={[
                    style.btText,
                    {
                      marginBottom:
                        bottomSheetContent?.title === 'Symptoms'
                          ? verticalScale(3)
                          : null,
                    },
                  ]}>
                  {bottomSheetContent?.title}
                </Text>

                {bottomSheetContent?.title === 'Drug Allergies' ? (
                  <View
                    style={{
                      paddingHorizontal: AppStyles.globalPads.all,
                      paddingTop: moderateScale(10),
                    }}>
                    <View>
                      <DropdownComponent
                        placeholder={'Enter Here'}
                        searchQuery={searchQuery}
                        labelTitle={'Drug Allergy'}
                        onSubmitEditing={handleAddItem}
                        filteredMedications={filteredMedications}
                        handleSearchQueryChange={handleSearchQueryChange}
                        onPress={value => setSearchQuery(value?.medicineName)}
                        isMedicine={true}
                      />
                    </View>
                  </View>
                ) : (
                  <View>
                    {bottomSheetContent.title === 'Symptoms' ? (
                      <View style={style.symptom}>
                        {savedSymptoms.length > 0 ? (
                          <Text style={style.symptomtext}>{savedSymptoms}</Text>
                        ) : null}
                      </View>
                    ) : (
                      <Text style={style.labelText}>
                        {bottomSheetContent.labelTitle}
                      </Text>
                    )}
                    <TouchableOpacity
                      onPress={() => {
                        setFocus1(true);
                      }}>
                      {bottomSheetContent.title === 'Previous Medications' ? (
                        <View style={{paddingHorizontal: moderateScale(20)}}>
                          <DropdownComponent
                            steric={'ss'}
                            onSubmitEditing={handleAddItem}
                            searchQuery={searchQueryPrevious}
                            handleSearchQueryChange={
                              handleSearchQueryChangePrevious
                            }
                            onPress={value =>
                              setSearchQueryPrevious(value?.medicineName)
                            }
                            filteredMedications={filteredprevMed}
                            placeholder={'Enter Here'}
                            isMedicine={true}
                          />
                        </View>
                      ) : (
                        <TextInput
                          onFocus={() => setFocus1(true)}
                          onBlur={() => setFocus1(false)}
                          ref={inputRef1}
                          value={inputValue}
                          onChangeText={setInputValue}
                          placeholder="Enter Here"
                          onSubmitEditing={handleAddItem}
                          // multiline
                          onKeyPress={handleKeyPress}
                          style={[
                            styles.dropDownInput,

                            {
                              height:
                                bottomSheetContent.title === 'Symptoms'
                                  ? verticalScale(120)
                                  : null,
                              textAlignVertical:
                                bottomSheetContent.title === 'Symptoms'
                                  ? 'top'
                                  : null,
                              backgroundColor: focus1
                                ? AppStyles.color.bluePrimary3
                                : AppStyles.color.inputbg,

                              paddingVertical: moderateScale(15),
                              borderColor: focus1
                                ? AppStyles.color.bluePrimary
                                : AppStyles.color.inputbg,
                              borderWidth: focus1 ? 1 : 0,
                            },
                          ]}
                        />
                      )}
                    </TouchableOpacity>
                  </View>
                )}

                {bottomSheetContent.title === 'Symptoms' ? null : (
                  <TouchableOpacity
                    onPress={handleAddItem}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginHorizontal: scale(20),
                      marginTop: verticalScale(10),
                    }}>
                    <Feather
                      name={'plus'}
                      size={20}
                      color={AppStyles.color.bluePrimary}
                    />
                    <Text style={style.addAnother}>Add Another</Text>
                  </TouchableOpacity>
                )}

                {bottomSheetContent.title === 'Symptoms' ? null : (
                  <ScrollView
                    showsHorizontalScrollIndicator={false}
                    horizontal={true}
                    keyboardShouldPersistTaps={'handled'}
                    contentContainerStyle={{
                      paddingLeft: scale(10),
                      paddingRight: scale(20),
                    }}>
                    {(items[currentFeature] || []).map((item, index) => (
                      <View
                        key={index}
                        style={{
                          marginLeft: moderateScale(10),
                          paddingHorizontal: scale(10),
                          borderWidth: 1,
                          backgroundColor: AppStyles.color.bluePrimary3,
                          borderColor: AppStyles.color.bluePrimary3,
                          flexDirection: 'row',
                          alignItems: 'center',
                          borderRadius: moderateScale(100),
                          marginTop: verticalScale(10),
                        }}>
                        <Text style={style.itemStyle}>{item}</Text>
                        <TouchableOpacity
                          onPress={() => handleDeleteItem(index)}
                          style={{
                            backgroundColor: AppStyles.color.bluePrimary,
                            borderRadius: moderateScale(100),
                            marginLeft: scale(8),
                            alignSelf: 'center',
                            padding: moderateScale(1),
                          }}>
                          <Entypo
                            name={'cross'}
                            color={'white'}
                            size={moderateScale(15)}
                          />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </ScrollView>
                )}
              </View>
              <View
                style={[
                  style.buttonView,
                  {marginHorizontal: scale(20), marginTop: verticalScale(25)},
                ]}>
                <CustomButton
                  onPress={() => refRBSheet.current.close()}
                  title={'Back'}
                  color={'white'}
                  Width={wp(42)}
                  borderColor={AppStyles.color.greyoutline}
                />
                <CustomButton
                  onPress={() => {
                    mainSave(), handleAddItem();
                  }}
                  title={'Save'}
                  disabled={
                    !inputValue &&
                    !(items[currentFeature] && items[currentFeature].length > 0)
                  }
                  Width={wp(42)}
                />
              </View>
            </View>
          )}
        </RBSheeet>
      </ScrollView>

      <View style={style.buttonView}>
        <CustomButton
          title={'Back'}
          color={'white'}
          Width={wp(42)}
          borderColor={AppStyles.color.greyoutline}
          onPress={() => {
            navigation.goBack();
          }}
        />

        <CustomButton
          title={'Save'}
          onPress={() => diagnosisSubmit()}
          disabled={!diagnosisInput}
          Width={wp(42)}
        />
      </View>
    </View>
  );
};

export default Diagnosis;

const style = StyleSheet.create({
  mainView: {
    paddingHorizontal: AppStyles.globalPads.all,
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10),
  },
  medicalText: {
    fontFamily: AppStyles.fontTypes.semiBold,
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
  },
  buttonView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: verticalScale(20),
  },

  btText: {
    textAlign: 'center',
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.normal,
    marginTop: verticalScale(5),
  },
  labelText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    paddingHorizontal: scale(20),
    marginTop: verticalScale(8),
  },
  addAnother: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  itemStyle: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    marginBottom: verticalScale(3),
  },

  typeText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  successMessage: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: AppStyles.color.placeholder,
    marginTop: verticalScale(5),
    marginBottom: verticalScale(15),
  },

  symptomtext: {
    borderWidth: 1,
    borderColor: '#DCDEE6',
    marginHorizontal: scale(20),
    marginVertical: verticalScale(10),
    padding: moderateScale(10),
    borderRadius: moderateScale(10),
    color: '#6B6F80',
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
  },
});
