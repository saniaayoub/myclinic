import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useApi} from '../api';
import {validation} from '../api/customtest';
import {
  setLabTestList,
  setMedicines,
  setPatients,
  setPDdReport,
  setRadiologyList,
  setStats,
  setTotalPatients,
} from '../redux/actions';

const useAllData = () => {
  const api = useApi();
  const dispatch = useDispatch();
  const {clinicDetails} = useSelector(state => state.auth);
  const Id = clinicDetails[0]?.doctorClinicId;

  const getData = () => {
    api
      .getMedicines({
        search: '',
        pageNumber: 1,
        pageSize: 8000,
      })
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            dispatch(setMedicines(res?.data?.body?.data?.medicines));
            console.log('medicines,', res?.data);
          },
        });
      })
      .catch(err => {
        console.log(err);
      });
    api
      .getTest()
      .then(res => {
        console.log(res?.data);
        validation({
          response: res?.data,
          onResCode200: () => {
            var labT = [];
            var radT = [];
            res?.data?.body.forEach(test => {
              if (test.testTypeId === 1) {
                labT.push(test);
              } else if (test.testTypeId === 2) {
                radT.push(test);
              }
            });
            dispatch(setLabTestList(labT));
            dispatch(setRadiologyList(radT));
          },
        });
      })
      .catch(err => {
        console.log(err, 'err');
      });
  };

  const getStats = () => {
    // console.log('start', end, 'end');
    api
      .getStatistics({
        timeRange: 'monthly',
        timezone: 'Asia/Karachi',
        // startDate: moment(start).format('YYYY-MM-DD'),
        // endDate: moment(end).format('YYYY-MM-DD'),
      })
      .then(res => {
        console.log('stats', res?.data);
        validation({
          response: res?.data,
          onResCode200: () => {
            console.log('stats', res?.data?.body?.statistics);
            dispatch(setStats(res?.data?.body?.statistics));
          },
          onResCode401: () => {
            api.sessionTimeOut();
          },
        });
        console.log(res, 'stats');
      })
      .catch(err => {
        console.log(err, 'err');
        api.sessionTimeOut(err);
      });
  };

  const PdfDisp = async () => {
    await api
      .getReports({
        timezone: 'Asia/Karachi',
        timeRange: 'monthly',
      })
      .then(res => {
        dispatch(setPDdReport(res?.data));
      })
      .catch(error => {
        api.sessionTimeOut(error);
      });
  };

  const fetch = (refetch = false, pg = 1) => {
    // dispatch(setLoader(true));

    api
      .getPatients({
        filter: {doctorClinicId: Id},
        pageNumber: pg,
        pageSize: 15,
        search: '',
      })
      .then(res => {
        console.log(res?.data);
        const {totalRecordCount, patients} = res.data.body?.data;
        const currentPage = res?.data?.body?.pagination?.pageNumber;
        const total = res?.data?.body?.pagination?.totalPages;

        dispatch(setPatients([...patients]));
        dispatch(setTotalPatients(totalRecordCount));
      })
      .catch(error => {
        console.log(error);
      });
  };

  useEffect(() => {
    getData();
    fetch();
    getStats();
    PdfDisp();
  }, []);

  const value = {
    session: {},
    queue: {},
  };

  return value;
};

export default useAllData;
