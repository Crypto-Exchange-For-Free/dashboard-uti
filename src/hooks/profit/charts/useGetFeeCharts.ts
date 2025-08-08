// import { API } from 'api';
// import { GET_DEPOSIT_CHARTS } from '../constants';
// import { useQuery } from 'react-query';
// import { config } from '../config';

// export const getFeeCharts = (date: number) => {
//   return API.get(config)(`/admin/profit/deposit/charts?date=${date}`);
// };

//   return useQuery(
//     [GET_DEPOSIT_CHARTS, props?.date],
//     () => getFeeCharts(props?.date),
//     {
//       keepPreviousData: true,
//       refetchOnWindowFocus: false,
//       retry: false,
//       refetchInterval: false,
//     }
//   );
// };
