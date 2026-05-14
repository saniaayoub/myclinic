import {useState} from 'react';
import {useApi} from '../api';
import getErrorMessage from '../utils/getErrorMessage';
import {useDispatch} from 'react-redux';
import {setLoader} from '../redux/actions';

const useSubscription = () => {
  const dispatch = useDispatch();
  const api = useApi();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetch = () => {
    dispatch(setLoader(true));

    setError(error);
    api
      .getPackages()
      .then(res => {
        const data = res.data.body;
        setData(data);
      })
      .catch(err => {
        const message = getErrorMessage(err);
        setError(message);
        api?.sessionTimeOut(error);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  return {
    fetch,
    data,
    loading,
    error,
  };
};

export default useSubscription;
