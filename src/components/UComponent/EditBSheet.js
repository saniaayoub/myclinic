import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  setLabTestObj,
  setPrescriptionObject,
  setRadiologyTestObj,
} from '../../redux/actions';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import {useDispatch, useSelector} from 'react-redux';
import {useApi} from '../../api';
import {validation} from '../../api/customtest';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';
import Icon from '../../screens/Hannan/Component/Icon';
import CustomButton from '../Button';
import FormRemarks from '../formRemarks';
import DropdownComponent from '../SearchableDropdown';

const EditBSheet = ({
  editTitle,
  editLabs,
  placeholderDropdDown,
  placeholderDosage,
  placeholderRemarks,
  placeholderdurationNumber,
  wholeDuration,
  onPressDuration,
  selectedFrequencies = [],
  medIconName,
  testTitle,
  TestLabel,
  placeholderDropdDownMedType,
  radiologyAccess,
  onPressAddMedicineSave,
  addMedicineValueDuration,
  onChangeTextAddMedicineDuration,
  onStateChange,
  onPressTest,
  medicationDuplicate,
  setMedicationDuplicate,
  show,
  selectedDuration,
  durationTime,
  disable,
  filled,
  labs,
  setlab,
  radios,
  setRadios,
}) => {
  const dispatch = useDispatch();

  const {prescription, labTestList, medicines, radioList} = useSelector(
    state => state.auth,
  );
  const api = useApi();
  const inputRef = useRef();
  // Set initial status based on selected frequencies
  const initialTimes = [
    {id: 1, label: 'Morning', status: false},
    {id: 2, label: 'Noon', status: false},
    {id: 3, label: 'Evening', status: false},
    {id: 4, label: 'Night', status: false},
    {id: 5, label: 'SOS', status: false},
  ];

  // MEDICINE TYPE
  const medicineType = [
    {label: 'Capsule', value: '1'},
    {label: 'Cream', value: '2'},
    {label: 'Drop', value: '3'},
    {label: 'Dry Suspension', value: '4'},
    {label: 'Elixir', value: '5'},
    {label: 'Emulgel', value: '6'},
    {label: 'Inhaler', value: '7'},
    {label: 'Gel', value: '8'},
    {label: 'IM', value: '9'},
    {label: 'Infusion', value: '10'},
    {label: 'Injectable', value: '11'},
    {label: 'Injection', value: '12'},
    {label: 'IV', value: '13'},
    {label: 'Jelly', value: '14'},
    {label: 'Liquid', value: '15'},
    {label: 'Lotion', value: '16'},
    {label: 'Mouthwash Solution', value: '17'},
    {label: 'Nebulizer', value: '18'},
    {label: 'Ointment', value: '19'},
    {label: 'Oral', value: '20'},
    {label: 'Oral Gel', value: '21'},
    {label: 'Oral Solution', value: '22'},
    {label: 'Powder', value: '23'},
    {label: 'Sachet', value: '24'},
    {label: 'Softgel Capsule', value: '25'},
    {label: 'Solution', value: '26'},
    {label: 'Suppository', value: '27'},
    {label: 'Suspension', value: '28'},
    {label: 'Syrup', value: '29'},
    {label: 'Tablet', value: '30'},
    {label: 'Transdermal Patch', value: '31'},
    {label: 'Implant', value: '32'},
    {label: 'Patches', value: '33'},
    {label: 'Spray', value: '34'},
    {label: 'Mixture', value: '35'},
    {label: 'Toothpaste', value: '36'},
];


  const [searchQuery, setSearchQuery] = useState('');
  const [medications, setMedications] = useState([undefined]);
  const [radioRemarks, setRadioRemarks] = useState('');
  const [labRemarks, setLabRemarks] = useState('');
  const [searchQueryDosage, setSearchQueryDosage] = useState('');
  const [filteredMedications, setFilteredMedications] = useState(medications);
  const [labId, setLabId] = useState();
  const [radioId, setRadioId] = useState();
  const [medicineId, setMedicineId] = useState();
  const [medicineDetailId, setMedicineDetailId] = useState();
  const [searchQueryType, setSearchQueryType] = useState('');
  const [arr, setArr] = useState([]);
  const [filteredDosageUnit, setFilteredDosageUnit] = useState();
  const [remarks, setRemarks] = useState('');
  const [searchQuerylabTests, setSearchQuerylabTests] = useState('');
  const [lab, setLab] = useState([]);
  const [filteredlabTests, setFilteredlabTests] = useState(lab);
  const [isFocus, setIsFocus] = useState(false);
  const [selectedTimes, setSelectedTimes] = useState([]);
  const [frequencyList, setFrequencyList] = useState(['Morning']);
  const [searchQueryRadiologyTests, setSearchQueryRadiologyTests] =
    useState('');
  const [radiology, setRadiology] = useState([].concat(radiologyTests));
  const [filteredRadiologyTests, setFilteredRadiologyTests] =
    useState(radiology);
  const [medicationsType, setMedicationsType] = useState(
    [].concat(medicineType),
  );
  const [filteredMedicationsType, setFilteredMedicationsType] =
    useState(medicationsType);

  useEffect(() => {
    setSearchQueryDosage('');
    setFilteredDosageUnit('');
  }, [prescription]);

  useEffect(() => {
    //Medicine Edit
    filled?.medicineName ? setSearchQuery(filled?.medicineName) : null;
    filled?.medicineType ? setSearchQueryType(filled?.medicineType) : null;
    filled?.dosageUnitName
      ? setSearchQueryDosage(filled?.dosageUnitName)
      : null;
    filled?.remarks ? setRemarks(filled?.remarks) : null;
    filled?.medicineDetailId
      ? setMedicineDetailId(filled?.medicineDetailId)
      : null;
    filled?.medicineId ? setMedicineId(filled?.medicineId) : null;

    //Lab Edit
    filled?.testName ? setSearchQuerylabTests(filled?.testName) : null;
    filled?.remarks ? setLabRemarks(filled?.remarks) : null;
    filled?.testId ? setLabId(filled?.testId) : null;

    //Radiology Edit
    filled?.testName ? setSearchQueryRadiologyTests(filled?.testName) : null;
    filled?.remarks ? setRadioRemarks(filled?.remarks) : null;
    filled?.testId ? setRadioId(filled?.testId) : null;

    const initializedTimes = initialTimes?.map(time => ({
      ...time,
      status: selectedFrequencies?.includes(time?.label),
    }));
    setSelectedTimes(initializedTimes);

    const labelsWithTrueStatus = initializedTimes
      .filter(obj => obj?.status === true)
      .map(obj => obj?.label);
    setFrequencyList(labelsWithTrueStatus);
  }, []);

  useEffect(() => {
    if (medications?.length) {
      setFilteredMedications(medications);
    }
  }, [medications?.length]);

  useEffect(() => {
    var array = prescription?.medicineDetail?.filter(
      item => item?.medicineType === searchQueryType,
    );
    // console.log(prescription?.medicineDetail, searchQueryType, array, 'clled');
    setArr(array);
  }, [searchQueryType]);

  useEffect(() => {
    if (medicines?.length) {
      setMedications(medicines);
      setFilteredMedications(medications);
      setLab(labTestList);
      setFilteredlabTests(labTestList);
      setRadiology(radioList);
      setFilteredRadiologyTests(radioList);
    } else {
      getData();
    }
  }, []);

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
            console.log(res?.data?.body?.data?.medicines);
            setMedications(res?.data?.body?.data?.medicines);
            setFilteredMedications(res?.data?.body?.data?.medicines);
          },
        });
      })
      .catch(err => {
        console.log(err);
      });
    api
      .getTest()
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            var labT = [];
            var radT = [];
            res?.data?.body.forEach(test => {
              if (test.testTypeId === 1) {
                labT.push(test);
              } else if (test.testTypeId === 2) {
                radT.push(test);
              }
            });

            setLab(labT);
            setFilteredlabTests(labT);
            setRadiology(radT);
            setFilteredRadiologyTests(radT);
          },
        });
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

  const submitRadiology = () => {
    if (!searchQueryRadiologyTests) {
      return;
    }

    var data = {
      testId: radioId,
      remarks: radioRemarks,
      testName: searchQueryRadiologyTests,
    };

    if (disable) {
      //on Edit
      let temp = radios?.map(e => {
        if (e?.testName === searchQueryRadiologyTests) {
          return {...data};
        }
        return e;
      });
      setRadios(temp);
    } else {
      dispatch(setRadiologyTestObj(data));
    }
    onPressTest();
  };

  const submitLabTest = () => {
    if (!searchQuerylabTests) {
      return;
    }
    var data = {
      testId: labId,
      remarks: labRemarks,
      testName: searchQuerylabTests,
    };
    if (disable) {
      //on Edit

      let temp = labs?.map(e => {
        if (e?.testName === searchQuerylabTests) {
          return {...data};
        }
        return e;
      });
      setlab(temp);
    } else {
      //on Add

      dispatch(setLabTestObj(data));
    }

    onPressTest();
  };

  const submitData = () => {
    var data = {
      medicineId: medicineId,
      medicineDetailId: medicineDetailId,
      medicineName: searchQuery,
      medicineType: searchQueryType,
      dosageUnitName: searchQueryDosage,
      duration: wholeDuration ? wholeDuration : 'Day',
      durationCount: addMedicineValueDuration ? addMedicineValueDuration : 1,
      frequency: frequencyList,
      remarks: remarks,
    };
    if (disable) {
      //on Edit

      let temp = medicationDuplicate?.map(e => {
        if (e?.medicineName === searchQuery) {
          return {...data};
        }
        return e;
      });

      setMedicationDuplicate(temp);
    } else {
      //on Add
      if (medicationDuplicate?.length) {
        setMedicationDuplicate([...medicationDuplicate, data]);
      } else {
        setMedicationDuplicate([data]);
      }
      dispatch(setPrescriptionObject(null));
      onChangeTextAddMedicineDuration('');
    }
  };

  const handleSearchQueryChangeType = searchQueryType => {
    setSearchQueryType(searchQueryType);
    // console.log(prescription?.medicineTypes, 'types');
    if (searchQueryType.length === 0) {
      setFilteredMedicationsType(prescription?.medicineTypes);
    } else {
      setFilteredMedicationsType(
        prescription?.medicineTypes?.filter(medicationType =>
          medicationType?.medicineType
            ?.toLowerCase()
            .includes(searchQueryType.toLowerCase()),
        ),
      );
    }
    onStateChange(searchQueryType, searchQuery, selectedTimes);
  };

  const handleSearchQueryChangeDosage = searchQueryDosage => {
    setSearchQueryDosage(searchQueryDosage);
    console.log(arr, 'dosage');
    if (searchQueryDosage.length === 0) {
      setFilteredDosageUnit(arr);
    } else {
      setFilteredDosageUnit(
        arr?.filter(medication =>
          medication?.dosageUnitName
            ?.toLowerCase()
            .includes(searchQueryDosage.toLowerCase()),
        ),
      );
    }
  };

  // LAB TEST
  const labTests = [
    {label: 'Basic Metabolic Panel', value: '7'},
    {label: 'Thyroid Test', value: '8'},
    {label: 'Complete Blood Count', value: '9'},
    {label: 'Urinalysis', value: '10'},
    {label: 'Prothrombin Time', value: '11'},
  ];

  //  RADIOLOGY TESTS
  const radiologyTests = [
    {label: 'CT scan', value: '7'},
    {label: 'MRI', value: '8'},
    {label: 'X Ray', value: '9'},
    {label: 'Ultrasound', value: '10'},
    {label: 'Bone scan', value: '11'},
  ];

  const handleSearchQueryChangelabTests = searchQuerylabTests => {
    setSearchQuerylabTests(searchQuerylabTests);

    if (searchQuerylabTests.length === 0) {
      setFilteredlabTests(lab);
    } else {
      setFilteredlabTests(
        lab.filter(labtest =>
          labtest.testName
            .toLowerCase()
            .includes(searchQuerylabTests.toLowerCase()),
        ),
      );
    }
  };

  const handleSearchQueryChangeRadiologyTests = searchQueryRadiologyTests => {
    setSearchQueryRadiologyTests(searchQueryRadiologyTests);

    if (searchQueryRadiologyTests?.length === 0) {
      setFilteredRadiologyTests(radiology);
    } else {
      setFilteredRadiologyTests(
        radiology?.filter(radiologytest =>
          radiologytest?.testName
            .toLowerCase()
            .includes(searchQueryRadiologyTests?.toLowerCase()),
        ),
      );
    }
  };
  const handleTimePress = id => {
    const updatedTimes = selectedTimes?.map(time =>
      time?.id === id ? {...time, status: !time?.status} : time,
    );
    setSelectedTimes(updatedTimes);
    // console.log(updatedTimes, 'up');

    const labelsWithTrueStatus = updatedTimes
      .filter(obj => obj?.status === true)
      .map(obj => obj?.label);
    setFrequencyList(labelsWithTrueStatus);
    // console.log(labelsWithTrueStatus, 'lts');
  };

  const Frequency = () => {
    return (
      <View>
        <Text
          style={[
            styles.inputLabelStyle,
            {
              marginTop: verticalScale(10),
              marginBottom: verticalScale(5),
            },
          ]}>
          Frequency
          <Text style={{color: AppStyles.color.danger}}>*</Text>
        </Text>
        <FlatList
          horizontal
          data={selectedTimes}
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item?.id?.toString()}
          renderItem={({item}) => (
            <TouchableOpacity
              style={[
                screenStyles.frequency,
                item.status
                  ? {
                      backgroundColor: AppStyles.color.bluePrimary,
                      alignItems: 'center',
                    }
                  : null,
              ]}
              onPress={() => {
                handleTimePress(item.id);
                console.log(item, 'item');
              }}>
              {item?.status && (
                <AntDesign
                  name="check"
                  size={moderateScale(18)}
                  color={AppStyles.color.white}
                />
              )}
              <Text
                style={[
                  screenStyles.textLabel,
                  item.status ? {color: AppStyles.color.white} : null,
                ]}>
                {item?.label}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  };
  const durations = [
    {id: 'Day', label: 'Day(s)'},
    {id: 'Week', label: 'Week(s)'},
    {id: 'Month', label: 'Month(s)'},
  ];
  const Days = () => {
    return (
      <ScrollView>
        {durations.map(duration => (
          <TouchableOpacity
            key={duration.id}
            style={[
              screenStyles.durationBox,
              durationTime === duration.id && {
                backgroundColor: AppStyles.color.bluePrimary3,
                borderColor: AppStyles.color.bluePrimary,
              },
            ]}
            onPress={() => selectedDuration(duration.id)}>
            <Text style={screenStyles.durationText}>{duration?.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  return (
    <>
      {editLabs ? (
        <View
          style={[
            styles.container,
            {
              flex: 1,
              padding: AppStyles.globalPads.all,
              justifyContent: 'space-between',
              marginTop: -moderateScale(20),
            },
          ]}>
          <ScrollView
            keyboardShouldPersistTaps={'handled'}
            showsVerticalScrollIndicator={false}>
            <View style={[styles.iconCircle, {alignSelf: 'center'}]}>
              {medIconName === 'radiology-box-outline' ? (
                <MaterialCommunityIcons
                  name={medIconName}
                  size={moderateScale(24)}
                  color={AppStyles.color.bluePrimary}
                />
              ) : (
                <Fontisto
                  name={medIconName}
                  size={moderateScale(24)}
                  color={AppStyles.color.bluePrimary}
                />
              )}
            </View>

            <Text style={screenStyles.editText}>{testTitle}</Text>

            {radiologyAccess ? (
              <DropdownComponent
                label={TestLabel}
                disabled={disable}
                placeholder={placeholderDropdDown}
                handleSearchQueryChange={handleSearchQueryChangeRadiologyTests}
                searchQuery={searchQueryRadiologyTests}
                filteredMedications={filteredRadiologyTests}
                onPress={value => {
                  setRadioId(value.testId);
                  setSearchQueryRadiologyTests(value.testName);
                }}
              />
            ) : (
              <DropdownComponent
                label={TestLabel}
                disabled={disable}
                placeholder={placeholderDropdDown}
                handleSearchQueryChange={handleSearchQueryChangelabTests}
                searchQuery={searchQuerylabTests}
                filteredMedications={filteredlabTests}
                onPress={value => {
                  setLabId(value.testId);
                  setSearchQuerylabTests(value.testName);
                }}
              />
            )}

            <FormRemarks
              label={'Remarks'}
              onChangeText={val => {
                if (radiologyAccess) {
                  setRadioRemarks(val);
                } else {
                  setLabRemarks(val);
                }
              }}
              height={moderateScale(100)}
              placeholderText={placeholderRemarks}
            />
            <CustomButton
              onPress={() => {
                radiologyAccess ? submitRadiology() : submitLabTest();
              }}
              title={'Save'}
              Width={'100%'}
            />
          </ScrollView>
        </View>
      ) : show ? (
        <Days />
      ) : (
        <View
          style={[
            styles.container,
            {
              flex: 1,
              paddingHorizontal: moderateScale(20),
              paddingTop: moderateScale(20),
              justifyContent: 'space-between',
              marginTop: -moderateScale(20),
            },
          ]}>
          <ScrollView
            keyboardShouldPersistTaps={'handled'}
            showsVerticalScrollIndicator={false}>
            <View style={[styles.iconCircle, {alignSelf: 'center'}]}>
              {editTitle === 'Add Medicine' ? (
                <MaterialCommunityIcons
                  name={medIconName}
                  size={moderateScale(24)}
                  color={AppStyles.color.bluePrimary}
                />
              ) : (
                <Fontisto
                  name={medIconName}
                  size={moderateScale(24)}
                  color={AppStyles.color.bluePrimary}
                />
              )}
            </View>
            <Text style={[screenStyles.editText, {marginTop: 0}]}>
              {disable ? 'Edit Medicine' : editTitle}
            </Text>

            {/* <DosageCard /> */}

            <View>
              <DropdownComponent
                isMedicine={true}
                handleSearchQueryChange={handleSearchQueryChange}
                searchQuery={filled?.medicineName ?? searchQuery}
                disabled={disable}
                filteredMedications={filteredMedications}
                onPress={value => {
                  console.log(value);
                  setSearchQuery(value?.medicineName);
                  setMedicineId(value?.medicineId);
                  dispatch(setPrescriptionObject(value));

                  setFilteredMedicationsType(value?.medicineTypes);
                  // setFilteredDosageUnit(value?.medicineDetail)
                }}
                placeholder={placeholderDropdDown}
                label={'Medicine Name'}
              />
              <DropdownComponent
                handleSearchQueryChange={handleSearchQueryChangeType}
                searchQuery={searchQueryType}
                isEditable={false}
                filteredMedications={
                  filteredMedicationsType?.length
                    ? filteredMedicationsType
                    : medicineType
                }
                onPress={value => {
                  if (value?.medicineType) {
                    setSearchQueryType(value?.medicineType);
                  } else {
                    setSearchQueryType(value?.label);
                  }
                }}
                placeholder={placeholderDropdDownMedType}
                label={'Medicine Type'}
              />
            </View>

            <View
              style={[
                screenStyles.inputView,
                {
                  alignItems: 'flex-start',
                  marginTop: moderateScale(5),
                },
              ]}>
              <View style={{width: '50%'}}>
                <DropdownComponent
                  placeholder={'Example 500mg'}
                  labelTitle={'Dosage Unit'}
                  steric={'abc'}
                  searchQuery={searchQueryDosage}
                  filteredMedications={filteredDosageUnit}
                  required={false}
                  onPress={val => {
                    setMedicineDetailId(val?.medicineDetailId);
                    setSearchQueryDosage(val.dosageUnitName);
                  }}
                  handleSearchQueryChange={handleSearchQueryChangeDosage}
                />
              </View>

              <View style={{width: '45%'}}>
                <Text style={screenStyles.text}>
                  Duration
                  <Text style={{color: AppStyles.color.danger}}>*</Text>
                </Text>

                <View
                  style={{
                    flexDirection: 'row',

                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      setIsFocus(true);
                    }}
                    style={{
                      width: '25%',
                      backgroundColor: addMedicineValueDuration
                        ? AppStyles.color.bluePrimary3
                        : AppStyles.color.inputbg,
                      borderRadius: moderateScale(8),
                      borderColor: addMedicineValueDuration
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.inputbg,
                      marginBottom: moderateScale(10),
                    }}>
                    <TextInput
                      onFocus={() => setIsFocus(true)}
                      onBlur={() => setIsFocus(false)}
                      ref={inputRef}
                      placeholderTextColor={'#838799'}
                      placeholder={placeholderdurationNumber}
                      value={addMedicineValueDuration}
                      onChangeText={onChangeTextAddMedicineDuration}
                      style={[
                        screenStyles.duration,
                        {
                          // paddingVertical:
                          //   isFocus || addMedicineValueDuration !== ''
                          //     ? moderateScale(13)
                          //     : moderateScale(15),
                          borderRadius: moderateScale(8),

                          height: moderateScale(54),
                          backgroundColor:
                            isFocus || addMedicineValueDuration !== ''
                              ? AppStyles.color.bluePrimary3
                              : AppStyles.color.inputbg,

                          borderColor:
                            isFocus || addMedicineValueDuration !== ''
                              ? AppStyles.color.bluePrimary
                              : AppStyles.color.inputbg,
                          borderWidth:
                            isFocus || addMedicineValueDuration !== '' ? 1 : 0,
                        },
                      ]}
                    />
                  </TouchableOpacity>

                  {/* <TouchableOpacity
                    onPress={onPressDuration}
                    style={[
                      styles.downArrow,
                      {
                        borderWidth: 1,
                        borderColor: wholeDuration
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.bordercol,
                        backgroundColor: wholeDuration
                          ? AppStyles.color.bluePrimary2
                          : AppStyles.color.bordercol,
                      },
                    ]}>
                    <Text
                      style={[
                        screenStyles.week,
                        {
                          backgroundColor: wholeDuration
                            ? AppStyles.color.bluePrimary2
                            : AppStyles.color.bordercol,
                        },
                      ]}>
                      {wholeDuration ? wholeDuration : 'Day'}
                    </Text>
                    <Feather name={'chevron-down'} size={20} />
                  </TouchableOpacity>  */}

                  <DropdownComponent
                    steric
                    viewStyle={{
                      marginLeft: moderateScale(7),
                      width: moderateScale(100),
                      justifyContent: 'center',
                      verticalAlign: 'center',
                    }}
                    isEditable={false}
                    placeholder={wholeDuration ? wholeDuration : 'Day'}
                    handleSearchQueryChange={() => {}}
                    searchQuery={wholeDuration}
                    filteredMedications={durations}
                    onPress={value => {
                      selectedDuration(value?.id);
                    }}
                  />
                </View>
              </View>
            </View>

            <Frequency />
            <FormRemarks
              labelValue={remarks}
              onChangeText={val => setRemarks(val)}
              label={'Remarks'}
              height={moderateScale(100)}
              placeholderText={placeholderRemarks}
            />
            <CustomButton
              title={'Save'}
              disabled={
                !searchQuery ||
                // !searchQueryDosage ||
                !searchQueryType ||
                !frequencyList?.length
              }
              onPress={() => {
                submitData();
                onPressAddMedicineSave();
              }}
              marginB={moderateScale(130)}
              Width={'100%'}
            />
          </ScrollView>
        </View>
      )}
    </>
  );
};

const screenStyles = StyleSheet.create({
  dosageCon: {
    justifyContent: 'space-between',
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1),
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    padding: moderateScale(15),
    marginBottom: scale(10),
  },
  frequency: {
    justifyContent: 'space-between',
    borderRadius: moderateScale(40),
    borderWidth: moderateScale(1),
    flexDirection: 'row',
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(6),
    paddingBottom: verticalScale(7),
    borderColor: AppStyles.color.greyoutline,
    marginRight: scale(5),
  },
  textLabel: {
    marginHorizontal: moderateScale(5),
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  add: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    marginLeft: scale(5),
  },
  inputView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(10),
  },
  dosage: {
    backgroundColor: AppStyles.color.inputbg,
    // padding: moderateScale(10),
    // paddingBottom:verticalScale(12),

    padding: moderateScale(11),
    paddingBottom: verticalScale(13),

    borderRadius: moderateScale(5),
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  duration: {
    backgroundColor: AppStyles.color.inputbg,
    // padding: moderateScale(12),

    // paddingBottom:verticalScale(12),
    // width: '25%',
    borderRadius: moderateScale(5),
    textAlign: 'center',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  week: {
    backgroundColor: AppStyles.color.inputbg,
    paddingVertical: moderateScale(11),
    paddingBottom: verticalScale(13),
    marginLeft: scale(8),
    width: '70%',
    borderRadius: moderateScale(5),
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  text: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
    marginBottom: verticalScale(3),
  },
  editText: {
    color: AppStyles.color.textColor,
    textAlign: 'center',
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
    marginVertical: verticalScale(10),
  },

  durationText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },

  durationBox: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginBottom: verticalScale(10),
    marginHorizontal: AppStyles.globalPads.all,
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
  },
});

export default EditBSheet;
