export const fetchClientsData = async () => {
  const r = await fetch(`http://localhost:5000/api/clients`);
  return r.json();
};

export const fetchTradesData = async () => {
  const r = await fetch(`http://localhost:5000/api/trades`);
  return r.json();
};

export const fetchEmployeesData = async () => {
  const r = await fetch(`http://localhost:5000/api/employees`);
  return r.json();
};

export const fetchIncentivesSnapshot = async () => {
  const r = await fetch(`http://localhost:5000/api/incentives`);
  return r.json();
};