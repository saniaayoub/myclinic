import {useEffect, useReducer, useState} from 'react';
import {useApi} from '../api';
// import { useNotifications } from "../context/Notification.context";
import fcmTopicEnum from '../utils/fcmTopicEnum';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {setAccessToken} from '../redux/actions';

import {setLoader} from '../redux/actions';
import {Alert} from 'react-native';
import {validation} from '../api/customtest';

const useDoctorDashboard = () => {
  const api = useApi();
  const dispatch = useDispatch();
  const {clinicDetails} = useSelector(state => state.auth);

  // const notifications = useNotifications();
  const {navigate} = useNavigation();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const fetch = () => {
    // dispatch(setLoader(true));
    api
      .getDoctorDashboard()
      .then(res => {
        // console.log(res?.data,'aaaa')
        validation({
          response: res?.data,

          onResCode200: () => {
            // console.log(res.data, 'hi');
            setData(res.data.body);
          },
          onResCode401: () => {
            dispatch(setAccessToken(null));
          },
        });
      })
      .catch(error => {
        // console.log(error.response.data, 'phat rha hai');
        setData(null);
        if (error?.response?.data?.header?.code === 401) {
          // console.log('Hitting');
          // dispatch(setAccessToken(null));
          api?.sessionTimeOut(error);
        }
        if (error?.response?.data?.header?.code === 422) {
          Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
        }
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  // useEffect(
  //   () => {
  //     const notif = notifications.notificationsWithoutPopup.at(
  //       notifications.notificationsWithoutPopup.length - 1
  //     );
  //     const popupNotif = notifications.notifications.at(
  //       notifications.notificationsWithoutPopup.length - 1
  //     );
  //     if (notif) {
  //       if (
  //         notif?.data?.msg === fcmTopicEnum.ADD_PATIENT_QUEUE ||
  //         notif?.data?.msg === fcmTopicEnum.DELETE_PATIENT_QUEUE
  //       ) {
  //         fetch();
  //       }
  //     }

  //     if (popupNotif) {
  //       if (
  //         popupNotif?.data?.msg === fcmTopicEnum.SEND_NEXT_PATIENT ||
  //         popupNotif?.data?.msg === fcmTopicEnum.START_SESSION
  //       ) {
  //         fetch();
  //       }
  //     }
  //   },
  //   // eslint-disable-next-line
  //   [
  //     notifications.notificationsWithoutPopup.length,
  //     notifications.notifications.length,
  //   ]
  // );

  useEffect(() => {
    fetch();
    // eslint-disable-next-line
  }, [clinicDetails]);

  return {
    fetch,
    loading,
    data,
    error: !loading && !data,
  };
};

export default useDoctorDashboard;
