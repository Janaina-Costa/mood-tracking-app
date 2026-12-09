import './app.css';
import Navbar from './components/Header/Navbar';

function App() {
  return (
    <div className="flex flex-col items-center ">
      <div className="pt-8 px-4 w-full lg:max-w-292.5 ">
        <Navbar />
      </div>
    </div>
  );
}

export default App;
