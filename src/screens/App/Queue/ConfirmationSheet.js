import React from 'react';
import {StyleSheet} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale} from 'react-native-size-matters';
import RenderAlert from './RenderAlert';

const ConfirmationSheet = ({
  refRBSheet,
  rbFunc,
  rbText,
  rbTitle,
  name,
  success,
}) => {
  // const RenderAlert = ({rbFunc, refRBSheet, rbText, rbTitle, name = ''}) => {
  //   // const rbText = 'testing modals';
  //   // const rbTitle = 'Saad Ashraf';
  //   const refOkayRBSheet = useRef();
  //   console.log(refOkayRBSheet);
  //   return (
  //     <View style={{flex: 1}}>
  //       <View
  //         style={[
  //           {
  //             backgroundColor: AppStyles.color.white,
  //             alignItems: 'center',
  //             width: widthPercentageToDP(100),
  //             alignSelf: 'baseline',
  //           },
  //         ]}>
  //         <View
  //           style={{
  //             alignItems: 'center',
  //             borderRadius: moderateScale(48 / 2),
  //             backgroundColor:
  //               rbTitle === 'Delete Patient'
  //                 ? AppStyles.color.inputBgDanger
  //                 : AppStyles.color.bluePrimary3,
  //             width: moderateScale(48),
  //             height: moderateScale(48),
  //             justifyContent: 'center',
  //             marginVertical: moderateScale(5),
  //           }}>
  //           {rbTitle === 'Delete Patient' ? (
  //             <MaterialCommunityIcons
  //               name={'trash-can-outline'}
  //               size={moderateScale(24)}
  //               color={AppStyles.color.danger}
  //             />
  //           ) : (
  //             <MaterialCommunityIcons
  //               name={'calendar-outline'}
  //               size={moderateScale(24)}
  //               color={AppStyles.color.bluePrimary}
  //             />
  //           )}
  //         </View>
  //         <Text
  //           style={[
  //             styles.H2,
  //             {
  //               paddingLeft: 0,
  //               fontSize: AppStyles.fontSize.HSmall,
  //               fontFamily: AppStyles.fontTypes.bold,
  //             },
  //           ]}>
  //           {rbTitle}
  //         </Text>
  //         <Text
  //           style={[
  //             styles.textSmall,
  //             {
  //               fontSize: AppStyles.fontSize.normalSmall,
  //               paddingHorizontal: AppStyles.globalPads.all,
  //               paddingTop: moderateScale(10),
  //               paddingBottom: moderateScale(15),
  //               color: AppStyles.color.placeholder,
  //               alignItems: 'flex-start',
  //               lineHeight: moderateScale(20),
  //             },
  //           ]}>
  //           {rbText}
  //         </Text>
  //       </View>

  //       <View style={[styles.buttonView, {gap: 10}]}>
  //         <CustomButton
  //           Width={windowWidth * 0.42}
  //           borderColor={AppStyles.color.greyoutline}
  //           align={'center'}
  //           color={AppStyles.color.white}
  //           onPress={() => {
  //             refRBSheet.current.close();
  //           }}
  //           title={'Cancel'}
  //         />
  //         <CustomButton
  //           Width={windowWidth * 0.42}
  //           align={'center'}
  //           title={'Confirm'}
  //           onPress={() => {
  //             refRBSheet.current.close();
  //            if(rbFunc){

  //              rbFunc();
  //            }
  //             if (rbTitle === 'Delete Patient') {
  //               refOkayRBSheet.current.open();
  //             }
  //           }}
  //         />
  //       </View>

  //     </View>
  //   );
  // };

  return (
    <RBSheet
      ref={refRBSheet}
      closeOnPressBack={true}
      closeOnPressMask={true}
      closeOnDragDown
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0,0,0,0.5)',
        },
        container: {
          backgroundColor: '#fff',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: moderateScale(260),
        },
      }}>
      <RenderAlert
        rbFunc={rbFunc}
        refRBSheet={refRBSheet}
        rbText={rbText}
        rbTitle={rbTitle}
        name={name}
        success={success}
      />
    </RBSheet>
  );
};

export default ConfirmationSheet;

const styles = StyleSheet.create({});
