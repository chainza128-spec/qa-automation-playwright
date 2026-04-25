# 🧪 QA Automation Testing - AI Dashboard

## 📌 Project Overview

This project demonstrates end-to-end testing of an AI Dashboard system using **Playwright automation**.

The goal is to validate core user workflows and ensure system stability across key functionalities.

---

## 🚀 Tech Stack

* Playwright
* TypeScript
* Node.js

---

## 📂 Project Structure

```
tests/        → automated test scripts  
pages/        → page object model  
utils/        → test data  
screenshots/  → test evidence  
```

---

## ▶️ How to Run

### Install dependencies

```
npm install
```

### Install browsers

```
npx playwright install
```

### Run tests

```
npx playwright test
```

---

## 📊 Test Coverage

### Functional Areas

* User Registration
* Login / Logout
* Search
* Filter
* Download
* Security

---

## 🤖 Automation Test Result

All automated test cases executed successfully.

The test suite validates key user flows and confirms that the system behaves consistently under the current implementation.

---

## 🧠 Observations

During testing, certain behaviors were identified that may impact overall system usability and coverage:

* Authentication flow shows inconsistencies between registration and login handling
* Session handling behavior may not align with expected user flow
* Some API responses differ from common REST expectations

These observations highlight potential areas for further validation and improvement.

---

## 📸 Screenshots

### Login Flow

![Login](screenshots/login-success.png)

### Example Result

![Result](screenshots/search-result.png)

---

## 💡 Key Insight

Automation verifies system behavior based on the current implementation,
while additional validation can help ensure alignment with expected user experience and requirements.

---

## 📸 Screenshots

### Login Success
![Login](screenshots/login-success.png)

### Login Fail
![Login Fail](screenshots/login-fail.png)

Some behaviors observed during testing may require further validation to ensure alignment with expected user experience.

---

## 👤 Author

QA Automation Tester
