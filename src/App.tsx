import './app.css';
import GreetingSection from './components/Header/GreetingSection';
import Navbar from './components/Header/Navbar';

function App() {
  return (
    <div className="flex flex-col items-center ">
      <div className="pt-8 px-4 w-full lg:max-w-292.5 ">
        <Navbar />
        <GreetingSection userName="userName" />
      </div>
    </div>
  );
}

export default App;
