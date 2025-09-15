import React from 'react';

import {createRoot} from 'react-dom/client';

import Calendar from './src/Calendar';

document.body.innerHTML = '<div id="app"></div>';

const root = createRoot(document.getElementById('app'));
root.render(<Calendar 
  withTime
  placeholder="start by choosing something"
  value="25.06.2020, 10:30"
  onChange={(value) => {
    console.log('root change', value)
  }}
/>);