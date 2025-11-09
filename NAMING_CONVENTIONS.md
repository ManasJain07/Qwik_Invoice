# Industry Standard File Naming Conventions

This document outlines the industry-standard naming conventions used in this project.

## Naming Standards Applied

### Backend Files

| File Type | Convention | Example | Status |
|-----------|-----------|---------|--------|
| **Config Files** | camelCase, descriptive | `database.js` | ✅ Standard |
| **Controllers** | camelCase + "Controller" | `invoiceController.js` | ✅ Standard |
| **Routes** | camelCase + "Routes" | `invoiceRoutes.js` | ✅ Standard |
| **Models** | PascalCase (singular) | `Invoice.js` | ✅ Standard |
| **Server Entry** | camelCase | `server.js` | ✅ Standard |

### Frontend Files

| File Type | Convention | Example | Status |
|-----------|-----------|---------|--------|
| **Services** | camelCase + "Service" | `apiService.js` | ✅ Standard |
| **Utils/Helpers** | camelCase + "Utils" | `exportUtils.js`, `invoiceUtils.js` | ✅ Standard |
| **Components** | PascalCase | `InvoiceForm.jsx`, `InvoicePreview.jsx` | ✅ Standard |
| **Pages** | PascalCase | `Home.jsx`, `NotFound.jsx` | ✅ Standard |
| **App Entry** | PascalCase | `App.jsx` | ✅ Standard |
| **Main Entry** | camelCase | `main.jsx` | ✅ Standard |

## File Naming Rules

### ✅ DO:
- Use **camelCase** for utilities, services, configs, controllers, routes
- Use **PascalCase** for React components, pages, and models
- Use **descriptive names** that clearly indicate purpose
- Use **consistent suffixes** (Controller, Routes, Service, Utils)
- Keep names **concise but clear**

### ❌ DON'T:
- Use abbreviations (e.g., `db.js` → use `database.js`)
- Use generic names (e.g., `api.js` → use `apiService.js`)
- Mix naming conventions
- Use underscores (use camelCase instead)
- Use all caps (except for constants)

## Current File Structure

```
backend/
├── config/
│   └── database.js              ✅ Industry standard
├── controllers/
│   └── invoiceController.js    ✅ Industry standard
├── models/
│   └── Invoice.js              ✅ Industry standard
├── routes/
│   └── invoiceRoutes.js        ✅ Industry standard
└── server.js                    ✅ Industry standard

frontend/src/
├── components/
│   ├── InvoiceForm.jsx         ✅ Industry standard
│   └── InvoicePreview.jsx      ✅ Industry standard
├── pages/
│   ├── Home.jsx                ✅ Industry standard
│   └── NotFound.jsx            ✅ Industry standard
├── services/
│   └── apiService.js           ✅ Industry standard
└── utils/
    ├── exportUtils.js          ✅ Industry standard
    └── invoiceUtils.js         ✅ Industry standard
```

## Industry Standards Reference

### Node.js/Express Backend
- **Config**: `database.js`, `config.js`, `constants.js`
- **Controllers**: `userController.js`, `invoiceController.js`
- **Routes**: `userRoutes.js`, `authRoutes.js`
- **Models**: `User.js`, `Invoice.js`, `Product.js`
- **Middleware**: `authMiddleware.js`, `errorHandler.js`

### React Frontend
- **Services**: `apiService.js`, `authService.js`, `userService.js`
- **Utils**: `formatUtils.js`, `validationUtils.js`, `dateUtils.js`
- **Components**: `Button.jsx`, `Modal.jsx`, `InvoiceForm.jsx`
- **Pages**: `Home.jsx`, `Login.jsx`, `Dashboard.jsx`
- **Hooks**: `useAuth.js`, `useInvoice.js` (custom hooks)

## Benefits

1. **Consistency**: All files follow the same naming pattern
2. **Clarity**: File names clearly indicate their purpose
3. **Maintainability**: Easy to locate and understand files
4. **Professional**: Follows industry best practices
5. **Scalability**: Easy to add new files following the same pattern

## Status: ✅ All Files Follow Industry Standards

All files in the project now follow industry-standard naming conventions!

