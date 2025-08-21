
import './App.css';
// import  {Newfile} from './components/login';
import {Sidebar} from './components/sidebar';
import {Navebar} from './components/navebar';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import Home from "./components/Home";

  {/* //   <div>
  //  { <Newfile/>}
  //   </div> */}
    
      { function Dashboard() {
  return <h2>Dashboard Page</h2>;
}
function Products() {
  return <h2>Products Page</h2>;
} }

export default function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Layout wraps all dashboard pages */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} /> {/* Default page inside Layout */}
            {/* You can add more child routes like this */}
            {/* <Route path="products" element={<Products />} /> */}
          </Route>
        </Routes>
      </Router>
    </>
  );
}


