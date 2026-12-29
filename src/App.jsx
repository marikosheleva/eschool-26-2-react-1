import Header from "./components/Header";
import Container from "./components/Container";
import BookOrder from "./components/BookOrder";
import CardsControlled from './components/CardsControlled';
import CardsUncontrolled from './components/CardsUncontrolled';

function App() {
  return (
    <div>
      <Header />
      <Container/>
      <BookOrder/>
      <CardsControlled />
      <CardsUncontrolled />
    </div>
  )
}
export default App;
