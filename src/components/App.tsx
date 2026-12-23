import useHotKeysHandler from './hotkeys/useHotKeysHandler'

import StationList from './radio/StationList';
import AudioPlayer from './radio/AudioPlayer';

const CL = "app-radio-player";

const App = () => {      
  useHotKeysHandler(true)
      
  return (          
    <div className={CL}>
      <AudioPlayer />
      <StationList />
    </div>          
  );
}

export default App
