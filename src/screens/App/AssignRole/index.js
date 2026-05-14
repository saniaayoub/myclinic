import {Layout, Modal} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {Alert, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import {PopUp} from '../../../components/Popup';
import PhoneNumInput from '../../../components/phoneinput/index1';
import useAssignPA from '../../../hooks/useAssignPA';
import {windowWidth} from '../../../utils/Dimensions';
import {useSelector} from 'react-redux';

const AssignRole = ({navigation}) => {
  const refRBSheet = useRef();
  const assignpa = useAssignPA();
  const {paDetails} = useSelector(state => state.auth);
  const [PA, setPA] = useState(null);
  const [visible, setVisible] = useState({
    replace: true,
    delete: false,
  });

  useEffect(() => {
    console.log(paDetails,'paDetails')
    setPA(paDetails);
  }, [paDetails]);

  const RenderDialog = () => {
    return PA?.paExist ? (
      <View style={[styles.patientDetails, {borderColor: 'rgba(0,0,0,0.1)'}]}>
        <View style={[styles.tok1, {justifyContent: 'center'}]}>
          <Text style={[styles.t1]}>Assigned PA</Text>
          {(paDetails?.fullName &&paDetails?.cellNumber) ? (
            <>
            <Text
              style={[
                styles.H2,
                {
                  fontSize: paDetails?.fullName?.includes('Account')
                    ? AppStyles.fontSize.small
                    : AppStyles.fontSize.HSmall,
                  justifyContent: 'center',
                },
              ]}>
              {paDetails?.fullName}
            </Text>
             <Text
             style={[
               styles.H2,
               {
                 fontSize: 
                //  paDetails?.fullName?.includes('Account')
                  //  ? 
                   AppStyles.fontSize.small,
                  //  : AppStyles.fontSize.HSmall,
                 justifyContent: 'center',
               },
             ]}>
             {paDetails?.cellNumber}
           </Text>
           </>
          ) : (
            <Text
              style={[
                styles.t1,
                {
                  color: AppStyles.color.placeholder,
                },
              ]}>
              Waiting for the PA({paDetails?.cellNumber}) to register
            </Text>
          )}
        </View>
        <View style={[styles.tok2, {justifyContent: 'center', marginTop: 0}]}>
          <TouchableOpacity
            onPress={() =>
              assignpa.deletePA(() => {
                Alert.alert('PA successfully removed');
              })
            }>
            <View style={{alignSelf: 'flex-end'}}>
              <MaterialCommunityIcons
                name="trash-can-outline"
                size={moderateScale(30)}
                color={AppStyles.color.bluePrimary}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    ) : (
      <View style={[styles.tokenCon, {borderColor: 'rgba(0,0,0,0.1)'}]}>
        <View style={[styles.tok1]}>
          <Text style={[styles.t1, {justifyContent: 'center'}]}>
            Assigned PA
          </Text>
          <Text style={[styles.H2, {justifyContent: 'center'}]}>None</Text>
        </View>
        <View
          style={[
            styles.tok2,
            {width: windowWidth / 3, justifyContent: 'center', marginTop: 0},
          ]}>
          <View style={{alignSelf: 'flex-end'}}></View>
        </View>
      </View>
    );
  };

  const Display = () => {
    return visible.replace === true ? (
      <Modal
        style={{backgroundColor: AppStyles.color.white}}
        // onBackdropPress={() => setVisible({replace:false})}
        visible={visible.replace}>
        <Layout style={{flex: 0.5, alignSelf: 'flex-end'}}>
          <View
            style={[
              {
                backgroundColor: AppStyles.color.white,
                alignItems: 'center',
                width: wp(100),
                alignSelf: 'baseline',
              },
            ]}>
            <View
              style={{
                alignItems: 'center',
                borderRadius: 100,
                backgroundColor: AppStyles.color.bluetertiary,
                minWidth: wp(15),
                minHeight: hp(9),
                justifyContent: 'center',
                marginTop: 15,
              }}>
              <MaterialIcons
                name={'sync'}
                size={30}
                color={AppStyles.color.bluePrimary}
              />
            </View>
            <Text
              style={[
                styles.H2,
                {paddingLeft: 0, fontSize: AppStyles.fontSize.HSmall},
              ]}>
              Replace PA
            </Text>
            <Text
              style={[
                styles.textSmall,
                {
                  paddingLeft: AppStyles.globalPads.all,
                  color: AppStyles.color.placeholder,
                },
              ]}>
              Are you sure you want to replace the PA
            </Text>
          </View>

          <View
            style={[
              {
                flexDirection: 'row',
                width: wp(90),
                alignSelf: 'center',
                marginTop: AppStyles.globalPads.all,
              },
            ]}>
            <CustomButton
              Width={'45%'}
              Height={hp(7)}
              align={'center'}
              color={AppStyles.color.white}
              onPress={() => setVisible({replace: false})}
              title={'Cancel'}
            />
            <CustomButton
              MarginL={AppStyles.globalPads.all}
              Width={'45%'}
              Height={hp(7)}
              align={'center'}
              title={'Continue'}
            />
          </View>
        </Layout>
      </Modal>
    ) : visible.delete ? (
      <Modal
        style={{backgroundColor: AppStyles.color.white}}
        visible={visible.delete}
        // onBackdropPress={() => setVisible({replace:false})}
      >
        <Layout style={{flex: 0.5, alignSelf: 'flex-end'}}>
          <View
            style={[
              {
                backgroundColor: AppStyles.color.white,
                alignItems: 'center',
                width: wp(100),
                alignSelf: 'baseline',
              },
            ]}>
            <View
              style={{
                alignItems: 'center',
                borderRadius: 100,
                backgroundColor: AppStyles.color.bluetertiary,
                minWidth: wp(15),
                minHeight: hp(9),
                justifyContent: 'center',
                marginTop: 15,
              }}>
              <MaterialCommunityIcons
                name={'trash-can-outline'}
                size={30}
                color={AppStyles.color.bluePrimary}
              />
            </View>
            <Text
              style={[
                styles.H2,
                {paddingLeft: 0, fontSize: AppStyles.fontSize.HSmall},
              ]}>
              Delete PA
            </Text>
            <Text
              style={[
                styles.textSmall,
                {
                  paddingLeft: AppStyles.globalPads.all,
                  color: AppStyles.color.placeholder,
                },
              ]}>
              Are you sure you want to Delete the PA
            </Text>
          </View>

          <View
            style={[
              {
                flexDirection: 'row',
                width: wp(90),
                alignSelf: 'center',
                marginTop: AppStyles.globalPads.all,
              },
            ]}>
            <CustomButton
              Width={'45%'}
              Height={hp(7)}
              align={'center'}
              color={AppStyles.color.white}
              onPress={() => setVisible({delete: false})}
              title={'Cancel'}
            />
            <CustomButton
              MarginL={AppStyles.globalPads.all}
              Width={'45%'}
              Height={hp(7)}
              align={'center'}
              title={'Continue'}
            />
          </View>
        </Layout>
      </Modal>
    ) : null;
  };

  return (
    <Layout>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps={'handled'}>
        {/* <Searching/>  */}
        <RenderDialog />
        {/* {Display()} */}
        <View>
        {!paDetails?.cellNumber&& 
        <>
        
        <PhoneNumInput
            placeholderText="xxx xxx xxxx"
            required
            keyboardType={'numeric'}
            labelValue={
              assignpa.form.values.cellNumber
                ? assignpa.form.values.cellNumber
                : paDetails?.cellNumber
            }
            onChangeText={assignpa.form.handleChange('cellNumber')}
            label="Cell Number"
            initialValue={paDetails?.cellNumber ? paDetails?.cellNumber : '+92'}
            disableFlag={paDetails?.cellNumber ? true : false}
          />

          <View style={{marginTop: 45}}>
            <CustomButton
              onPress={() => {
                assignpa.form.handleSubmit();
              }}
              disabled={!assignpa?.form?.isValid}
              align={'center'}
              fontSize={AppStyles.fontSize.normalSmall}
              title={'Assign PA'}
            />
          </View>
            </>
            }
        </View>
        {/* <Modal
          isVisible={showPopup}
          animationIn="slideInUp"
          animationOut="slideInDown"
          backdropColor="transparent"
          animationInTiming={300}
          animationOutTiming={300}>
          <Popup
            message="This is a popup message."
            onConfirm={() => setShowPopup(false)}
          />
        </Modal> */}

        <RBSheeet refRBSheet={refRBSheet} height={moderateScale(250)}>
          {PopUp({
            refRBSheet: refRBSheet,
            title: 'Replace PA',
            icon: 'sync',
            description: 'Are you sure you want to replace the PA?',
            function: assignpa.form.handleSubmit,
          })}
        </RBSheeet>
      </ScrollView>
    </Layout>
  );
};

export default AssignRole;
