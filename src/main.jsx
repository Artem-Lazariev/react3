import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {getData} from "./json.jsx";
import {User} from './user.jsx';
import {List} from "./list.jsx";
import {Tran} from "./tran.jsx";
import {Stat} from "./stat.jsx";
let data= await getData()


createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Stat data={data[2]}/>
      <Tran datat={data[3]}/>
      <List friends={data[1]} />
      <User dataf={data} />
    </StrictMode>,
)
