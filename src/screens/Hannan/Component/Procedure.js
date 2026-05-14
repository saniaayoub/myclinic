import React, {useEffect, useState} from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import Fontawesome5 from 'react-native-vector-icons/FontAwesome5';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import {useApi} from '../../../api';
import {useNavigation} from '@react-navigation/native';
import {setAppointData} from '../../../redux/actions';
import {groupAndCountServices} from '../../../utils/functions';

const Procedure = ({
  fee,
  additionalFee,
  onStateChange,
  setOpd,
  isOpd,
  refRBSheet,
  dateObj,
}) => {
  const api = useApi();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {clinicDetails, appointData, index, role} = useSelector(
    state => state.auth,
  );
  const [feeTypes, setFeeTypes] = useState(fee);
  const [count, setCount] = useState(Number);
  const [addFeeTypes, setAddFeeTypes] = useState(additionalFee);
  const [show, setShow] = useState(false);
  const [saveOpdHere, setSaveOpdHere] = useState(isOpd);

  useEffect(() => {
    if (fee?.length <= 0) {
      const useless = [
        {
          serviceName: 'OPD',
          serviceFees:
            role == 'Doctor'
              ? clinicDetails[0]?.clinicFees
              : clinicDetails[index]?.clinicFees,
        },
      ];
      setFeeTypes(useless);
    }
  }, []);

  useEffect(() => {
    getAddFees();
  }, []);

  useEffect(() => {
    submit();
  }, [count]);

  useEffect(() => {
    submit();
  }, [feeTypes]);

  const getAddFees = () => {
    api
      .getAdditionalFees(false)
      .then(res => {
        if (fee) {
          console.log(fee, 'old');
          let temp = fee;
          // const groupedServices = groupAndCountServices(fee);
          setFeeTypes(fee);
          console.log(fee, 'new');
          let filteredArray = res?.data?.body;
          setAddFeeTypes(filteredArray);

          let check = false;
          temp.map(e => {
            if (e?.serviceName == 'OPD') {
              // console.log('in');
              check = true;
            }
          });

          if (!check) {
            setAddFeeTypes([
              {
                serviceName: 'OPD',
                serviceFees:
                  role == 'Doctor'
                    ? clinicDetails[0]?.clinicFees
                    : clinicDetails[index]?.clinicFees,
              },
              ...filteredArray,
            ]);
          }
        } else {
          setAddFeeTypes(res?.data?.body);
        }
      })
      .catch(err => {
        console.log(err, 'errr');
      });
  };

  const submit = () => {
    let isOpd = false;
    let temp = [];

    feeTypes?.forEach(e => {
      if (e?.serviceName == 'OPD') {
        isOpd = true;
      }
    });
    let filterd = feeTypes?.filter(e => e?.serviceName !== 'OPD');
    temp = filterd.flatMap(service =>
      service.serviceId !== null
        ? Array(service.count).fill(service.serviceId)
        : [],
    );

    onStateChange(count, feeTypes, temp);
    // console.log(count, feeTypes, temp, isOpd, 'check');
  };

  const addAdditionalFees = item => {
    let temp = [];
    if (item?.serviceName === 'OPD') {
      temp = addFeeTypes.filter(e => e?.serviceName !== 'OPD');
      setAddFeeTypes(temp);
    }

    if (item?.serviceName === 'OPD') {
      setFeeTypes([item, ...feeTypes]);
      setOpd(true);
      setSaveOpdHere(true);

      temp = addFeeTypes.filter(e => e?.serviceName !== 'OPD');
      setAddFeeTypes(temp);
    } else {
      let index = feeTypes.findIndex(e => e?.serviceId === item?.serviceId);
      if (index != -1) {
        let temp = feeTypes?.map((e, i) => {
          if (i === index) {
            return {...e, count: e?.count + 1};
          } else {
            return e;
          }
        });
        // console.log(temp, item, 'add3');
        // temp[index].count = temp[index].count + 1;
        setFeeTypes(temp);

        let amount = calculateTotal(temp);
        setCount(amount?.toLocaleString());
      } else {
        setFeeTypes([...feeTypes, {...item, count: 1}]);
        let amount = calculateTotal([...feeTypes, {...item, count: 1}]);
        setCount(amount?.toLocaleString());
      }
    }
  };

  const calculateTotal = services => {
    return services?.reduce((total, service) => {
      // Use 1 as the default count if not provided
      const count = service.count || 1;
      const itemTotal = service.serviceFees * count;
      return total + itemTotal;
    }, 0);
  };

  const remAdditionalFees = (item, index) => {
    let temp = [];

    let temp2;
    if (item?.serviceName === 'OPD') {
      temp2 = item;
      setAddFeeTypes([temp2, ...addFeeTypes]);
      setOpd(false);
      setSaveOpdHere(false);
    }

    temp = [...feeTypes];
    if (item?.count > 1) {
      temp = feeTypes?.map((e, i) => {
        if (i === index) {
          return {...e, count: e?.count - 1};
        } else {
          return e;
        }
      });
    } else {
      temp.splice(index, 1);
    }

    setFeeTypes([...temp]);

    let amount = calculateTotal([...temp]);
    setCount(amount?.toLocaleString());
  };

  const serviceToggle = () => {
    setShow(!show);
  };

  return (
    <View>
      <View style={styles.procedureView}>
        <TouchableOpacity onPress={serviceToggle} style={styles.serviceView}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            {/* <Image source={require('../../../assets/images/service.png')} style={styles.serviceImage} />
        
        
        */}

            <View
              style={{
                backgroundColor: AppStyles.color.bluePrimary3,
                paddingVertical: verticalScale(10),
                paddingHorizontal: scale(10),
                borderRadius: moderateScale(100),
              }}>
              <Fontawesome5
                name={'stethoscope'}
                color={AppStyles.color.bluePrimary}
                size={20}
              />
            </View>

            <Text style={styles.serviceText}>Service(s)</Text>
          </View>
          <View>
            {show ? (
              <Feather
                name="chevron-down"
                size={20}
                color={AppStyles.color.placeholder}
              />
            ) : (
              <Feather
                name="chevron-right"
                size={20}
                color={AppStyles.color.placeholder}
              />
            )}
          </View>
        </TouchableOpacity>

        {show && (
          <View>
            {
              <FlatList
                data={feeTypes}
                horizontal={true}
                showsHorizontalScrollIndicator={true}
                style={[
                  styles.flatlist,
                  {
                    marginTop: moderateScale(10),
                  },
                ]}
                renderItem={({item, index}) => (
                  <TouchableOpacity style={styles.opdstyleView}>
                    <Text style={styles.opdTextStyle}>
                      {item?.serviceName} (
                      {item?.serviceFees
                        ? item?.serviceFees.toLocaleString()
                        : item?.grossAmount.toLocaleString()}
                      ){' '}
                      {item?.count > 1
                        ? ` x${item?.count?.toLocaleString()}`
                        : null}
                    </Text>
                    <View
                      style={{
                        alignSelf: 'center',
                        marginLeft: moderateScale(10),
                      }}>
                      <TouchableOpacity
                        onPress={() => remAdditionalFees(item, index)}>
                        {item?.count > 1 ? (
                          <Entypo
                            name={'circle-with-minus'}
                            color={AppStyles.color.bluePrimary}
                            size={moderateScale(20)}
                            solid
                          />
                        ) : (
                          <Entypo
                            name={'circle-with-cross'}
                            color={AppStyles.color.bluePrimary}
                            size={moderateScale(20)}
                            solid
                          />
                        )}
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                )}
              />
            }

            <View style={styles.includeView}>
              <View>
                <Text style={styles.serviceText}>Include More</Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  refRBSheet?.current?.close();
                  navigation.navigate('AddFee', {
                    func: setFeeTypes,
                    func2: setAddFeeTypes,
                    addFeeTypes: addFeeTypes,
                    feeTypes: feeTypes,
                    from: 'appointment',
                  });
                  let temp = feeTypes?.filter(e => e?.serviceName !== 'OPD');
                  // temp = temp?.map(e => e?.serviceId);
                  console.log(temp, 'hgh');

                  refRBSheet?.current?.close();
                  dispatch(
                    setAppointData({
                      ...appointData,
                      isOpd: saveOpdHere,
                      additionalFee: temp,
                      dateObj: dateObj,
                    }),
                  );

                  console.log(dateObj, 'dated');
                }}
                style={styles.addServiceView}>
                <Entypo
                  name={'plus'}
                  size={27}
                  color={AppStyles.color.bluePrimary}
                  style={{marginRight: 5}}
                />
                <Text style={styles.addService}>Create New</Text>
              </TouchableOpacity>
            </View>

            {
              <FlatList
                data={addFeeTypes}
                // keyExtractor={item => item.id.toString()}
                horizontal={true}
                // numColumns={2}
                style={styles.flatlist}
                renderItem={({item}) => (
                  <View style={[styles.includeServiceView]}>
                    <TouchableOpacity
                      style={{
                        borderRadius: moderateScale(30),
                        marginLeft: moderateScale(10),
                        marginTop: 1,
                      }}
                      onPress={() => addAdditionalFees(item)}>
                      <Text style={[styles.includeText]}>
                        {item?.serviceName} ({' '}
                        {item?.serviceFees
                          ? item?.serviceFees.toLocaleString()
                          : item?.grossAmount.toLocaleString()}
                        )
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              />
            }
          </View>
        )}
      </View>
    </View>
  );
};

export default Procedure;

const styles = StyleSheet.create({
  flatlist: {
    marginHorizontal: scale(20),
  },

  serviceView: {
    marginHorizontal: scale(12),
    // marginTop: scale(20),
    // marginBottom: scale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  serviceText: {
    marginLeft: scale(5),
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  opdstyleView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppStyles.color.bluePrimary3,
    paddingVertical: moderateScale(4),
    borderRadius: 20,
    marginRight: moderateScale(10),
    marginBottom: moderateScale(10),
    paddingHorizontal: moderateScale(10),
  },
  opdTextStyle: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    marginBottom: moderateScale(2),
  },
  includeView: {
    marginHorizontal: scale(12),
    marginVertical: verticalScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  addService: {
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
    color: AppStyles.color.bluePrimary,
  },
  addServiceView: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(20),
  },
  includeServiceView: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: AppStyles.color.greyoutline,
    marginBottom: moderateScale(8),
    marginRight: moderateScale(10),
    borderRadius: 20,
    paddingBottom: moderateScale(4),
    paddingRight: moderateScale(15),
    paddingLeft: moderateScale(5),
  },
  includeText: {
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },

  procedureView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    marginTop: verticalScale(5),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(10),
  },
});
