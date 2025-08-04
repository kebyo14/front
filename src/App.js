
import './App.css';
import pic1 from './images/pic1.jpg';
import a3 from './images/a3.png';
import a4 from './images/a4.png';
import a2 from './images/a2.png';
import a5 from './images/a5.png';




function App() {
  return (
    <div className="App">
      <h1>About us</h1>
      <div className="header">
        <div className="header-img">
          <img src={pic1} className="App-logo" alt="logo" />
          <p>Go trip - a store for lovers of outdoor activities. Here you will find everything you need for a safe trip to nature, climbing mountains and much more. We have been working since 2003, we provide everything necessary for large expeditions, small groups of tourists, as well as those who just like to travel in comfort.
            Safety is above all! Before you go hiking, you need to protect yourself from injury, overheating or frostbite, which is why special equipment is needed.</p>
        </div>
      </div>
      <div className='catalog'>
        <h2>Catalog</h2>
      <div className='catalog-list'>
        <div className='catalog-clothes'>
          <img src={a3} className="catalog-img" alt="catalog" />
          <h3>Clothes</h3>
        </div>
        <div className='catalog-shoes'>
          <img src={a2} className="catalog-img" alt="catalog" />
          <h3>Shoes</h3>
        </div>
        <div className='catalog-clothes'>
          <img src={a4} className="catalog-img" alt="catalog" />
          <h3>Tents</h3>
        </div>
        <div className='catalog-clothes'>
          <img src={a5} className="catalog-img" alt="catalog" />
          <h3>Backpacks</h3>
        </div>
        </div>
        </div>
        
      
    </div>
  );
}

export default App;
