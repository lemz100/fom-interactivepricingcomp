import './App.less';
import tick from './assets/images/icon-check.svg';
import { useState } from 'react';

function App() {
  const [slideSelection, setSlideSelec] = useState(2); // Default state when user enters the page
  const [billing, setBilling] = useState('monthly');

  function handleSlider(e) {
    setSlideSelec(e.target.value);
  }
  function handleBilling() {
    if(billing === 'monthly') {
      setBilling('yearly');
    } else {
      setBilling('monthly');
    }
  }

  // Converts price from monthly to yearly 
  function convertPrice(price) {
    let yearly = (price * 12) * 0.75;
    // Takes into account 25% discount
    return yearly;
  }
  const options = [
    {
      pageview: '10K',
      price: 8
    },
    {
      pageview: '50K',
      price: 12
    },
    {
      pageview: '100K',
      price: 16
    },
    {
      pageview: '500K',
      price: 24
    },
    {
      pageview: '1M',
      price: 36
    }
  ]

  const gradients = {
    0: 'linear-gradient(90deg,rgba(236, 240, 251, 1) 0%, rgba(236, 240, 251, 1) 0%)',
    1: 'linear-gradient(90deg,rgba(164, 243, 235, 1) 25%, rgba(236, 240, 251, 1) 25%)',
    2: 'linear-gradient(90deg,rgba(164, 243, 235, 1) 50%, rgba(236, 240, 251, 1) 50%)',
    3: 'linear-gradient(90deg,rgba(164, 243, 235, 1) 75%, rgba(236, 240, 251, 1) 75%)',
    4: 'linear-gradient(90deg,rgba(164, 243, 235, 1) 100%, rgba(236, 240, 251, 1) 100%)'
  }

  return (
    <>
    <div className='bg-top'>
      <span className='content'>
        <span className="text">
          <p className="title">Simple, traffic based pricing</p>
          <p className="desc">Sign up for our 30-day trial. No credit card required.</p>
        </span>
      </span>
    </div>
    <div className="card">
      <div className="top">
        <p className="header">
          {options[slideSelection].pageview} pageviews
        </p>
        <div className="slider" >
          <input 
            type="range" 
            list="pricingList"
            style={{ background: gradients[slideSelection] }} 
            step="1" min='0' max='4'
            onChange={(e) => handleSlider(e)}
            />
          <datalist id="pricingList">
            <option value="8"></option>
            <option value="12"></option>
            <option value="16"></option>
            <option value="24"></option>
            <option value="32"></option>
          </datalist>
        </div>
        <span className="pricing">
          <p className="price">${billing === 'monthly' ? options[slideSelection].price : convertPrice(options[slideSelection].price)}.00</p>
          <p className="duration">/ {billing === 'monthly' ? 'month' : 'year'}</p>
        </span>
      </div>
      <div className="billing">
        <p className="monthly">Monthly Billing</p>
        <div className="selection">
          <div 
            className="rect"
            style={{ justifyContent: billing === 'monthly' ? 'flex-start' : 'flex-end' }}
            onClick={handleBilling}
            >
            <div 
              className="oval"
              onClick={handleBilling}
            ></div>
          </div>
        </div>
        <p className="yearly">Yearly Billing <span>-25%</span></p>
      </div>
      <div className="line"></div>
      <span className="features">
        <span className="feature">
          <img src={tick} />
          <p>Unlimited websites</p>
        </span>
        <span className="feature">
          <img src={tick} />
          <p>100% data ownership</p>
        </span>
        <span className="feature">
          <img src={tick} />
          <p>Email reports</p>
        </span>
      </span>
      <button>Start my trial</button>
    </div>
    </>
  );
}

export default App
