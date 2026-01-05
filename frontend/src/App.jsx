import { Menu, Spin } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import CryptoCurrencyCard from './components/CryptoCurrencyCard';
import { use } from 'react';

// const items = [
//   {
//     key: 'sub1',
//     label: 'Список криптовалют',
//     icon: null,
//     children: [
//       { key: '1', label: 'Option 1' },
//       { key: '2', label: 'Option 2' },
//       { key: '3', label: 'Option 3' },
//       { key: '4', label: 'Option 4' },
//     ],
//   },  
// ];

const App = () => {
  const [currencies, setCurrencies] = useState([]);
  const [currencyId, setCurrencyId] = useState(1);
  const [currencyData, setCurrencyData] = useState(null);

  const fetchCurrencies = async () => {
    axios.get('http://localhost:8000/cryptocurrencies')
      .then(response => {
        // console.log(response.data);
        const currenciesResponse = response.data;
        const menuItems = [
          {
            key: 'sub1',
            label: 'Список криптовалют',
            icon: null,
            children: currenciesResponse.map(currency => ({
              key: `${currency.id}`,
              label: `${currency.name} (${currency.symbol})`,
            })),
            type: 'group',
          },  
        ];
        setCurrencies(menuItems);
      })
      .catch(error => {
        console.error('There was an error fetching the cryptocurrencies!', error);
      });
  };

  const fetchCurrency = async () => {
    axios.get(`http://localhost:8000/cryptocurrencies/${currencyId}`)
      .then(response => {
        console.log(response.data);
        
        setCurrencyData(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the cryptocurrencies!', error);
      });
  };

  const onClick = e => {
    console.log('click ', Number(e.key)); //e);
    setCurrencyId(Number(e.key));
  };

  useEffect(() => {
    fetchCurrencies();
  }, []);

  useEffect(() => {
    setCurrencyData(null);
    fetchCurrency();
  }, [currencyId]);

  return (
    <div className='flex'>
      <Menu
        onClick={onClick}
        style={{ width: 256 }}
        defaultSelectedKeys={['1']}
        defaultOpenKeys={['sub1']}
        mode="inline"
        items={currencies}
        className='h-screen overflow-scroll'
      />
      <div className='mx-auto my-auto'>
        {currencyData ? <CryptoCurrencyCard currency={currencyData} /> : <Spin size='large' />}
      </div>
    </div>
  );
};

export default App;