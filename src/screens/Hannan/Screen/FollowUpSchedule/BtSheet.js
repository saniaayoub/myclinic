import {StyleSheet, Text, View} from 'react-native';
import React, {useRef, useEffect} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import {TouchableOpacity} from 'react-native-gesture-handler';
import BottomSheet from '../../Component/BottomSheet';
import {AppStyles} from '../../../../AppStyles';

const BtSheet = () => {
  useEffect(() => {
    refRBSheet.current.open();
  }, []);

  const refRBSheet = useRef();

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <TouchableOpacity
        onPress={() => refRBSheet.current.open()}
        style={{
          backgroundColor: 'black',
          width: '100%',
          paddingHorizontal: 30,
          paddingVertical: 30,
        }}>
        <Text style={{color: 'white', fontWeight: 'bold', fontSize: 20}}>
          BtSheet
        </Text>
      </TouchableOpacity>

      <RBSheet
        ref={refRBSheet}
        closeOnDragDown={true}
        closeOnPressMask={false}
        customStyles={{
          wrapper: {
            // backgroundColor: "transparent"
          },

          container: {
            height: '85%',

            // height: '85%',
            width: '100%',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
          },
          draggableIcon: {
            backgroundColor: '#9EA2B3',
            width: '12%',
            height: '6%',
          },
        }}>
        <BottomSheet
          onPressCancel={() => refRBSheet.current.close()}
          onPressBack={() => refRBSheet.current.close()}
          onPressYes={() => refRBSheet.current.close()}
          onPressOK={() => refRBSheet.current.close()}

          // bottom={'true'}

          // calendarIcon={'calendar'}
          // // canceledAppointment={'true'}
          // backgroundcolorCalendar={AppStyles.color.inputBgDanger}
          // calendarRedColor={"#CC0000"}
          // backgroundcolorButtonBack={'white'}
          // titleBack={'Back'}
          // titleYes={'Yes'}
          // bordercolorButtonBack={'#DCDEE6'}

          // followupText={'Cancel Appointment'}
          // scheduleText={'Are you sure you want to cancel the appointment of Maria Hashim Bangash?'}
          // title={'Okay'}
          // // backgroundcolorButton={'white'}
          // bordercolorButton={AppStyles.color.darkblue}
        />
      </RBSheet>
    </View>
  );
};

export default BtSheet;

const styles = StyleSheet.create({});
