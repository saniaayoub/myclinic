import {useEffect, useState} from 'react';
import {useApi} from '../api';
import getErrorMessage from '../utils/getErrorMessage';
import {useDispatch} from 'react-redux';
import {setLoader} from '../redux/actions';
import {Alert} from 'react-native';

const usePaymentHistory = ({cellNumber, patientId}) => {
  const api = useApi();
  const dispatch = useDispatch();

  const [payments, setPayments] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetch = () => {
    if (cellNumber) {
      dispatch(setLoader(true));
      let cell = cellNumber?.substring(3);
      console.log(patientId, 'patientID');
      setError(null);
      api
        .getPaymentHistory({
          // cellNumber: cell,
          patientId: patientId ? patientId : 0,
        })

        .then(res => {
          console.log(res?.data, 'teste');
          const paymentsT = res.data.body;
          setPayments(paymentsT);
        })
        .catch(error => {
          console.log(error);
          setError(getErrorMessage(error));
          if (error?.response?.data?.header?.code === 422) {
            Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
          }
          api?.sessionTimeOut(error);
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    }
  };

  const reset = () => {
    setPayments(null);
  };

  useEffect(() => {
    reset();
    if (cellNumber) {
      fetch();
    }
    // eslint-disable-next-line
  }, [cellNumber]);

  return {
    payments,
    loading,
    error,
    cellNumber,
    fetch,
    reset,
  };
};

export default usePaymentHistory;
