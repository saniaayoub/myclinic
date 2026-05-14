import {useEffect, useState} from 'react';
import {useApi} from '../api';
import getErrorMessage from '../utils/getErrorMessage';
import {useDispatch} from 'react-redux';
import {setLoader} from '../redux/actions';

const useGetPatientQueue = () => {
  const api = useApi();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    dispatch(setLoader(true));

    api
      .getPatientQueue()
      .then(res => {
        const data = res.data.body.patientQueue;
        setData(data);
      })
      .catch(error => {
        // console.log(error);
        if (error?.response?.data?.header?.code === 422) {
          Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
        }
        const message = getErrorMessage(error);
        setError(message);
        api?.sessionTimeOut(error);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  }, []);

  let currentPatient;
  let uncheckedPatients = data;

  if (data?.length) {
    const firstPatient = data.at(0);
    if (firstPatient.isDoctorChecked === 0) {
      [currentPatient, ...uncheckedPatients] = data;
    }
  }

  return {
    loading,
    currentPatient,
    uncheckedPatients,
    data,
    error,
  };
};

export default useGetPatientQueue;
