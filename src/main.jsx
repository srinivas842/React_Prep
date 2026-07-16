import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { TogglePwd } from './Practice_IN/TogglePwd.jsx'
//import App from './App.jsx'
//import { Hooks } from './Hooks_Modules/Hooks.jsx'
//import { PageLoad } from './Hooks_Modules/PageLoad.jsx'
//import { List } from './Practice_IN/List.jsx'
import { Search_filter } from './Practice_IN/Search_filter.jsx'

//import {Counter} from './Practice_IN/Counter.jsx'
import { API_FETCH } from './Practice_IN/API_FETCH.jsx';
import { Controlled_form } from './Practice_IN/Controlled_form.jsx'
import { Condition } from './Practice_IN/Condition.jsx'
import { Login_Valid } from './Practice_IN/Login_Valid.jsx'
import { USEMEMO } from './Practice_IN/USEMEMO.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  
  <USEMEMO/>

  </StrictMode>
)
