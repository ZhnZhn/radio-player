import type { CSSProperties } from "../types";
import { COLOR_RADIO } from "../styleFn";

export const S_ROW: CSSProperties = {
  height: 35,
  transition: 'height 0.3s ease-out'
}
export const S_SLIDER: CSSProperties = {
  display: 'inline-block',
  width: 200,
  maxWidth: 'calc(100vw - 210px)',
  marginRight: 16
}
export const S_VOLUME: CSSProperties = {
  display: 'inline-block',
  position: 'relative',
  top: -10,    
  width: 46,
  paddingLeft: 5,
  color: COLOR_RADIO,
  fontSize: 22,
  fontWeight: 400
}
export const S_GAP: CSSProperties = {
  display: 'inline-block',
  width: 12
}  
  