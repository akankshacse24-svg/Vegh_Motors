export const business = {
  name: 'Vegh Motors',
  tagline: 'Independent multi-brand motorcycle service in Bengaluru',
  address: 'Sivanchetti Gardens, Bengaluru, Karnataka, India — VERIFY BEFORE PUBLISHING',
  phone: '+91 9916104063',
  whatsapp: '919916104063',
  email: 'service@example.com',
  hours: 'Hours to be confirmed',
  landmark: 'Landmark to be confirmed',
  mapQuery: 'Vegh Motors, Sivanchetti Gardens, Bengaluru',
  experience: 'Years of experience to be confirmed',
};

export const brands = ['Royal Enfield','Honda','Yamaha','TVS','Bajaj','KTM','Suzuki','Hero','Jawa','Yezdi','Triumph','Other motorcycles'];

export const services = [
  ['General motorcycle servicing','Routine inspection, adjustments and maintenance for everyday riding.','Uneven running, unusual noise, overdue service','2–4 hours'],
  ['Periodic maintenance','Scheduled checks based on time, usage and manufacturer recommendations.','Service interval reached, mileage milestone','2–4 hours'],
  ['Engine diagnostics and repair','Inspection and repair support for common engine performance concerns.','Smoke, loss of power, noise, overheating','Same day–2 days'],
  ['Oil and filter replacement','Engine oil and filter replacement with suitable consumables.','Old oil, dark oil, service interval reached','30–60 min'],
  ['Brake inspection and repair','Inspection of pads, discs, drums, fluid and controls.','Squealing, vibration, weak braking','1–3 hours'],
  ['Clutch and gearbox service','Inspection and adjustment of clutch operation and transmission concerns.','Hard shifting, clutch slip, abnormal noise','2–6 hours'],
  ['Chain cleaning, lubrication and adjustment','Chain inspection, cleaning, lubrication and tension adjustment.','Slack chain, noise, jerky drive','45–90 min'],
  ['Tyre inspection and replacement','Tyre condition, pressure and wear inspection with replacement support.','Low tread, cracks, punctures, vibration','1–2 hours'],
  ['Wheel alignment and balancing','Wheel and handling checks to support stable riding.','Pulling, vibration, uneven wear','1–2 hours'],
  ['Battery inspection and replacement','Battery health and charging-system checks.','Slow start, dim lights, repeated discharge','30–90 min'],
  ['Electrical diagnostics','Inspection of starting, lighting, charging and wiring issues.','Starting trouble, flickering lights, electrical faults','1–4 hours'],
  ['Suspension repair','Inspection and repair support for forks, shocks and related components.','Oil leakage, bouncing, harsh ride','2–6 hours'],
  ['Fuel system and carburetor service','Cleaning and adjustment support for applicable motorcycles.','Poor pickup, rough idle, fuel smell','2–4 hours'],
  ['Fuel-injection diagnostics','Diagnostic checks for applicable fuel-injected motorcycles.','Warning light, poor mileage, hesitation','1–4 hours'],
  ['Motorcycle washing and detailing','Cleaning and detailing for a refreshed finish.','Dust, road grime, neglected surfaces','1–3 hours'],
  ['Pre-ride and safety inspection','Practical checks before a long ride or after storage.','Planning a trip, long storage, safety concern','45–90 min'],
  ['Breakdown / roadside assistance','Roadside support where technician availability and location permit.','No-start, minor roadside fault','Subject to availability'],
].map(([name,description,signs,time])=>({name,description,signs,time}));

export const demoTestimonials = [
  {name:'Demo customer A', text:'Sample testimonial for presentation only. Replace with a genuine customer review after permission is obtained.'},
  {name:'Demo customer B', text:'Demonstration content: clear communication and service experience can be described here once verified.'},
  {name:'Demo customer C', text:'Placeholder feedback for the prototype. No rating or real customer claim is implied.'}
];

export const gallery = [
  ['Workshop environment','https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80'],
  ['Motorcycle servicing','https://images.unsplash.com/photo-1558980664-10ea7b3b1c8a?auto=format&fit=crop&w=1200&q=80'],
  ['Engine inspection','https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80'],
  ['Brake and wheel work','https://images.unsplash.com/photo-1558980394-0c1a0b5c7e5b?auto=format&fit=crop&w=1200&q=80'],
  ['Chain maintenance','https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1200&q=80'],
  ['Electrical diagnostics','https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=80'],
  ['Motorcycle cleaning','https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=80'],
  ['Before and after — replace with genuine photos','https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1200&q=80']
].map(([title,src])=>({title,src}));
