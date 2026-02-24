import {
  DataProvider,
  BaseRecord,
  GetListResponse,
  GetListParams,
} from '@refinedev/core';
import { MOCK_SUBJECTS } from '@/constants/mock-subjects';

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
  }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== 'subjects') {
      return { data: [] as TData[], total: 0 };
    }
    return {
      data: MOCK_SUBJECTS as unknown as TData[],
      total: MOCK_SUBJECTS.length,
    };
  },
  getOne: async () => {
    throw new Error('Not implemented');
  },
  getMany: async () => {
    throw new Error('Not implemented');
  },
  create: async () => {
    throw new Error('Not implemented');
  },
  update: async () => {
    throw new Error('Not implemented');
  },
  deleteOne: async () => {
    throw new Error('Not implemented');
  },

  getApiUrl: () => '', // Not implemented
};
