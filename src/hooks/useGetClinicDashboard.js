import {useEffect, useState} from 'react';
import {useApi} from '../api';
import {useDispatch} from 'react-redux';
import {setClinicDashboardData, setLoader} from '../redux/actions';

const useGetClinicDashboard = active => {
  const api = useApi();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const fetch = load => {
    load ? dispatch(setLoader(true)) : null;

    api
      .getDoctorDashboard()
      // .getClinicDashboard()
      .then(res => {
        console.log('clinic dashboard', res?.data);
        dispatch(setClinicDashboardData(res?.data?.body));
        // setData(res?.data?.body);
      })
      .catch(error => {
        dispatch(setClinicDashboardData({}));

        api?.sessionTimeOut(error);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  useEffect(() => {
    if (active) {
      fetch();
    } else {
      dispatch(setClinicDashboardData({}));
    }
    // eslint-disable-next-line
  }, [active]);

  return {
    loading,
    fetch,
    error: !loading,
    // setData: setData,
  };
};

export default useGetClinicDashboard;
