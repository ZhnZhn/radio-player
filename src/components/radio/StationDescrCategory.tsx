import type { CategoriesType } from '../../sound/types';

import { isNotEmptyStr } from '../../utils/isTypeFn';
import { toFirstUpperCase } from '../../utils/strFn';

import { S_CATEGORY } from './StationDescrStyle';

interface CategoryProps {
  category?: CategoriesType;
  br?: number;
}

const _crCategoryTitle = (
  category: CategoriesType 
) => category === 'ai generated'
  ? 'AI Generated'
  : toFirstUpperCase(category);

const Category = ({ 
  category, 
  br 
}: CategoryProps) => isNotEmptyStr(category) ? (
  <div style={S_CATEGORY}>              
    {_crCategoryTitle(category)}{br ? ` (${br} Kbps)` : ''}       
  </div>
) : null;


export default Category