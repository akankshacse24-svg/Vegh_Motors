
'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  CalendarCheck,
  Users,
  Wrench,
  MessageSquare,
  LifeBuoy,
  Settings,
  Globe,
  LogOut,
  Bike,
  Menu,
  X,
} from 'lucide-react';

import { statusLabels } from '@/lib/storage';
import { BookingStatus } from '@/lib/types';

const statuses = Object.entries(statusLabels) as [
  BookingStatus,
  string
][];

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Bookings', icon: CalendarCheck },
  { label: 'Customers', icon: Users },
  { label: 'Services', icon: Wrench },
  { label: 'Complaints', icon: MessageSquare },
  { label: 'Roadside Requests', icon: LifeBuoy },
  { label: 'Website Settings', icon: Settings },
];

type Section = (typeof navItems)[number]['label'];

type Service = {
  id: string;
  name: string;
  description: string | null;
  estimatedPrice: number | string | null;
  isActive: number | boolean;
  createdAt?: string;
};

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [rows, setRows] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [services, setServices] = useState<Service[]>([]);
const [serviceLoading, setServiceLoading] = useState(false);
const [serviceSaving, setServiceSaving] = useState(false);

const [showServiceForm, setShowServiceForm] = useState(false);
const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

const [serviceName, setServiceName] = useState('');
const [serviceDescription, setServiceDescription] = useState('');
const [servicePrice, setServicePrice] = useState('');
  const [activeSection, setActiveSection] =
    useState<Section>('Dashboard');
  const [mobileMenu, setMobileMenu] = useState(false);
const [customers, setCustomers] = useState<any[]>([]);
const [customerSearch, setCustomerSearch] = useState('');
const [customersLoading, setCustomersLoading] = useState(false);
const [customersError, setCustomersError] = useState('');
const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
const [customerDetailsLoading, setCustomerDetailsLoading] = useState(false);
const [customerDetailsError, setCustomerDetailsError] = useState('');

  // Fetch all bookings from MySQL.
  async function loadBookings() {
    try {
      const response = await fetch('/api/admin/bookings');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to load bookings.'
        );
      }

      setRows(data.bookings || []);
    } catch (error) {
      console.error('Loading admin bookings error:', error);
      alert('Unable to load bookings from the database.');
    }
  }

  // Fetch all services from MySQL.
