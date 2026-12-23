import { HK_PLAY, HK_MUTE } from '../hotkeys/hotkeys';
import { CircleButton } from './CircleButton';

export interface BtPlayProps {
  isPlaying: boolean,
  onPlay: () => void,
  onPause: () => void 
}

const IconPlay = (
  <path d="M12.458 22.667l10-6.5-10-6.5z" />
);
const IconPause = (
  <>
    <path d="M11 9h3v13h-3v-13z" />
    <path d="M18 9h3v13h-3v-13z" />
  </>
);

const BtPlayOrPause = (props: BtPlayProps) => { 
  const [hotKey, ariaLabel, onClick, svgIcon] = props.isPlaying
    ? [HK_MUTE, 'Mute', props.onPause, IconPause]
    : [HK_PLAY, 'Play', props.onPlay, IconPlay];
    
  return (
    <CircleButton       
      hotKey={hotKey} 
      ariaLabel={ariaLabel}
      onClick={onClick}       
    >
      {svgIcon}
    </CircleButton>
  );
}

export default BtPlayOrPause
