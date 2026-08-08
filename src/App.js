import { BrowserRouter, Switch, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Popular from "./pages/Popular";
import TopRated from "./pages/TopRated";
import Upcoming from "./pages/Upcoming";
import Search from "./pages/Search";
import MovieDetails from "./pages/MovieDetails";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="app-main">
        <Switch>
          <Route exact path="/" component={Popular} />
          <Route exact path="/top-rated" component={TopRated} />
          <Route exact path="/upcoming" component={Upcoming} />
          <Route exact path="/search/:query" component={Search} />
          <Route exact path="/movie/:movieId" component={MovieDetails} />
          <Route path="/" component={Popular} />
        </Switch>
      </main>
    </BrowserRouter>
  );
}

export default App;