async function loadServices() {
  setServiceLoading(true);

  try {
    const response = await fetch('/api/admin/services');
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Unable to load services.');
    }

    setServices(data.services || []);
  } catch (error) {
    console.error('Loading services error:', error);
    alert('Unable to load services from the database.');
  } finally {
    setServiceLoading(false);
  }
}

  // Verify admin session when the page loads.
  useEffect(() => {
    async function checkAdminSession() {
      try {
        const response = await fetch('/api/admin/session');
        const data = await response.json();

        const authenticated =
          response.ok && data.authenticated === true;

        setAuthed(authenticated);

        if (authenticated) {
          await loadBookings();
          await loadServices();
        }
      } catch {
        setAuthed(false);
      } finally {
        setCheckingSession(false);
      }
    }

    checkAdminSession();
  }, []);

  useEffect(() => {
  if (activeSection === 'Customers') {
    loadCustomers();
  }
}, [activeSection]);

  // Admin login.
  async function login(e: React.FormEvent) {
    e.preventDefault();

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password: pass,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Login failed.');
        return;
      }

      setAuthed(true);
      setPass('');

      await loadBookings();
      await loadServices();
    } catch {
      alert('Unable to connect to the server. Please try again.');
    }
  }

  // Admin logout.
  async function logout() {
    try {
      const response = await fetch('/api/admin/logout', {
        method: 'POST',
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Logout failed. Please try again.');
        return;
      }

      setAuthed(false);
      setEmail('');
      setPass('');
      setActiveSection('Dashboard');
      setRows([]);
    } catch (error) {
      console.error('Admin logout error:', error);
      alert('Unable to log out. Please try again.');
    }
  }

  // Update booking status in MySQL.
  async function changeBookingStatus(
    bookingId: string,
    status: BookingStatus
  ) {
    try {
      const response = await fetch('/api/admin/bookings', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookingId,
          status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Unable to update booking status.');
        return;
      }

      await loadBookings();

      alert('Booking status updated successfully.');
    } catch (error) {
      console.error('Booking status update error:', error);
      alert('Unable to update booking status.');
    }
  }


// Reset the service form.
function resetServiceForm() {
  setServiceName('');
  setServiceDescription('');
  setServicePrice('');
  setEditingServiceId(null);
  setShowServiceForm(false);
}

// Add or edit a service.
async function saveService(e: React.FormEvent) {
  e.preventDefault();

  if (!serviceName.trim()) {
    alert('Please enter a service name.');
    return;
  }

  setServiceSaving(true);

  try {
    const response = await fetch('/api/admin/services', {
      method: editingServiceId ? 'PATCH' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: editingServiceId,
        name: serviceName.trim(),
        description: serviceDescription.trim(),
        estimatedPrice: servicePrice,
        isActive: 1,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Unable to save service.');
      return;
    }

    alert(data.message || 'Service saved successfully.');

    resetServiceForm();
    await loadServices();
  } catch (error) {
    console.error('Saving service error:', error);
    alert('Unable to save service.');
  } finally {
    setServiceSaving(false);
  }
}

async function loadCustomers() {
  setCustomersLoading(true);
  setCustomersError('');

  try {
    const response = await fetch('/api/admin/customers');
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Failed to load customers.');
    }

    setCustomers(result.customers);
  } catch (error) {
    console.error('Customers loading error:', error);
    setCustomersError('Unable to load customers. Please try again.');
  } finally {
    setCustomersLoading(false);
  }
}

async function loadCustomerDetails(customerId: string) {
  setCustomerDetailsLoading(true);
  setCustomerDetailsError('');
  setSelectedCustomer(null);

  try {
    const response = await fetch(
      `/api/admin/customers/${customerId}`
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || 'Unable to load customer details.'
      );
    }

    setSelectedCustomer(result);
  } catch (error) {
    console.error('Customer profile loading error:', error);

    setCustomerDetailsError(
      'Unable to load customer details. Please try again.'
    );
  } finally {
    setCustomerDetailsLoading(false);
  }
}

