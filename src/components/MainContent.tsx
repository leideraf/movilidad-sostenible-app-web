import Home from '../Pages/Home';
import Dashboard from '../Pages/Dashboard';
import Usuarios from '../Pages/Usuarios';
import CO2 from '../Pages/CO2';
import Rutas from '../Pages/Rutas';
import Puntos from '../Pages/Puntos';

interface MainContentProps {
  activeMenu: string;
  isSidebarExpanded: boolean;
}

export default function MainContent({ activeMenu, isSidebarExpanded }: MainContentProps) {
  
  const renderContent = () => {
    switch(activeMenu) {
      case 'home':
        return <Home />;
      case 'dashboard':
        return <Dashboard />;
      case 'usuarios':
        return <Usuarios />;
      case 'co2':
        return <CO2 />;
      case 'rutas':
        return <Rutas />;
      case 'puntos':
        return <Puntos />;
      default:
        return <Home />;
    }
  };

  return (
    <main 
      className={`mt-16 p-8 bg-gray-50 min-h-screen transition-all duration-300 ${
        isSidebarExpanded ? 'ml-64' : 'ml-20'
      }`}
    >
      {renderContent()}
    </main>
  );
}