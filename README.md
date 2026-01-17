# 🔐 RBAC System

A **Role-Based Access Control (RBAC)** system built using **Laravel 12**, **React**, and **Inertia.js**, designed to manage users, roles, and permissions in a scalable and maintainable way.

---

## ✨ Features

- 🔑 User Authentication
- 👥 Role Management (Admin, Manager, Teller — easily extendable)
- 🛡️ Permission-Based Access Control
- ⚡ Single Page Application experience with Inertia.js
- 📦 Clean and maintainable backend architecture

---

## 🛠️ Tech Stack

- **Backend:** Laravel 12
- **Frontend:** React + Inertia.js
- **Database:** MariaDB

---

## 🚀 Getting Started

Follow the steps below to run the project locally.

---

## 📋 Prerequisites

Make sure you have the following installed:

- PHP **8.2** or higher
- Composer
- Node.js & NPM
- MariaDB Server
- **Laragon** (recommended for local development)

---

## 📥 Installation

1. **Clone the repository**

    ```bash
    git clone https://github.com/BahadeJ/rbac-system.git

    ```

2. cd rbac-system
3. composer install
4. npm install
5. cp .env.example .env
6. php artisan key:generate
7. php artisan migrate --seed

## 💻 To Run

1. composer run dev

## 🗄️ Database Configuration (Before running update your config)

    Update your `.env` file with the following database settings:

    ```env
    DB_CONNECTION=mariadb
    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_DATABASE=rbac_db
    DB_USERNAME=root
    DB_PASSWORD=

AND YOU'RE GOOD TO GO!!

📄 License
This project is open-source and available under the MIT License.
