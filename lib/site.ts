// One place for business details. Replace the placeholders before going live.
export const site = {
  name: "Mob",
  city: "Philadelphia",
  // TODO: real booking phone + email
  phone: "(215) 555-0123",
  phoneHref: "tel:+12155550123",
  smsHref: "sms:+12155550123",
  email: "rides@example.com",
  vehicles: ["Tesla Model Y", "Black SUV"] as const,
  tripTypes: ["Point to point", "Hourly"] as const,
};

// A real quote produced by Mob Dispatch (SoHo, NYC → Philadelphia, Black SUV).
// App prices are Dispatch's estimates from posted rates, not live app quotes.
export const exampleQuote = {
  from: "SoHo, New York",
  to: "Philadelphia, PA",
  vehicle: "Black SUV",
  miles: 99.2,
  minutes: 115,
  mob: 345,
  uber: 552,
  lyft: 387,
};
