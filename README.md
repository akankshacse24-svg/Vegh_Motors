# 🏍️ Vegh Motors – Motorcycle Service Management System

A web-based motorcycle service management platform developed to digitize the operations of Vegh Motors, a multi-brand motorcycle service centre.

The project aims to simplify the process of booking motorcycle services, tracking repair requests, managing workshop operations, and maintaining customer and service records.

## 📌 Project Overview

Vegh Motors is designed to provide customers with an easy-to-use platform for exploring motorcycle services, scheduling appointments, and tracking their service requests.

It also includes an administrative dashboard to help workshop staff manage bookings, monitor service requests, and update repair statuses.

The project is being developed in phases, beginning with the customer-facing website and database design, followed by backend and database integration.

## ✨ Features

### Customer Module
- Responsive website with mobile-friendly navigation.
- Home, About, Services, Gallery and Contact pages.
- Motorcycle service catalogue.
- Multi-step service booking form.
- Booking reference number generation.
- Booking status tracking using reference number and registered mobile number.
- Contact enquiry form.
- FAQ section.
- Privacy Policy, Terms & Conditions and Cancellation Policy pages.

### Admin Module
- Demonstration admin login.
- Admin dashboard to view customer bookings.
- Search and manage booking records.
- Update booking service statuses.
- Filter and monitor service requests.
- Export booking records as CSV.

### Database Design
A MySQL database named `vegh_motors` has been designed with 16 tables to support workshop operations.

| Table | Purpose |
|---|---|
| customers | Stores customer information |
| motorcycles | Stores motorcycle details |
| bookings | Manages service appointments |
| services | Maintains available services |
| booking_status_history | Tracks booking status changes |
| estimates | Stores repair cost estimates |
| invoices | Stores customer invoices |
| payments | Maintains payment records |
| technicians | Stores mechanic information |
| job_cards | Manages repair jobs |
| spare_parts | Maintains spare-parts inventory |
| inventory_transactions | Tracks stock movements |
| job_card_parts | Records parts used in repair jobs |
| users | Stores user login and role information |
| contact_messages | Stores customer enquiries |
| invoice_items | Stores individual invoice entries |

The database includes foreign-key relationships to maintain connections between related records.

## 🛠️ Technologies Used

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS

**Form Handling and Validation**
- React Hook Form
- Zod

**Database**
- MySQL
- MySQL Workbench

**Additional Tools and Libraries**
- Visual Studio Code
- Lucide React
- Vitest

## 📂 Project Structure

```text
vegh-motors/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── admin/
│   │   ├── book/
│   │   ├── cancellation/
│   │   ├── contact/
│   │   ├── faq/
│   │   ├── gallery/
│   │   ├── privacy/
│   │   ├── services/
│   │   ├── status/
│   │   └── terms/
│   │
│   ├── components/
│   └── lib/
│
├── tests/
├── .env.example
├── package.json
├── README.md
└── tsconfig.json
```

## ⚙️ Installation and Setup

### Prerequisites
- Node.js
- npm
- Visual Studio Code

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the project directory

```bash
cd vegh-motors
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Copy `.env.example` to `.env.local`.

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Update the environment variables with the appropriate demonstration values.

### 5. Start the development server

```bash
npm run dev
```

### 6. Open the application

Visit:

```text
http://localhost:3000
```

## 🗄️ Database Setup

1. Install MySQL Server and MySQL Workbench.
2. Create a database named `vegh_motors`.
3. Select the database using:

```sql
USE vegh_motors;
```

4. Execute the SQL commands to create the required tables.
5. Insert sample records for testing.

**Note:** The MySQL database has been designed and populated with initial sample data. It is currently a separate component and has not yet been integrated with the Next.js application. The website prototype currently uses browser localStorage for demonstration data persistence.

## 🧪 Testing

Run the available tests using:

```bash
npm test
```

To create a production build:

```bash
npm run build
```

## 🚀 Future Enhancements

- Integrate the MySQL database with the Next.js application.
- Develop backend APIs for customer and admin operations.
- Implement secure authentication and role-based access.
- Automate booking and repair status updates.
- Add technician assignment and job-card management.
- Implement spare-parts inventory management.
- Generate customer invoices and maintain payment records.
- Add customer notifications through email or WhatsApp.
- Develop detailed workshop reports and analytics.

## 🎯 Project Objective

The primary objective of Vegh Motors is to transform traditional motorcycle service-centre operations into a structured digital system, improving customer convenience, service tracking, inventory management, and overall workshop efficiency.

---

**Project:** Vegh Motors – Motorcycle Service Management System  
**Project Type:** Full-Stack Web Application (Development in Progress)  
**Database:** MySQL  
**Frontend Framework:** Next.js  
