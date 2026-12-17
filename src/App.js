import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
// import ReactDOM from 'react-dom';
import Practice from './components/practice.jsx';
import Basic from './components/basic.jsx';
import Welcome from './components/welcome.jsx';
import Profile from './components/profile.jsx';
import Hooks from './components/hooks.jsx';
import { ThemePage } from './components/themedButton.jsx';
import Api from './components/api.jsx';
import Handling from './components/handling.jsx';

import UseRef from './components/useRef.jsx';
import ContainerComponent from './components/container-component.jsx';
import LocalState from './components/localState.jsx';
import CounterReducer from './components/reducers.jsx';
import ReducerRegistry from './components/reducerRegistry.jsx';
import Tabs from './components/tabs/tabs.jsx';
import InlineTabs from './components/tabs/inline-tabs.jsx';
import Provider from './components/redux/provider.jsx';
import Counter from './components/redux-more/conter.jsx';
import MyStore from './myStore.jsx';
import { StateDemo } from './components/state-demo.jsx';
import { CountHistory } from './components/count-history.jsx';
import { ShoppingCart } from './components/state-lifting-in-cart.jsx';
import { CounterWithReducer } from './components/counterWithReducer.jsx';
import { CounterWithInit } from './components/counterWithInit.jsx';
import { CustomCounterWithReducer } from './components/customeCounterWithReducer.jsx';
import { ShoppingCartWithReducer } from './components/ShoppingCartWithReducer.jsx';
import Dashboard from './components/context/context-demo.jsx';
import { UseRefDemo } from './components/stopWatch.jsx';
import TodoList from './components/tasks/todoList.jsx';
import FormValidation from './components/formValidation.jsx';
import Products from './components/products.jsx';
import Email from './components/email.jsx';
import MonsterGame from './components/monsterGame.jsx';
import ContactForm from './components/contactForm.jsx';
import MathQuiz from './components/mathQuiz.jsx';
import CustomQuiz from './components/customQuiz.jsx';

const pages = [
  { path: '/', label: 'Dashboard' },
  { path: '/ShoppingCart', label: 'Product Cart State Lifting' },
  { path: '/stateDemo', label: 'State Demo' },
  { path: '/useRefDemo', label: 'Stop Watch/focus useRef' },
  { path: '/CountHistory', label: 'Count History' },
  { path: '/CounterWithReducer', label: 'Counter With Reducer' },
  { path: '/CustomCounterWithReducer', label: 'Custom Counter With Reducer' },
  { path: '/CounterWithInit', label: 'Counter With Init' },
  { path: '/ShoppingCartWithReducer', label: 'Shopping Cart With Reducer' },
  { path: '/counter', label: 'Redux More Counter' },
  { path: '/practice', label: 'Practice' },
  { path: '/myStore', label: 'My Store' },
  { path: '/tabs', label: 'Tabs' },
  { path: '/basic', label: 'Basic' },
  { path: '/welcome', label: 'Welcome' },
  { path: '/profile', label: 'Profile' },
  { path: '/hooks', label: 'Hooks' },
  { path: '/useRef', label: 'UseRef' },
  { path: '/containerComponent', label: 'Container Component' },
  { path: '/localState', label: 'Local State' },
  { path: '/counterReducer', label: 'Counter Reducer' },
  { path: '/reducerRegistry', label: 'Reducer Registry' },
  { path: '/inlineTabs', label: 'Inline Tabs' },
  { path: '/redux/provider', label: 'Redux Provider' },
  { path: '/theme', label: 'Theme' },
  { path: '/handling', label: 'Handling' },
  { path: '/api', label: 'API' },
  { path: '/todoList', label: 'Todo List' },
  { path: '/formValidation', label: 'Form Validation' },
  { path: '/products', label: 'Products' },
  { path: '/email', label: 'Email' },
  { path: '/monsterGame', label: 'Monster Game' },
  { path: '/contactForm', label: 'Contact Form' },
  { path: '/mathQuiz', label: 'Math Quiz' },
  { path: '/customQuiz', label: 'Custom Quiz' },
];

function App() {
  return (
  <BrowserRouter>
    <nav className="page-nav">
      {pages.map((page) => (
        <NavLink key={page.path} to={page.path} end>
          {page.label}
        </NavLink>
      ))}
    </nav>
    <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/ShoppingCart" element={<ShoppingCart />} />
        <Route path="/stateDemo" element={<StateDemo />} /> 
        <Route path="/useRefDemo" element={<UseRefDemo />} />
        <Route path="/CountHistory" element={<CountHistory />} />
        <Route path="/CounterWithReducer" element={<CounterWithReducer />} />
        <Route path="/CustomCounterWithReducer" element={<CustomCounterWithReducer />} />
        <Route path="/CounterWithInit" element={<CounterWithInit />} />
        <Route path="/ShoppingCartWithReducer" element={<ShoppingCartWithReducer />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/myStore" element={<MyStore />} />
        <Route path="/tabs" element={<Tabs />} />
        <Route path="/basic" element={<Basic />} />
        <Route path="/welcome" element={<Welcome name="vijayta" />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/hooks" element={<Hooks />} />
        <Route path="/useRef" element={<UseRef />} />
        <Route path="/containerComponent" element={<ContainerComponent />} />
        <Route path="/localState" element={<LocalState />} />
        <Route path="/counterReducer" element={<CounterReducer />} />
        <Route path="/reducerRegistry" element={<ReducerRegistry />} />
        <Route path="/inlineTabs" element={<InlineTabs />} />
        <Route path="/redux/provider" element={<Provider />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/theme" element={<ThemePage />} />
        <Route path="/handling" element={<Handling />} />
        <Route path="/api" element={<Api />} />
        <Route path="/todoList" element={<TodoList />} />
        <Route path="/formValidation" element={<FormValidation />} />
        <Route path="/products" element={<Products />} />
        <Route path="/email" element={<Email />} />
        <Route path="/monsterGame" element={<MonsterGame />} />
        <Route path="/contactForm" element={<ContactForm />} />
        <Route path="/mathQuiz" element={<MathQuiz />} />
        <Route path="/customQuiz" element={<CustomQuiz />} />
    </Routes>
  </BrowserRouter>
  );
}

export default App;

