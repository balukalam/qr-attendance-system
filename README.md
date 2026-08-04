# 📱 QR Code Attendance System

A **QR Code Based Smart Attendance System** developed using **HTML, CSS, JavaScript, Firebase Firestore, and Python**. The system automates attendance marking by allowing students to scan a QR code, validates the QR code based on the current date, prevents duplicate attendance, and provides a faculty dashboard to monitor and export attendance records.

---

## 🚀 Features

* 🔐 Student & Faculty Login
* 📱 QR Code Based Attendance
* 📅 Daily QR Code Validation
* ❌ Prevents Duplicate Attendance
* ☁️ Firebase Firestore Database
* 📊 Faculty Dashboard
* 📈 Attendance Statistics
* 📅 Date-wise Attendance Filter
* 📆 Monthly Attendance Report
* 📥 Export Attendance to CSV (Excel)
* 🎨 Responsive User Interface

---

## 🛠️ Technologies Used

| Technology           | Purpose                 |
| -------------------- | ----------------------- |
| HTML5                | Frontend Structure      |
| CSS3                 | Styling                 |
| JavaScript           | Client-side Logic       |
| Firebase Firestore   | Cloud Database          |
| Python               | QR Code Generation      |
| Html5-QRCode Library | QR Code Scanning        |
| VS Code              | Development Environment |
| Git & GitHub         | Version Control         |

---

## 📂 Project Structure

```text
QR-Code-Attendance-System/
│
├── index.html              # Student Attendance Page
├── login.html              # Login Page
├── login.js                # Login Authentication
├── dashboard.html          # Faculty Dashboard
├── scanner.js              # QR Scanner Logic
├── firebase.js             # Firebase Configuration
├── export.js               # Export Attendance
├── qr_generator.py         # QR Code Generator
├── style.css               # Stylesheet
├── app.py                  # Flask Demo
├── qr.png                  # Generated QR Code
└── README.md
```

---

## ⚙️ System Workflow

```
Faculty Login
      │
      ▼
Generate Daily QR Code
      │
      ▼
Student Login
      │
      ▼
Scan QR Code
      │
      ▼
Validate Today's QR
      │
      ▼
Check Duplicate Attendance
      │
      ▼
Store Attendance in Firebase
      │
      ▼
Faculty Dashboard
      │
      ▼
View Reports & Export CSV
```

---

## 📊 Architecture

```
Student Login
      │
      ▼
Enter Name
      │
      ▼
Scan QR Code
      │
      ▼
QR Validation
(Current Date + Duplicate Check)
      │
      ▼
Firebase Firestore
      │
      ▼
Faculty Dashboard
      │
      ├── View Attendance
      ├── Date Filter
      ├── Monthly Report
      └── Attendance Percentage
      │
      ▼
Export Attendance (CSV)
```

---

## 🔥 How It Works

1. Faculty generates a QR code for the current day.
2. Students log in and enter their name.
3. Students scan the QR code using their device camera.
4. The system verifies:

   * QR code belongs to today's date.
   * Student has not already marked attendance.
5. Attendance is saved in Firebase Firestore.
6. Faculty can:

   * View attendance records
   * Filter by date
   * Generate monthly reports
   * Export attendance as CSV



## 💡 Future Enhancements

* Student Registration System
* QR Code Expiry Timer
* Face Recognition Integration
* Email Notifications
* Mobile Application
* Admin Panel
* Attendance Analytics Dashboard
* PDF Report Generation
* Multi-Class Support
* Role-Based Authentication

---

## 📈 Advantages

* Fast attendance marking
* Reduces manual work
* Prevents duplicate attendance
* Cloud-based storage
* Easy report generation
* User-friendly interface
* Cost-effective solution
* Real-time attendance monitoring

---

## 📚 Installation

### 1. Clone Repository

```bash
git clone https://github.com/your-username/QR-Code-Attendance-System.git
```

### 2. Open Project

```bash
cd QR-Code-Attendance-System
```

### 3. Configure Firebase

Update your Firebase configuration in:

```javascript
firebase.js
```

### 4. Generate QR Code

```bash
python qr_generator.py
```

### 5. Run the Project

Open:

```
login.html
```

Or use a local server such as VS Code Live Server.

---

## 👨‍💻 Author

**Kalam Bala Murali Krishna**

* 🎓 B.Tech – Computer Science (Artificial Intelligence)
* 🏫 Pragati Engineering College

---

## ⭐ Support

If you found this project helpful, please **⭐ Star this repository** and feel free to contribute by submitting issues or pull requests.
