import React from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';
import PatientCard from './PatientCard';

const CurrentPatientSection = ({
  data,
  onSendPatient,
  deleteHandler,
  editHandler,
}) => {
  return (
    <>
      <FlatList
        data={data}
        keyExtractor={(e, i) => i.toString()}
        renderItem={(elem, rowMap) => (
          <PatientCard
            key={rowMap}
            data={elem}
            isHistory={false}
            editHandler={editHandler}
            deleteHandler={deleteHandler}
            nextHandler={onSendPatient}
          />
        )}
      />
    </>
  );
};

export default CurrentPatientSection;

const styless = StyleSheet.create({
  rowFront: {
    alignItems: 'center',
    backgroundColor: '#fff',
    justifyContent: 'center',
    height: 50,
  },
  rowBack: {
    flex: 1,
    minHeight: heightPercentageToDP(8),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchCard: {
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRightWidth: 0,
    borderLeftWidth: 0,
    backgroundColor: AppStyles.color.white,
  },
  actionWrapper: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    display: 'flex',
    flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: verticalScale(7),
    marginHorizontal: scale(5),
    borderRadius: moderateScale(5),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(15),
    gap: 10,
  },
  actionName: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    textAlign: 'center',
  },
});

// <SwipeListView
//   contentContainerStyle={{
//     height: moderateScale(230),
//     borderColor: 'yellow',
//     borderWidth: 2,
//   }}
//   data={data}
//   renderItem={(data, rowMap) => (
//     <PatientCard data={data} handler={onSendNext} isHistory={false} />
//   )}
//   renderHiddenItem={(data, rowMap) => (
//     <Swiper
//       data={data}
//       editHandler={editHandler}
//       deleteHandler={deleteHandler}
//     />
//   )}
//   leftOpenValue={windowWidth * 0.3}
//   rightOpenValue={-windowWidth * 0.3}
// />