// Activate or deactivate a service.
async function toggleService(service: Service) {
  try {
    const response = await fetch('/api/admin/services', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: service.id,
        name: service.name,
        description: service.description,
        estimatedPrice: service.estimatedPrice,
        isActive: Boolean(service.isActive) ? 0 : 1,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Unable to update service.');
      return;
    }

    await loadServices();
  } catch (error) {
    console.error('Changing service status error:', error);
    alert('Unable to update service status.');
  }
}

  // Search bookings.
  const filtered = useMemo(
    () =>
      rows.filter((b) =>
        JSON.stringify(b)
          .toLowerCase()
          .includes(q.toLowerCase())
      ),
    [rows, q]
  );

  // Dashboard statistics.
  const pending = rows.filter(
    (b) => b.status === 'REQUEST_RECEIVED'
  ).length;

  const inProgress = rows.filter(
    (b) => b.status === 'WORK_IN_PROGRESS'
  ).length;

  const completed = rows.filter(
    (b) => b.status === 'COMPLETED'
  ).length;

  // Show loading screen while checking authentication.
  if (checkingSession) {
    return (
      <section className="section">
        <div className="container max-w-md text-center">
          <h1 className="display text-3xl font-bold">
            Verifying admin session...
          </h1>

          <p className="text-gray-500 mt-3">
            Please wait while we securely check your login.
          </p>
        </div>
      </section>
    );
  }
  
  // Admin login screen.
  if (!authed) {
    return (
      <section className="section">
        <div className="container max-w-md">
          <div className="eyebrow">Demonstration admin</div>

          <h1 className="display text-4xl font-bold mt-2">
            Workshop dashboard
          </h1>

          <p className="text-sm text-gray-600 mt-3">
            Admin credentials are verified securely using the
            database.
          </p>

          <form
            className="card p-6 mt-6 grid gap-4"
            onSubmit={login}
          >
            <div>
              <label className="label">Email</label>

              <input
                className="field"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="label">Password</label>

              <input
                className="field"
                type="password"
                required
                value={pass}
                onChange={(e) => setPass(e.target.value)}
              />
            </div>

            <button className="btn btn-primary">
              Sign in
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Mobile header */}
      <div className="lg:hidden flex items-center justify-between bg-gray-950 text-white p-4">
        <div className="flex items-center gap-2">
          <Bike size={25} />
          <span className="font-bold">VEGH MOTORS</span>
        </div>

        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle admin navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </div>

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside
          className={`${
            mobileMenu ? 'block' : 'hidden'
          } lg:block w-64 shrink-0 bg-gray-950 text-white p-5`}
        >
          <div className="hidden lg:flex items-center gap-3 mb-10">
            <Bike size={30} className="text-orange-400" />

            <div>
              <h2 className="font-bold tracking-wide">
                VEGH MOTORS
              </h2>

              <p className="text-xs text-gray-400">
                Admin Panel
              </p>
            </div>
          </div>

          <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">
            Management
          </p>

          <nav className="grid gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.label;

              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setActiveSection(item.label);
                    setMobileMenu(false);
                  }}
                  className={`flex items-center gap-3 w-full text-left rounded-lg px-4 py-3 text-sm transition ${
                    active
                      ? 'bg-orange-500 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-gray-800 mt-8 pt-5 grid gap-3">
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 rounded-lg"
            >
              <Globe size={19} />
              View Customer Website
            </Link>

            <button
              onClick={logout}
              className="flex items-center gap-3 px-4 py-3 text-sm text-red-300 hover:bg-gray-800 rounded-lg"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 p-5 md:p-8">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-sm text-gray-500">
                Vegh Motors / Admin
              </p>

              <h1 className="display text-3xl font-bold mt-1">
                {activeSection}
              </h1>
            </div>

            <div className="text-sm text-gray-600">
              Workshop Administration
            </div>
          </div>

          {/* Dashboard */}
          {activeSection === 'Dashboard' && (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { title: 'Total Bookings', value: rows.length },
                  { title: 'Pending Requests', value: pending },
                  { title: 'In Progress', value: inProgress },
                  { title: 'Completed', value: completed },
                ].map((item) => (
                  <div className="card p-5" key={item.title}>
                    <p className="text-sm text-gray-500">
                      {item.title}
                    </p>

                    <p className="display text-3xl font-bold mt-2">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="card p-6 mt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-bold">
                    Recent Bookings
                  </h2>

                  <button
                    className="btn btn-primary"
                    onClick={() => setActiveSection('Bookings')}
                  >
                    Manage Bookings
                  </button>
                </div>

                <p className="text-sm text-gray-500 mt-3">
                  {rows.length} booking record(s) currently available.
                </p>
              </div>
            </>
          )}

          {/* Bookings */}
          {activeSection === 'Bookings' && (
            <div className="card p-6">
              <h2 className="text-xl font-bold mb-4">
                Booking Management
              </h2>

              <input
                className="field"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search name, phone, registration, reference..."
              />

              <div className="table-wrap mt-5">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left border-b">
                      <th className="p-3">Reference</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Motorcycle</th>
                      <th className="p-3">Service</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Cost</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filtered.map((b) => (
                      <tr
                        key={b.id}
                        className="border-b last:border-0"
                      >
                        <td className="p-3 font-bold">
                          {b.referenceNumber}
                        </td>

                        <td className="p-3">
                          {b.customerName}
                          <br />

                          <span className="text-xs text-gray-500">
                            {b.customerPhone}
                          </span>
                          <br />

                          <span className="text-xs text-gray-500">
                            {b.customerEmail}
                          </span>
                        </td>

                        <td className="p-3">
                          {b.manufacturer}{' '}
                          {b.motorcycleModel}
                          <br />

                          <span className="text-xs text-gray-500">
                            {b.registrationNumber}
                          </span>
                        </td>

                        <td className="p-3">
                          {b.serviceType}
                        </td>

                        <td className="p-3">
                          <select
                            className="field min-w-[190px]"
                            value={b.status}
                            onChange={(e) =>
                              changeBookingStatus(
                                b.id,
                                e.target.value as BookingStatus
                              )
                            }
                          >
                            {statuses.map(([key, value]) => (
                              <option value={key} key={key}>
                                {value}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="p-3">
                          {b.estimatedCost !== null &&
                          b.estimatedCost !== undefined &&
                          Number.isFinite(Number(b.estimatedCost))
                            ? `₹${Number(b.estimatedCost).toLocaleString('en-IN')}`
                            : 'Not set'}
                        </td>
                      </tr>
                    ))}

                    {filtered.length === 0 && (
                      <tr>
                        <td
                          className="p-6 text-center text-gray-500"
                          colSpan={6}
                        >
                          No matching bookings.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <button
                className="btn btn-dark mt-5"
                onClick={() => exportCsv(filtered)}
              >
                Export CSV
              </button>
            </div>
          )}

          {/* Sections to implement in upcoming steps */}
          
{/* Services Management */}
{activeSection === 'Services' && (
  <div className="card p-6">
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h2 className="text-xl font-bold">
          Motorcycle Service Management
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Add, edit and manage the services offered by Vegh Motors.
        </p>
      </div>

      <button
        className="btn btn-primary"
        onClick={() => {
          if (showServiceForm) {
            resetServiceForm();
          } else {
            setEditingServiceId(null);
            setServiceName('');
            setServiceDescription('');
            setServicePrice('');
            setShowServiceForm(true);
          }
        }} 
      >
        {showServiceForm ? 'Cancel' : '+ Add Service'}
      </button>
    </div>

    {/* Add/Edit Service Form */}
    {showServiceForm && (
      <form
        onSubmit={saveService}
        className="border rounded-xl p-5 mb-6 grid gap-4"
      >
        <h3 className="font-bold text-lg">
          {editingServiceId ? 'Edit Service' : 'Add New Service'}
        </h3>

        <div>
          <label className="label">Service Name</label>
          <input
            className="field"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            placeholder="Enter service name"
            required
          />
        </div>

        <div>
          <label className="label">Description</label>
          <textarea
            className="field min-h-24"
            value={serviceDescription}
            onChange={(e) => setServiceDescription(e.target.value)}
            placeholder="Describe the motorcycle service"
          />
        </div>

        <div>
          <label className="label">
            Estimated Price (₹)
          </label>
          <input
            className="field"
            type="number"
            min="0"
            step="0.01"
            value={servicePrice}
            onChange={(e) => setServicePrice(e.target.value)}
            placeholder="Leave empty if not confirmed"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={serviceSaving}
        >
          {serviceSaving
            ? 'Saving...'
            : editingServiceId
              ? 'Update Service'
              : 'Add Service'}
        </button>
      </form>
    )}

    {/* Service List */}
    {serviceLoading ? (
      <p className="text-gray-500 py-6 text-center">
        Loading services...
      </p>
    ) : services.length === 0 ? (
      <p className="text-gray-500 py-6 text-center">
        No services found.
      </p>
    ) : (
      <div className="grid gap-4">
        {services.map((service) => (
          <div
            key={service.id}
            className="border rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold text-lg">
                  {service.name}
                </h3>

                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    Boolean(service.isActive)
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {Boolean(service.isActive) ? 'Active' : 'Inactive'}
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-2">
                {service.description || 'No description provided.'}
              </p>

              <p className="text-sm font-semibold mt-2">
                Estimated Price:{' '}
                {service.estimatedPrice !== null &&
                service.estimatedPrice !== undefined
                  ? `₹${Number(service.estimatedPrice).toLocaleString('en-IN')}`
                  : 'Not set'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                className="btn btn-dark"
                onClick={() => {
                  setEditingServiceId(service.id);
                  setServiceName(service.name);
                  setServiceDescription(service.description || '');
                  setServicePrice(
                    service.estimatedPrice !== null &&
                    service.estimatedPrice !== undefined
                      ? String(service.estimatedPrice)
                      : ''
                  );
                  setShowServiceForm(true);
                }}
              >
                Edit
              </button>

              <button
                className="btn"
                onClick={() => toggleService(service)}
              >
                {Boolean(service.isActive)
                  ? 'Deactivate'
                  : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
)}

{/* Customers Management */}
{activeSection === 'Customers' && (
  <div className="card p-6">
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h2 className="text-xl font-bold">
          Customer Management
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          View and manage registered customers.
        </p>
      </div>

      <div className="bg-orange-50 rounded-xl px-4 py-3">
        <p className="text-sm text-gray-500">
          Total Customers
        </p>
        <p className="text-2xl font-bold text-orange-600">
          {customers.length}
        </p>
      </div>
    </div>

    {/* Customer Search */}
    <input
      className="field"
      value={customerSearch}
      onChange={(e) => setCustomerSearch(e.target.value)}
      placeholder="Search by name, email or phone..."
    />

    {/* Customer Profile */}
{customerDetailsLoading && (
  <p className="text-center text-gray-500 py-6">
    Loading customer profile...
  </p>
)}

{customerDetailsError && (
  <div className="p-4 mt-4 rounded-xl bg-red-50 text-red-600">
    {customerDetailsError}
  </div>
)}

{selectedCustomer && (
  <div className="border rounded-xl p-5 mt-5">
    <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
      <div>
        <h3 className="text-xl font-bold">
          Customer Profile
        </h3>
        <p className="text-sm text-gray-500">
          Complete customer and service information
        </p>
      </div>

      <button
        className="btn btn-dark"
        onClick={() => {
          setSelectedCustomer(null);
          setCustomerDetailsError('');
        }}
      >
        Back to Customers
      </button>
    </div>

    {/* Personal Information */}
    <div className="bg-gray-50 rounded-xl p-4 mb-5">
      <h4 className="font-bold mb-3">Personal Information</h4>

      <div className="grid sm:grid-cols-2 gap-3 text-sm">
        <p><strong>Name:</strong> {selectedCustomer.customer.fullName}</p>
        <p><strong>Email:</strong> {selectedCustomer.customer.email}</p>
        <p><strong>Phone:</strong> {selectedCustomer.customer.phone}</p>
        <p><strong>Preferred Contact:</strong> {selectedCustomer.customer.preferredContact}</p>
      </div>
    </div>

    {/* Registered Motorcycles */}
    <h4 className="font-bold mb-3">Registered Motorcycles</h4>

    <div className="grid md:grid-cols-2 gap-4 mb-6">
      {selectedCustomer.motorcycles.map((motorcycle: any) => (
        <div key={motorcycle.id} className="border rounded-xl p-4">
          <h5 className="font-bold">
            {motorcycle.manufacturer} {motorcycle.model}
          </h5>
          <p className="text-sm text-gray-500 mt-2">
            Registration: {motorcycle.registrationNumber}
          </p>
          <p className="text-sm text-gray-500">
            Year: {motorcycle.manufactureYear}
          </p>
          <p className="text-sm text-gray-500">
            Fuel: {motorcycle.fuelType}
          </p>
          <p className="text-sm text-gray-500">
            Odometer: {motorcycle.odometer} km
          </p>
        </div>
      ))}

      {selectedCustomer.motorcycles.length === 0 && (
        <p className="text-sm text-gray-500">
          No motorcycles registered.
        </p>
      )}
    </div>

    {/* Booking History */}
    <h4 className="font-bold mb-3">Booking History</h4>

    <div className="space-y-3">
      {selectedCustomer.bookings.map((booking: any) => (
        <div key={booking.id} className="border rounded-xl p-4">
          <div className="flex flex-wrap justify-between gap-2">
            <strong>{booking.referenceNumber}</strong>
            <span className="text-sm font-semibold text-orange-600">
              {booking.status.replaceAll('_', ' ')}
            </span>
          </div>

          <p className="text-sm mt-2">
            {booking.manufacturer} {booking.motorcycleModel}
          </p>

          <p className="text-sm text-gray-500">
            Service: {booking.serviceType}
          </p>

          <p className="text-sm text-gray-500">
            Date: {new Date(booking.preferredDate).toLocaleDateString('en-IN')}
          </p>

          <p className="text-sm text-gray-500">
            Time: {booking.preferredTime}
          </p>

          <p className="text-sm text-gray-500 mt-2">
            Issue: {booking.issueDescription}
          </p>

          <p className="text-sm mt-2">
            Estimated Cost: {booking.estimatedCost != null
              ? `₹${Number(booking.estimatedCost).toLocaleString('en-IN')}`
              : 'Not set'}
          </p>
        </div>
      ))}

      {selectedCustomer.bookings.length === 0 && (
        <p className="text-sm text-gray-500">
          No booking history available.
        </p>
      )}
    </div>
  </div>
)}

    {/* Loading */}
    {customersLoading && (
      <p className="text-center text-gray-500 py-8">
        Loading customers...
      </p>
    )}

    {/* Error */}
    {!customersLoading && customersError && (
      <div className="text-center py-8">
        <p className="text-red-600 mb-3">
          {customersError}
        </p>

        <button
          className="btn btn-primary"
          onClick={loadCustomers}
        >
          Retry
        </button>
      </div>
    )}

    {/* Customer Table */}
    {!customersLoading && !customersError && (
      <div className="table-wrap mt-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="p-3">Customer</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Preferred Contact</th>
              <th className="p-3">Registered On</th>
              <th className="p-3">Bookings</th>
            </tr>
          </thead>

          <tbody>
            {customers
              .filter((customer) => {
                const search = customerSearch.toLowerCase().trim();

                return (
                  customer.fullName?.toLowerCase().includes(search) ||
                  customer.email?.toLowerCase().includes(search) ||
                  customer.phone?.toLowerCase().includes(search)
                );
              })
              .map((customer) => (
                <tr
                  key={customer.id}
                  className="border-b last:border-0"
                >
                  <td className="p-3">
                  <button
    type="button"
    onClick={() => loadCustomerDetails(customer.id)}
    className="font-semibold text-left text-orange-600 hover:text-orange-700 hover:underline"
  >
    {customer.fullName}
  </button>

  <p className="text-xs text-gray-500 mt-1">
    {customer.email}
  </p>
</td>

                  <td className="p-3">
                    {customer.phone || 'Not provided'}
                  </td>

                  <td className="p-3">
                    {customer.preferredContact || 'Not specified'}
                  </td>

                  <td className="p-3">
                    {customer.createdAt
                      ? new Date(customer.createdAt).toLocaleDateString('en-IN')
                      : 'N/A'}
                  </td>

                  <td className="p-3">
                    <span className="inline-flex items-center justify-center min-w-8 h-8 px-2 rounded-full bg-orange-50 text-orange-600 font-bold">
                      {customer.totalBookings}
                    </span>
                  </td>
                </tr>
              ))}

            {customers.filter((customer) => {
              const search = customerSearch.toLowerCase().trim();

              return (
                customer.fullName?.toLowerCase().includes(search) ||
                customer.email?.toLowerCase().includes(search) ||
                customer.phone?.toLowerCase().includes(search)
              );
            }).length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="p-8 text-center text-gray-500"
                >
                  {customerSearch
                    ? 'No customers match your search.'
                    : 'No customers registered yet.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    )}
  </div>
)}

{/* Other sections to implement later */}
{!['Dashboard', 'Bookings', 'Services', 'Customers'].includes(activeSection) && (
  <div className="card p-8 text-center">
    <div className="flex justify-center mb-4">
      <Settings size={36} className="text-orange-500" />
    </div>

    <h2 className="text-xl font-bold">
      {activeSection}
    </h2>

    <p className="text-gray-500 mt-3">
      This management section will be implemented
      in the upcoming development steps.
    </p>
  </div>
)}

        </main>
      </div>
    </div>
  );
}

// Export bookings as CSV.
function exportCsv(rows: any[]) {
  const headers = [
    'reference',
    'name',
    'phone',
    'registration',
    'service',
    'date',
    'status',
  ];

  const lines = [
    headers.join(','),
    ...rows.map((b) =>
      [
        b.referenceNumber,
        b.customerName,
        b.customerPhone,
        b.registrationNumber,
        b.serviceType,
        b.preferredDate,
        b.status,
      ]
        .map((x: any) =>
          `"${String(x ?? '').replaceAll('"', '""')}"`
        )
        .join(',')
    ),
  ];

  const blob = new Blob([lines.join('\n')], {
    type: 'text/csv',
  });

  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'vegh-motors-bookings.csv';
  a.click();

  URL.revokeObjectURL(a.href);
}
