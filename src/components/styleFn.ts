import type { CSSProperties } from './types';

const _isArr = Array.isArray;

type CnType = string | undefined
type CnTupleType = [boolean | undefined, CnType]
type ItemCnType = CnTupleType | CnType

const _getCn = (arrOrStr: ItemCnType): CnType => _isArr(arrOrStr)
  ? arrOrStr[0] ? arrOrStr[1] : ''
  : arrOrStr || '';

export const crCn = (...args: Array<ItemCnType>): CnType => {
  const _cl1 = _getCn(args[0])
  , _cl2 = _getCn(args[1]);
  return _cl1
    ? _cl2 ? `${_cl1} ${_cl2}` : _cl1
    : _cl2 || void 0 ;
};

export const crClColorBlack = (
  cn: string | undefined
) => crCn(cn, 'black')

export const COLOR_RADIO = '#00bcd4'

const S_BLOCK: CSSProperties = { display: 'block' }
, S_NONE: CSSProperties = { display: 'none' };

export const crShowStyle = (isShow?: boolean) => isShow
  ? S_BLOCK
  : S_NONE