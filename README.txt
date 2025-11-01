Student Productivity Frontend (React Native - Expo)

Files included:
- package.json
- App.js
- screens/
    - LoginScreen.js
    - RegisterScreen.js
    - Dashboard.js
    - AttendanceScreen.js
    - AssignmentsScreen.js
    - NotesScreen.js
    - ReportsScreen.js

Quick start:
1. Install Expo CLI: npm install -g expo-cli
2. cd student-productivity-frontend
3. npm install
4. expo start

Notes:
- This is a frontend-only demo that uses AsyncStorage to temporarily store users, attendance, assignments and notes locally.
- GPS attendance uses expo-location; permissions required on device.
- File upload is placeholder (text submissions). To enable file upload, integrate expo-document-picker or similar and a backend to accept files.
- The app stores a sample student and teacher if none exist.
