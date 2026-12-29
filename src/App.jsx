import Header from "./components/Header";
import Container from "./components/Container";
import BookOrder from "./components/BookOrder";
import CardsControlled from './components/CardsControlled';
import CardsUncontrolled from './components/CardsUncontrolled';
import Timer from "./components/Timer";

function App() {
  return (
    <div>
      <Header />
      <Container/>
      <BookOrder/>
      <CardsControlled />
      <CardsUncontrolled />
      <Timer />
    </div>
  )
}
export default App;
