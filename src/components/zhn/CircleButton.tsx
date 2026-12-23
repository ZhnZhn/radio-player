import type { PropsWithChildren } from '../types';
import type { CircleButtonProps } from './types';

import { HAS_TOUCH_EVENT } from '../has';
import useHotKey from '../hotkeys/useHotKey';
import { Svg } from './Svg';

const CL_BT_CIRCLE = 'bt-circle';

export const CircleButton = ({  
  hotKey,
  ariaLabel,
  onMouseDown, 
  onMouseUp,
  onTouchStart, 
  onTouchEnd,
  onClick,
  children
}: PropsWithChildren<CircleButtonProps>) => {
  const _handlers = HAS_TOUCH_EVENT && onTouchStart
    ? { onTouchStart, onTouchEnd }
    : { onMouseDown, onMouseUp }  
  , _refBt = useHotKey(hotKey, onClick);
  return (
    <button    
      ref={_refBt}      
      type="button"      
      className={CL_BT_CIRCLE}      
      aria-label={ariaLabel}
      {..._handlers}
      onClick={onClick}
    >      
      <Svg w="34" width="100%" height="100%">
        <g>
          {children}
        </g>
      </Svg>
    </button>
   );
};

export const BtMinus = (props: CircleButtonProps) => (
  <CircleButton {...props}>
    <path d="M8 16 H24" strokeWidth="3" />
  </CircleButton>
)

export const BtPlus = (props: CircleButtonProps) => (
  <CircleButton {...props}>
    <path d="M8 16 H24" strokeWidth="3" />
    <path d="M16 8 V24" strokeWidth="3" />
  </CircleButton>
)
