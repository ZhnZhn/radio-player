import type { 
  PropsWithChildren, 
  CSSProperties 
} from '../types';

import { 
  crCn,
  crShowStyle 
} from '../styleFn';

interface ShowHideProps {
  isShow?: boolean;
  className?: string;
  style?: CSSProperties;
}

const CL_SHOW_POPUP = 'show-popup';

const ShowHide = ({ 
  isShow, 
  className, 
  style, 
  children 
}: PropsWithChildren<ShowHideProps>) => (
  <div
    className={crCn(className, [isShow, CL_SHOW_POPUP])}
    style={{...style, ...crShowStyle(isShow)}}
  >
    {children}
  </div>
);
 
export default ShowHide
