import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchClientsData, fetchTradesData, fetchEmployeesData, fetchIncentivesSnapshot } from '../api/portalApi';
import { createSocketSubscriptionStream } from '../socket/socket';

const PortalContext = createContext();

export function PortalProvider({ children }) {
  const [clients, setClients] = useState([]);
  const [trades, setTrades] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [incentives, setIncentives] = useState([]);
  const [syncStatus, setSyncStatus] = useState('Sync Connection Established.');
  const [viewLoading, setViewLoading] = useState(true);

  const loadDataFromLocalCacheStore = useCallback(async () => {
    try {
      const [cRes, tRes, eRes, iRes] = await Promise.all([
        fetchClientsData(),
        fetchTradesData(),
        fetchEmployeesData(),
        fetchIncentivesSnapshot()
      ]);
      setClients(cRes);
      setTrades(tRes);
      setEmployees(eRes);
      setIncentives(iRes.incentives || []);
      if (iRes.syncStatus) setSyncStatus(iRes.syncStatus);
    } catch (e) {
      console.error("Failed loading data frame snapshot from regional engine caches.", e);
    } finally {
      setViewLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDataFromLocalCacheStore();

    const openSocket = createSocketSubscriptionStream((event, data) => {
      if (event === 'sync_status') {
        setSyncStatus(data.message);
      } else if (event === 'data_updated') {
        loadDataFromLocalCacheStore();
      }
    });

    return () => openSocket.close();
  }, [loadDataFromLocalCacheStore]);

  return (
    <PortalContext.Provider value={{ clients, trades, employees, incentives, syncStatus, viewLoading, reloadStore: loadDataFromLocalCacheStore }}>
      {children}
    </PortalContext.Provider>
  );
}

export const usePortalStore = () => useContext(PortalContext);