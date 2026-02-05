# 💰 Money Manager

A full-stack web application for managing personal and business finances. Track income, expenses, and transfers with an intuitive user interface.

## ✨ Features

- 📊 **Track Transactions** - Add, edit, and manage income and expenses
- 🏢 **Division Management** - Separate office and personal finances
- 🏷️ **Categorization** - Organize transactions by category
- 📅 **Date Range Filtering** - Filter transactions by date
- ✏️ **Edit Window** - Edit transactions within 12 hours of creation
- 💾 **Data Persistence** - SQLite database for reliable storage
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **React Scripts** - Build tools

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM
- **SQLite3** - Database
- **CORS** - Cross-origin support

## 📁 Project Structure

```
Money-manager-Project/
├── Code1/
│   ├── backend/
│   │   ├── server.js          # Express server
│   │   ├── package.json       # Backend dependencies
│   │   └── money-manager.db   # SQLite database
│   └── frontend/
│       └── frontend-app/
│           ├── src/
│           │   ├── App.js     # Main React component
│           │   └── index.js   # Entry point
│           └── package.json   # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/Money-manager-Project.git
cd Money-manager-Project/Code1
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend/frontend-app
npm install
```

### Running the Application

1. **Start the Backend** (from `backend` folder)
```bash
npm start
# Backend runs on http://localhost:5000
```

2. **Start the Frontend** (from `frontend/frontend-app` folder)
```bash
npm start
# Frontend runs on http://localhost:3000
```

3. **Open in Browser**
```
http://localhost:3000
```

## 📖 API Endpoints

### Transactions
- `GET /api/transactions` - Get all transactions (with optional filters)
- `POST /api/transaction` - Create a new transaction
- `PUT /api/transaction/:id` - Update a transaction (within 12 hours)
- `GET /api/summary/categories` - Get category summary
- `POST /api/transfer` - Create a transfer between accounts

### Query Parameters
- `division` - Filter by office/personal
- `category` - Filter by category
- `start` - Start date (YYYY-MM-DD)
- `end` - End date (YYYY-MM-DD)

## 📝 Transaction Schema

```javascript
{
  type: "income|expense|transfer",
  division: "office|personal",
  category: "string",
  amount: "number",
  description: "string",
  date: "date",
  fromAccount: "string",  // for transfers
  toAccount: "string"     // for transfers
}
```

## 🎯 Usage

1. **Add a Transaction**
   - Click "Add New Transaction" button
   - Fill in the form details
   - Click "Save"

2. **Filter Transactions**
   - Use the filter panel at the top
   - Select division, category, and date range
   - Click "Filter"

3. **Edit a Transaction**
   - Click "Edit" button on any transaction
   - Modify the details
   - Click "Save"
   - Note: Can only edit within 12 hours of creation

## 🌐 Deployment

### Backend (Render.com)
1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Create new Web Service from repository
4. Deploy

### Frontend (Vercel)
1. Go to [vercel.com](https://vercel.com)
2. Import project from GitHub
3. Add environment variable: `REACT_APP_API_URL=<backend-url>`
4. Deploy

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Your Name - [GitHub](https://github.com/YOUR_USERNAME)

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repository and submit pull requests.

## 📧 Support

For support, please open an issue in the repository.

---

**Made with ❤️ for financial management**
