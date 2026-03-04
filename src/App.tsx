import { useState, type JSX } from 'react';
import SiteHeader from './components/SiteHeader'
import { type SwitchContextItemType, SwitchContext } from './contexts/SwitchContext';
import HomePage from './pages/HomePage';
import { ThemeContext } from './contexts/ThemeContext';

const Routes: Record<string, () => JSX.Element> = {
  'homePage': () => <HomePage />,
}

function App() {
  const [theme, toggleTheme] = useState("light");
  const [homePage, setHomePage] = useState(1);
  const [currentContext, setCurrentContext] = useState('homePage');
  const contextValue: SwitchContextItemType = {
    homePage: [homePage, setHomePage],
  };

  return (
    <SwitchContext.Provider value={{switchContext: contextValue, currentContext, setCurrentContext}}>
      <ThemeContext.Provider value={{theme, toggleTheme}}>
        <div className={theme === 'dark' ? 'dark' : ''}>
          <SiteHeader />
          {Routes[currentContext]()}
        </div>
      </ThemeContext.Provider>
    </SwitchContext.Provider>
  )
}

export default App;
