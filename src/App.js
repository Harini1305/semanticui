import "./App.css";

import Welcome from "./Welcome";
import Menu from "./Menu";
import Notification from "./Notification";
import Loader from "./Loader";
import Fetch from "./Fetch";
import ImageComponent from "./Image";
import Products from "./Products";

function App() {
  return (
    <div className="App">
      <h1>React Components Demo App</h1>

      <hr />

      <h2>Welcome Message</h2>
      <Welcome />

      <hr />

      <h2>Menu Component</h2>
      <Menu />

      <hr />

      <h2>Notification Component</h2>
      <Notification />

      <hr />

      <h2>Loader Component</h2>
      <Loader />

      <hr />

      <h2>Fetch API Component</h2>
      <Fetch />

      <hr />

      <h2>Image Component</h2>
      <ImageComponent />
      <hr />

      <h2>Products Component</h2>
      <Products />
    </div>
  );
}

export default App;
