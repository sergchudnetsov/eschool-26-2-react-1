import Header from './Header'
import Container from './Container'
import BookOrder from './BookOrder'
import CardsControlled from './CardsControlled'
import CardsUncontrolled from './CardsUncontrolled'
import Timer from './Timer'
import Quotes from './Quotes'

export default function App() {
  return <main><Header /><Container /><BookOrder />
    <div className="pair"><CardsControlled /><CardsUncontrolled /></div>
    <div className="pair"><Timer /><Quotes /></div>
  </main>
}
