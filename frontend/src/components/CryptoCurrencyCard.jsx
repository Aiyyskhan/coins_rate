import { Card, Space } from 'antd';

function CryptoCurrencyCard(props) {
    const { currency } = props;
    const price = currency.quote.USD.price.toFixed(2);

    return (
        <Card 
        title={
            <div className='flex items-center gap-3'>
                <img src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${currency.id}.png`} alt="" />
                <span>{currency.name} ({currency.symbol})</span>
            </div>
        } 
        style={{ width: 300 }}>
            <p>Текущая цена: {price}$</p>
            <p>Card content</p>
            <p>Card content</p>
        </Card>
    );
}

export default CryptoCurrencyCard;