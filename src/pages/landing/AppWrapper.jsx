// src/pages/landing/AppWrapper.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import TawkControl from '../../components/Fragments/TawkControl';

function AppWrapper() {
  return (
    <>
      <TawkControl />
      <Outlet />
    </>
  );
}

export default AppWrapper;
