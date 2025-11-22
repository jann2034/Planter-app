## Plant Sitting App

This web application helps people find and connect with others who can care for their plants while they are temporarily away. 
Users can create accounts, add their plants, create help requests, and communicate in real time with potential helpers.

---

## ▶ Features

- User registration and login
- Profile management (personal details, address, payment settings)
- Adding and managing plants
- Creating and browsing help requests
- Real-time chat between users
- Switching between regular and business accounts
- Uploading plant images
- Offer management (accepting/rejecting help offers)

---

## 🛠 Technologies Used

- **Frontend:** React.js, Vite, Socket.IO Client, React Router
- **Backend:** Node.js, Express.js, Socket.IO, Multer, Bcrypt, JSON Web Token
- **Database:** MySQL (managed via phpMyAdmin)

---

## ◑ Hosting

The app is hosted on the FH St. Pölten Campus Cloud:

🔗 [Live Instance](https://cc241051-10696.node.fhstp.cc/)

---

## ⚙ Quick Start

Clone the repository:

```bash
git clone https://git.nwt.fhstp.ac.at/cc241051/ss2025_ccl_cc241051.git
```

## Project structure:
/backend
controllers/
models/
routes/
services/
public/uploads/
app.js

/frontend
public/
src/
components/
pages/
services/
data/
index.html
vite.config.js


Backend Setup
```bash
cd backend
npm install
node app.js
```
Frontend Setup
```bash 
cd frontend     
npm install
npm run dev
```


## Contact
For any questions, please contact Jan D. at cc241051@fhstp.ac.at