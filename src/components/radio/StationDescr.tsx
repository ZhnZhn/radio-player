import type { StationType } from '../../sound/types';

import { useState } from '../uiApi';
import { crClColorBlack } from '../styleFn';

import ShowHide from '../zhn/ShowHide';
import { SvgArrowDown } from '../zhn/Svg';
import Category from './StationDescrCategory';
import SiteUrl from './StationDescrSiteUrl';
import { S_ARROW_DOWN_OPEN } from './StationDescrStyle';

interface StationDescrProps {
  station?: StationType;
}

const CL_DESCR = 'station-descr'
, CL_DESCR_BT = crClColorBlack(`${CL_DESCR}__bt`)
, CL_ITEM_DESCR_MORE = crClColorBlack('item-descr__more')
, CL_INFO = `${CL_DESCR}__info`;

const StationDescr = ({
  station
}: StationDescrProps) => {
  const [
    isMore, 
    setMore
  ] = useState(!0)
  , _onClick = () => setMore(isMore => !isMore)
  , _svgArrowDownStyle = isMore
      ? S_ARROW_DOWN_OPEN
      : void 0;  
  
  return station ? (
    <div className={CL_DESCR}>
      <button
         type="button"
         className={CL_DESCR_BT}
         onClick={_onClick}
      >
        {station.title}
        <SvgArrowDown 
           className={CL_ITEM_DESCR_MORE} 
           style={_svgArrowDownStyle} 
        />
      </button>
      <ShowHide className={CL_INFO} isShow={isMore}>        
        <Category category={station.category} br={station.br} />
        <SiteUrl siteUrl={station.siteUrl} />        
      </ShowHide>
    </div>
  ) : null;
};

export default StationDescr
