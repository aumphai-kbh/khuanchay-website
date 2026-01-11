import React from "react";

import { Routes, Route } from "react-router";

import MainLayout from "./Pages/MainLayout";
import Customer from "./Pages/Customer";
import Deposit from "./Pages/Deposit";
import NotFound from "./Pages/NotFound";
import Credit from "./Pages/Credit";
import Ifc from "./Pages/Ifc";
import Catalogue from "./Pages/Catalogue";
import BankingProcess from "./Pages/BankingProcess";

const App = () => {
  // Logic Parts
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Customer />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/credit" element={<Credit />} />
        <Route path="/ifc" element={<Ifc />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/bankingprocess" element={<BankingProcess />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

// Export parts
export default App;
