import React from "react";

import { Route, Switch, BrowserRouter as Router } from "react-router-dom";

import SideBar from "./components/SideBar";

const App = () => (
  <Router>
    <Switch>
      <Route exact path="/" render={() => <div>Home</div>} />
      <Route exact path="/about" render={() => <div>About</div>} />
      <Route exact component={SideBar} path="/dashboard" />
    </Switch>
  </Router>
);

export default App;
