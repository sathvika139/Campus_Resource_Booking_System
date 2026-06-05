# Campus Resource Booking System

### Overview

The Campus Resource Booking System is a full-stack web application designed to simplify the process of reserving and managing shared campus resources such as seminar halls, laboratories, conference rooms, classrooms, and other institutional facilities.

The system provides a centralized platform where students, faculty members, and administrators can efficiently manage resource bookings while reducing scheduling conflicts and improving resource utilization.


## Problem Statement

In many educational institutions, resource reservations are often handled manually through emails, spreadsheets, or paper-based systems. This can lead to:

* Double bookings
* Scheduling conflicts
* Lack of transparency
* Inefficient resource utilization
* Administrative overhead

The Campus Resource Booking System addresses these challenges through an automated booking and approval workflow.

## Key Features

### User Authentication

* Secure user registration and login
* JWT-based authentication
* Password encryption using bcrypt

### Role-Based Access Control

#### Student

* View available resources
* Create bookings
* View booking history
* Cancel pending bookings

#### Faculty

* View available resources
* Create bookings
* Track booking status

#### Admin

* Create new resources
* Edit existing resources
* Delete resources
* Approve or reject booking requests
* Monitor system activity

### Resource Management

* Create and manage campus resources
* Store resource details such as:

  * Name
  * Description
  * Location
  * Capacity

### Booking System

* Resource reservation using date and time slots
* Booking status management:

  * Pending
  * Approved
  * Rejected
  * Cancelled

### Dashboard & Analytics

* Total resources count
* Booking statistics
* Approved bookings
* Pending bookings
* Interactive charts using Recharts

### Search & Filtering

* Search resources by name
* Sort resources by capacity
* Quick resource discovery

### Email Notifications

* Email support using Nodemailer
* Password reset functionality
* User communication support

### Dark Mode

* Light/Dark theme support
* Improved user experience and accessibility

## System Workflow

### Resource Booking Process

1. User logs into the system.
2. User browses available resources.
3. User selects a resource and booking time.
4. Booking request is created with "Pending" status.
5. Admin reviews the booking request.
6. Admin approves or rejects the request.
7. User can track booking status from the dashboard.

## Technology Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* React Router
* Axios
* Recharts
* React Hot Toast

### Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* JWT Authentication
* Bcrypt
* Nodemailer

### Database

* MySQL

### Deployment

* Frontend: Vercel
* Backend: Render
* Database: Railway MySQL

## Database Design

### User
Stores user information and roles.

### Resource
Stores resource details including location and capacity.

### Booking
Stores booking requests and booking status.

### Decision
Maintains booking decision history.

### Policy
Stores configurable system policies.

## Project Structure

```
Campus_Resource_Booking_System
│
├── frontend
│   ├── src
│   ├── public
│   ├── components
│   ├── pages
│   └── layouts
│
├── backend
│   ├── src
│   ├── modules
│   ├── middlewares
│   ├── utils
│   └── prisma
│
└── README.md
```

## Future Enhancements

* AI-based booking prioritization
* Resource availability calendar
* Conflict detection and recommendations
* Email approval notifications
* Booking reminders
* Audit logs
* Advanced analytics dashboard
* Mobile responsive enhancements

## Deployment Links

### Frontend

https://campus-resource-booking-system-two.vercel.app/

### Backend

https://campus-resource-booking-system-3ytt.onrender.com/
