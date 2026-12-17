import type { 
  CategoriesRouterType, 
  CategoriesType, 
  StationType 
} from './types';

import aigenerated from './aigenerated';
import alternative from './alternative';
import classical from './classical';
import country from './country';
import talks from './talks';
import sport from './sport';
import chillout from './chillout';
import news from './news';
import pop from './pop';
import piano from './piano';
import instrumental from './instrumental';

const _hm: CategoriesRouterType = {
  "ai generated": aigenerated,
  alternative,
  classical,
  country,
  talks,
  sport,
  chillout,
  news,
  pop,
  piano,
  instrumental
};

export const getByCategory = (
  category?: CategoriesType
): StationType[] => category && _hm[category] || []

