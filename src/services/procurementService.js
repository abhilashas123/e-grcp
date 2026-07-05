export const getProcurements = async () => {
  return [
    {
      id: "PR001",
      title: "Laptop Procurement",
      department: "IT",
      status: "Pending",
      amount: 120000,
      requester: "Abhilasha S",
      vendor: "Dell Technologies"
    },
    {
      id: "PR002",
      title: "Office Chairs",
      department: "Admin",
      status: "Approved",
      amount: 50000,
      requester: "Rahul",
      vendor: "IKEA"
    },
    {
      id: "PR003",
      title: "Printer Purchase",
      department: "Finance",
      status: "Rejected",
      amount: 25000,
      requester: "Kiran",
      vendor: "HP"
    }
  ];
};