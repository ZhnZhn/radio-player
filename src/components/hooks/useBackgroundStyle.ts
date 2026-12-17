import { useContext } from '../uiApi';

import AppContext from '../AppContext';
import uiThemeImpl from '../ui-theme/uiTheme';

const useBackgrounStyle = () => {
  const {
    sApp, 
    useSelector
  } = useContext(AppContext)        
  , uiTheme = useSelector(sApp.uiTheme);    
  return uiThemeImpl.toBg(uiTheme);     
};

export default useBackgrounStyle