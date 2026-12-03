export const initialOrders = [
  { id: "ORD101", customer: "Ravi Kumar", address: "T Nagar, Chennai", distance: 3.2, payout: 85, status: "Pending", time: "10:30 AM" },
  { id: "ORD102", customer: "Priya S", address: "Adyar, Chennai", distance: 5.1, payout: 110, status: "Picked Up", time: "11:15 AM" },
  { id: "ORD103", customer: "Arun M", address: "Velachery, Chennai", distance: 4.4, payout: 95, status: "Pending", time: "11:40 AM" },
  { id: "ORD104", customer: "Sneha R", address: "Anna Nagar, Chennai", distance: 6.8, payout: 130, status: "Pending", time: "12:05 PM" },
  { id: "ORD105", customer: "Karthik V", address: "Mylapore, Chennai", distance: 2.5, payout: 70, status: "Picked Up", time: "12:20 PM" },
  { id: "ORD106", customer: "Divya L", address: "Tambaram, Chennai", distance: 8.9, payout: 150, status: "Delivered", time: "9:45 AM" },
  { id: "ORD107", customer: "Manoj P", address: "Porur, Chennai", distance: 7.3, payout: 120, status: "Delivered", time: "10:05 AM" },
];

export const weekly = [
  { day: "Mon", amount: 820 }, { day: "Tue", amount: 950 }, { day: "Wed", amount: 700 },
  { day: "Thu", amount: 1100 }, { day: "Fri", amount: 1250 }, { day: "Sat", amount: 1400 },
  { day: "Sun", amount: 0 },
];

export const baseEarnings = 270; // already earned today from delivered orders
