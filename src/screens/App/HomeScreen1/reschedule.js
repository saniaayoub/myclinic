import {useIsFocused} from '@react-navigation/native';
import {Layout, Text} from '@ui-kitten/components';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import {validation} from '../../../api/customtest';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import {
  setAppointData,
  setAppointmentFlag,
  setFlagNoti,
  setForConditions,
  setLoader,
} from '../../../redux/actions';
import {windowWidth} from '../../../utils/Dimensions';
import BottomSheet from '../Appointments/AppointmentBT';
import {groupAndCountServices} from '../../../utils/functions';

const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const ReScheduleComponent = ({itemData, refRBSheet3, setReschedule}) => {
  const {index, appointData} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const api = useApi();
  const focused = useIsFocused();
  const refRBSheet = useRef();

  const [day, setDay] = useState('');
  const [markedd, setMarked] = useState();
  const [addFeeTypes, setAddFeeTypes] = useState();
  const [newFeeeTypes, setNewFeeeTypes] = useState(null);
  const [givenDate, setGivenDate] = useState(
    itemData?.appointmentStartDateTime
      ? new Date(itemData?.appointmentStartDateTime)
      : null,
  );
  const [givenTime, setGivenTime] = useState(
    itemData?.appointmentEndDateTime
      ? new Date(itemData?.appointmentEndDateTime)
      : null,
  );

  useEffect(() => {
    if (focused) {
      getAppointments();
      refRBSheet3?.current?.open();
      dispatch(setFlagNoti(null));
    }
  }, [focused]);

  useEffect(() => {
    getAppointments();
  }, [index]);

  useEffect(() => {
    updateDayOfWeek();
    getAddFees();
  }, []);

  function formatTimeResponse(response) {
    function isDateYesterdayOrOlder(date) {
      const yesterday = moment();
      yesterday.subtract(12, 'hours');

      return moment(date).isBefore(yesterday, 'millisecond');
    }
    return response?.map((item, index) => {
      const timeFrom = new Date(item.appointmentStartDateTime);
      const timeTo = new Date(item.appointmentEndDateTime);
      const Head = item?.patient?.patientName;
      const datee = moment(item?.appointmentDate).format('YYYY-MM-DD');
      const deleted = item?.isDeleted;
      const modDate = item?.modTimestamp;
      const appointmentDetail = item?.appointmentDetail;
      const patient = item?.patient;
      const additionalDataUse = item;
      const yesterdayOrToday = isDateYesterdayOrOlder(
        new Date(item?.appointmentStartDateTime),
      );

      return {
        id: index + 1,
        start: timeFrom,
        end: timeTo,
        title: Head,
        date: datee,
        delete: deleted,
        modTimestamp: modDate,
        appointDetail: appointmentDetail,
        patientDetails: patient,
        additionalData: additionalDataUse,
        yesOrTo: yesterdayOrToday,
      };
    });
  }

  const getAddFees = () => {
    api
      .getAdditionalFees(false)
      .then(res => {
        console.log(res, 'resss');
        validation({
          response: res?.data,
          onResCode200: () => {
            setAddFeeTypes(res?.data?.body);
          },
        });
      })
      .catch(err => {
        console.log(err, 'errr');
      });
  };

  const updateState = (newCount, newFeeTypes) => {
    setNewFeeeTypes(newFeeTypes);
  };

  const Followup = ({data}) => {
    const [selectedDate, setSelectedDate] = useState('');

    const handleDayPress = day => {
      setSelectedDate(day.dateString);
    };

    let array = groupAndCountServices(data?.appointmentDetail);

    return (
      <View style={{flex: 1}}>
        <BottomSheet
          refRBSheet={refRBSheet3}
          onPressCancel={() => {
            dispatch(setAppointmentFlag(null));
            dispatch(setForConditions(null));
            setReschedule(false);
            dispatch(setAppointData(null));
            refRBSheet3.current.close();
          }}
          onsuccess={val => console.log(val)}
          markedDates={{
            [selectedDate]: {
              selected: true,
              disableTouchEvent: true,
              selectedDotColor: 'orange',
            },
          }}
          controll={true}
          info={
            data?.patientDetails
              ? data?.patientDetails
              : data?.patient
              ? data?.patient
              : data
          }
          additionalData={data?.additionalData ? data?.additionalData : data}
          onStateChange={updateState}
          onCalendarPress={handleDayPress}
          fee={array?.length ? array : []}
          addFee={addFeeTypes ? addFeeTypes : null}
          sDate={appointData ? appointData?.dateObj?.startTime : givenDate}
          sTime={appointData ? appointData?.dateObj?.startTime : givenDate}
          eTime={appointData ? appointData?.dateObj?.endTime : givenTime}
        />
      </View>
    );
  };

  function formatTimeResponseAgenda(response) {
    // console.log(response);
    function isDateYesterdayOrOlder(date) {
      const yesterday = moment();
      yesterday.subtract(12, 'hours');

      return moment(date).isBefore(yesterday, 'millisecond');
    }
    // console.log(response);
    return response?.map((item, index) => {
      const timeFrom = moment(new Date(item.appointmentStartDateTime)).format(
        'hh:mm a',
      );
      const timeTo = moment(new Date(item.appointmentEndDateTime)).format(
        'hh:mm a',
      );
      const Head = item?.patient?.patientName;
      const datee = moment(item?.appointmentDate).format('YYYY-MM-DD');
      const deleted = item?.isDeleted;
      const modTime = item?.modTimestamp;
      const appointmentDetail = item?.appointmentDetail;
      const patient = item?.patient;
      const STime = new Date(item?.appointmentStartDateTime);
      const yesterdayOrToday = isDateYesterdayOrOlder(
        new Date(item?.appointmentStartDateTime),
      );
      const additional = item;

      return {
        // id: index + 1,
        title: Head,
        date: datee,
        startTime: timeFrom,
        endTime: timeTo,
        delete: deleted,
        modTimestamp: modTime,
        appointDetail: appointmentDetail,
        patientDetails: patient,
        stTime: STime,
        yesOrTo: yesterdayOrToday,
        additionalData: additional,
      };
    });
  }

  const getAppointments = () => {
    dispatch(setLoader(true));
    api
      .getAppointments({
        startDateTime: '2024-01-01T00:00:00.000Z',
        endDateTime: '2028-12-31T23:59:59.999Z',
      })
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            console.log(res.data, 'appointments');
            const final = formatTimeResponse(res?.data?.body);
            const check = formatTimeResponseAgenda(
              res?.data?.body?.appointments,
            );
            setMarked(check);
          },
          onResCode401: () => {
            api?.sessionTimeOut(res?.data);
          },
        });
      })
      .catch(error => {
        api.sessionTimeOut(error);
        console.log(error?.response?.data);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const item = markedd?.reduce((acc, event) => {
    const date = event?.date;

    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push({
      title: event?.title,
      startTime: event?.startTime,
      endTime: event?.endTime,
      isDeleted: event?.delete,
      modTimestamp: event?.modDate,
      patient: event?.patientDetails,
      appointmentDetail: event?.appointDetail,
      appointmentStartDateTime: event?.stTime,
    });
    return acc;
  }, {});

  const updateDayOfWeek = () => {
    const dayOfWeek = days[new Date().getDay()];
    setDay(dayOfWeek);
  };

  return (
    <Layout style={{flex: 1}}>
      <RBSheeet
        refRBSheet={refRBSheet3}
        closeOnPressBack={false}
        onClose={() => {
          setReschedule(false);
          console.log('this one?');
        }}
        height={moderateScale(500)}>
        <Followup data={itemData} />
      </RBSheeet>
    </Layout>
  );
};
export default ReScheduleComponent;
