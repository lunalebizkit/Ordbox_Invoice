import { createContext, useContext, useState } from 'react';

export const CanchaContext = createContext();

export const CanchaProvider = ({children})=>{
    const [canchas, setCanchas] = useState([]);
    const [deportId, setDeportId] = useState(null);
    return(
        <CanchaContext.Provider value={{canchas, setCanchas, deportId, setDeportId}}>
            {children}
        </CanchaContext.Provider>
    );
}

export const useCanchas = () => { const context = useContext(CanchaContext);
  if (!context) throw new Error('useCanchas must be used within a CanchasProvider');
  return context;}
;