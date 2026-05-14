import {Layout, Text} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {moderateScale, verticalScale} from 'react-native-size-matters';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import SearchBar from '../../../components/searchBar';
import useGetPatients from '../../../hooks/useGetPatients';
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {windowHeight} from '../../../utils/Dimensions';
import ClinicInfo from '../../Auth/ClinicInfo';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import { formatMobileNumber } from '../../../utils/numFormatter';

var reg = new RegExp(/^\d+$/);

const PatientsData = ({navigation}) => {
  const patients = useGetPatients();
  const [clicked, setClicked] = useState(false);
  const flatistRef = useRef();
  const {loader, patientsList, totalPatients} = useSelector(
    state => state.auth,
  );


console.log("PATIENTSSSSSSSSS", patients);

console.log("CHECKINGGGGGGGGGG",patientsList);



  useEffect(() => {
    TypeCheck();
  }, [patients.searchValue]);

  useFocusEffect(
    React.useCallback(() => {
      if (patients?.pageNumber > 1) {
        patients?.fetch();
      }
      return () => {
        // Do something when the screen is unfocused
        // Useful for cleanup functions
      };
    }, [patients?.pageNumber]),
  );

  const TypeCheck = () => {
    let str = patients.searchValue;
    if (!str) {
      patients.setType('');
      return;
    }
    if (reg.test(str)) {
      patients?.setType(true);
    } else {
      patients?.setType(false);
    }
  };

  const onCancel = () => {
    if (patients?.pageNumber !== 1) {
      patients?.setPageNumber(1);
    } else {
      patients?.fetch(true);
    }
  };

  const handleLoadMore = () => {
    if (patients.pageNumber < patients?.totalPages) {
      patients.setPageNumber(patients?.pageNumber + 1);
    }
  };

  const onRefresh = () => {
    patients.setPageNumber(1);
    patients.setTotalPages(1);
    patients.fetch(true, 1);
    patients?.setType('');
  };

  const RenderFooter = () => {
    return patients?.loading && patients.pageNumber > 1 ? (
      <View style={{bottom: 20}}>
        <ActivityIndicator size={'small'} color={AppStyles.color.bluePrimary} />
      </View>
    ) : null;
  };

  const renderItem = ({item}) => {
    let elem = item;
    // console.log(patients.type, 'type');
    return patients?.type === true ? (
      <RenderCard2
        mobileNo={elem?.cellNumber}
        name={elem?.patientsData?.map(e => {
          return e.name;
        })}
        patientsLength={elem?.patientCount}
        patients={elem?.patientsData}
        TotalAmount={elem?.totalNetAmount}
        patientCount={elem?.patientCount}
      />
     ) : patients?.type === false ? (
      elem?.patientsData?.length === 1 ? (
        <RenderCard3
          patientsLength={elem?.patientCount}
          patients={elem?.patientsData}
          mobileNo={elem?.cellNumber}
          name={elem?.patientsData[0]?.name}
          TotalAmount={elem?.patientsData[0]?.patientNetAmount}
          patientID={elem?.patientsData[0]?.id}
          age={elem?.patientsData[0]?.age}
          gender={elem?.patientsData[0]?.gender}
        />
      ) : (
        elem?.patientsData.map((e, i) => {
          return (
            <RenderCard3
              key={i}
              mobileNo={elem?.cellNumber}
              name={e?.name}
              TotalAmount={e?.totalNetAmount}
              age={e?.age}
              gender={e?.gender}
              patientID={e?.id}
            />
          );
        })
      )



    ) : (
      

<RenderCard6
  mobileNo={elem?.cellNumber}
  patients={elem?.patientsData}
  patientCount={elem?.patientCount}
/>

    );






  };

  const RenderCard3 = ({mobileNo, name, patientsLength, patients}) => {
    return (
      <Layout>
        {/* <TouchableOpacity
          onPress={() =>
            navigation.navigate('PatientsSummary', {
              patientsData: patients,
              mobileNumber: mobileNo,
              patientsLength: patientsLength,
            })
          }
          style={[styless.searchCard]}>
          <View>
            <View style={{flexDirection: 'row', marginTop: moderateScale(10)}}>
              <Text
                style={[
                  styles.H2,
                  {
                    fontSize: AppStyles.fontSize.HSmall,
                    width: '60%',
                  },
                ]}>
               
                {formatMobileNumber(mobileNo)}
              </Text>
              <View style={{width: '40%'}}>
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      alignSelf: 'flex-end',
                      paddingRight: AppStyles.globalPads.onlyRight,
                      alignItems: 'center',
                      marginTop: moderateScale(5),
                    },
                  ]}>
                  <Text
                    style={[
                      styles.t1,
                      {
                        color: AppStyles.color.placeholder,
                        fontFamily: AppStyles.fontTypes.regular,
                        fontWeight: '400',
                      },
                    ]}>
                    {patients?.length}{' '}
                    {patientsLength > 1 ? 'Patients' : 'Patient'}
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={[
                {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  // marginTop: AppStyles.globalPads.all,
                },
              ]}>
              <View style={{paddingLeft: AppStyles.globalPads.onlyLeft}}>
                <Text
                  style={[
                    styles.t1,
                    {
                      color: AppStyles.color.placeholder,
                      fontWeight: '400',
                      fontFamily: 'NotoSans-Regular',
                      paddingLeft: 0,
                      flexWrap: 'nowrap',
                    },
                  ]}>
                  {name.substring(0, 1).toUpperCase() +
                    name.substring(1, name?.length)}
                </Text>
              </View>

              <View
                style={[
                  {
                    alignSelf: 'flex-end',
                    paddingRight: AppStyles.globalPads.onlyRight,
                    marginBottom: moderateScale(5),
                  },
                ]}>
                <AntDesign
                  name="arrowright"
                  size={moderateScale(24)}
                  color={AppStyles.color.bluePrimary}
                />
              </View>
            </View>
          </View>
        </TouchableOpacity> */}
        <View style={styless.box}>
        <View style={styles.justifyBetween}>
        <Text style={styless.cellnumber}>
          {formatMobileNumber(mobileNo)}
        </Text>
        <Text style={styless.patient}>
          {patientsLength} Patient
        </Text>
      </View>


      <ScrollView
        horizontal
        contentContainerStyle={styless.row}
        showsHorizontalScrollIndicator={false}
      >
        {patients?.map((e, i) => {
          const EMR = `${e?.emrNo?.slice(0, 3)}/${e?.emrNo?.slice(-8)}`;
          return (
            <TouchableOpacity
              style={styless.detailBox}
              key={i}
        

   onPress={() =>
           navigation.navigate('PatientsHistory', {
                  singlePatient: e,
                  mobileNumber: mobileNo,
                  patientId: e?.id,
                  patientsLength: patientsLength,
                  patientsData: patients,
                  patientName: e.name,
                })
          }




            >
              <Text style={styless.name}>{e?.name}</Text>
              <Text style={styless.emr}>Emr No: {EMR}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>



</View>


      </Layout>
    );
  };

  
  
  // const RenderCard6 = ({mobileNo, name, patientsLength, patients}) => {
  //   const nameString = name.join(', ');

  //   return (
  //     <Layout>
  //       <TouchableOpacity
  //         onPress={() =>
  //           navigation.navigate('PatientsSummary', {
  //             patientsData: patients,
  //             mobileNumber: mobileNo,
  //             patientsLength: patientsLength,
  //           })
  //         }
  //         style={[styless.searchCard]}>
  //         <View>
  //           <View style={{flexDirection: 'row', marginTop: moderateScale(10)}}>
  //             <Text
  //               style={[
  //                 styles.H2,
  //                 {
  //                   fontSize: AppStyles.fontSize.HSmall,
  //                   width: '60%',
  //                 },
  //               ]}>
  //           {formatMobileNumber(mobileNo)}
  //               {/* 0{mobileNo.toString().substring(3, 6)}{' '}
  //               {mobileNo.toString().substring(6, 9)}{' '}
  //               {mobileNo.toString().substring(9, 13)} */}
  //             </Text>
  //             <View style={{width: '40%'}}>
  //               <View
  //                 style={[
  //                   {
  //                     flexDirection: 'row',
  //                     alignSelf: 'flex-end',
  //                     paddingRight: AppStyles.globalPads.onlyRight,
  //                     alignItems: 'center',
  //                     marginTop: moderateScale(5),
  //                   },
  //                 ]}>
  //                 <Text
  //                   style={[
  //                     styles.t1,
  //                     {
  //                       color: AppStyles.color.placeholder,
  //                       fontFamily: AppStyles.fontTypes.regular,
  //                       fontWeight: '400',
  //                     },
  //                   ]}>
  //                   {patients?.length}{' '}
  //                   {patientsLength > 1 ? 'Patients' : 'Patient'}
  //                 </Text>
  //               </View>
  //             </View>
  //           </View>
  //           <View
  //             style={{
  //               // flexDirection: 'row',
  //               // justifyContent: 'flex-start',
  //               overflow: 'hidden',
  //               marginRight: moderateScale(20),
  //             }}>
  //             <View
  //               style={{
  //                 flexDirection: 'row',
  //                 alignItems: 'center',
  //                 justifyContent: 'space-between',
  //                 paddingLeft: AppStyles.globalPads.onlyLeft,
  //                 flexWrap: 'nowrap',
  //                 overflow: 'hidden',
  //               }}>
  //               <View style={{width: '80%'}}>
  //                 <Text
  //                   style={[
  //                     styles.t1,
  //                     {
  //                       color: AppStyles.color.placeholder,
  //                       fontWeight: '400',
  //                       fontFamily: 'NotoSans-Regular',
  //                       paddingLeft: 0,
  //                       flexWrap: 'nowrap',
  //                     },
  //                   ]}>
  //                   {nameString.length > 20
  //                     ? `${nameString.substring(0, 20)} ...`
  //                     : nameString}
  //                 </Text>
  //               </View>
  //               <View>
  //                 <AntDesign
  //                   name={'arrowright'}
  //                   size={moderateScale(24)}
  //                   color={AppStyles.color.bluePrimary}
  //                 />
  //               </View>
  //             </View>
  //           </View>

           
  //         </View>

        
  //       </TouchableOpacity>
  //     </Layout>
  //   );
  // };


const RenderCard6 = ({ mobileNo, patients, patientCount }) => {
  return (
    <View style={styless.box}>
      <View style={styles.justifyBetween}>
        <Text style={styless.cellnumber}>
          {formatMobileNumber(mobileNo)}
        </Text>
        <Text style={styless.patient}>
          {patientCount} Patient
        </Text>
      </View>

      <ScrollView
        horizontal
        contentContainerStyle={styless.row}
        showsHorizontalScrollIndicator={false}
      >
        {patients?.map((e, i) => {
          const EMR = `${e?.emrNo?.slice(0, 3)}/${e?.emrNo?.slice(-8)}`;
          return (
            <TouchableOpacity
              style={styless.detailBox}
              key={i}
          onPress={() =>
           
              navigation.navigate('PatientsHistory', {
                  singlePatient: e,
                  mobileNumber: mobileNo,
                  patientId: e?.id,
                  patientsLength: patientCount,
                  patientsData: patients,
                  patientName: e.name,
                })
          }


            >
              <Text style={styless.name}>{e?.name}</Text>
              <Text style={styless.emr}>Emr No: {EMR}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};



  const RenderCard2 = ({
    mobileNo,
    name,
    patientsLength,
    patients,
    TotalAmount,
    patientCount,
    patientID,
  }) => {
    return (


      <Layout>
          <View style={styless.box}>
            {/* <View
              style={{
                flexDirection: 'row',
                marginRight: moderateScale(20),
                marginTop: moderateScale(10),
              }}>
              <Text
                style={[
                  styles.H2,
                  {
                    fontSize: AppStyles.fontSize.HSmall,
                    width: '55%',
                  },
                ]}>
               
              {formatMobileNumber(mobileNo)}
              </Text>
              <View
                style={{
                  width: '45%',
                }}>
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      alignSelf: 'flex-end',
                      alignItems: 'center',
                      marginTop: moderateScale(5),
                    },
                  ]}>
                  <MaterialCommunityIcons
                    name="cash-multiple"
                    size={moderateScale(20)}
                    color={AppStyles.color.bluePrimary}
                  />
                  <Text
                    style={[
                      styles.H2Blue,
                      {
                        paddingLeft: moderateScale(2),
                        fontSize: AppStyles.fontSize.normal,
                      },
                    ]}>
                    {' '}
                    Rs. {TotalAmount.toLocaleString()}
                  </Text>
                </View>
              </View>
            </View> */}

          <View style={styles.justifyBetween}>
         <Text style={styless.cellnumber}>
          {formatMobileNumber(mobileNo)}
         </Text>
         <Text style={styless.patient}>
          {patientCount} Patient
         </Text>
          </View>

          <ScrollView
            horizontal
        contentContainerStyle={styless.row}
        showsHorizontalScrollIndicator={false}
          >

            {patients.map((P, i) => {

        const EMR = `${P?.emrNo?.slice(0, 3)}/${P?.emrNo?.slice(-8)}`;

              return (
                <TouchableOpacity
                  onPress={() => {
                    console.log(P, patients);

                    navigation.navigate('PatientsHistory', {
                      singlePatient: P,
                      mobileNumber: mobileNo,
                      patientId: P.id,
                      patientsLength: patientsLength,
                      patientsData: patients,
                      patientName: P.name,
                    });

                  

                    // navigation.navigate('PatientsSummary', {
                    //   patientsData: patients,
                    //   mobileNumber: mobileNo,
                    //   patientsLength: patientsLength,
                    // });
                  }}
                  key={i}
                  style={[styless.detailBox]}>
                  <View>
                    <Text
                      style={styless.name}>
                      {P?.name?.substring(0, 1).toUpperCase() +
                        P?.name?.substring(1, P?.name?.length)}
                    </Text>
                    <Text
                      style={styless.emr}>Emr No: {EMR}
                    </Text>
                  </View>
                  
                </TouchableOpacity>
              );
              })}
            </ScrollView>
          </View>
         
      </Layout>
    );
  };

  return (
    <Layout style={{flex: 1}}>
      <SearchBar
        searchPhrase={patients.searchValue}
        setSearchPhrase={patients.search}
        clicked={clicked}
        setCLicked={setClicked}
        onCancel={onCancel}
      />
      <Text
        style={[
          styles.text1,
          {
            paddingLeft: moderateScale(20),
            marginTop: -moderateScale(10),
            marginBottom: moderateScale(10),
          },
        ]}>
        Total Patients{' '}
        {patients?.totalRecords
          ? patients?.totalRecords?.toLocaleString()
          : totalPatients}
      </Text>
      <FlatList
        ref={flatistRef}
        nestedScrollEnabled={true}
        keyboardShouldPersistTaps={'handled'}
        data={patients?.patients ? patients?.patients : patientsList}
        renderItem={renderItem}
        keyExtractor={(elem, i) => {
          return i.toString();
        }}
        contentContainerStyle={{
          paddingBottom: moderateScale(100),
          paddingTop: moderateScale(20),
        }}
        onEndReached={() => {
          // console.log(patients?.totalPages, 'Ali pagal hai');
          // patients?.pageNumber < patients.totalPages
          // ?
          // () =>
          handleLoadMore();
          // : null;
        }}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={() => {
          return (
            <View>
              <Image
                style={{
                  flex: 1,
                  resizeMode: 'contain',
                  alignSelf: 'center',
                  justifyContent: 'center',
                  marginTop: verticalScale(140),
                }}
                source={require('../../../assets/images/Norecord.png')}
              />
              <Text style={styles.emptyText}>No Record Found </Text>
            </View>
          );
        }}
        // onScrollBeginDrag={() => {
        //   console.log(patients?.pageNumber, patients.totalPages);
        //   patients?.pageNumber < patients.totalPages ? handleLoadMore() : null;
        // }}
        refreshControl={
          <RefreshControl
            refreshing={patients.refreshing}
            onRefresh={onRefresh}
          />
        }
      />
      <RenderFooter />
    </Layout>
  );
};

export default PatientsData;

const styless = StyleSheet.create({
  card: {
    height: '60%',
    width: wp(90),
    alignSelf: 'center',
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    borderBottomEndRadius: 0,
  },
  cardin1: {
    width: '70%',
    height: '50%',
  },
  cardMain: {
    width: wp(90),
    height: hp(18),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    borderWidth: 1,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 25,
    marginVertical: 10,
  },
  searchCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    alignSelf: 'center',
    paddingBottom: moderateScale(15),
    marginBottom: moderateScale(15),
  },
  summaryCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(23),
    alignSelf: 'center',
    flexDirection: 'row',
  },

  box:{
    // marginTop:moderateScale(10),
    marginHorizontal:moderateScale(20),
    marginBottom:moderateScale(10),
    borderWidth:1,
    borderColor:AppStyles.color.greyoutline,
    borderRadius:moderateScale(10), 
    paddingHorizontal:moderateScale(10),

  },

  cellnumber:{
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.HSmall,
    fontFamily:AppStyles.fontTypes.semiBold,
    marginTop: moderateScale(10),
  },

  patient:{
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily:AppStyles.fontTypes.regular,
    marginTop: moderateScale(10),

  },

  row:{
    flexDirection: 'row',
    alignItems: 'center',
  },

  detailBox:{
    borderWidth:1,
    borderColor:AppStyles.color.greyoutline,
    padding:moderateScale(10),
    borderRadius:moderateScale(10),
    marginRight:moderateScale(10),
    marginTop:moderateScale(5),
    marginBottom:moderateScale(15),
    // alignItems: 'center',
  },

  name:{
    color: AppStyles.color.placeholder, 
    fontFamily:AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },

  emr:{
    color: AppStyles.color.placeholder, 
    fontFamily:AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  }

});





