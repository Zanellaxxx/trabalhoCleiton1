import Header from './components/Header';
import Banner from './components/Banner';
import Sidebar from './components/Sidebar';
import GridBlock from './components/GridBlock';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <Banner />
      <main className="main-content">
        <div className="content-container">
          <Sidebar />
          <div className="grid-container">
            <GridBlock number="1" />
            <GridBlock number="2" />
            <GridBlock number="3" />
            <GridBlock number="4" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;