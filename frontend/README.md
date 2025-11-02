SDS Portal - Frontend (Vite + React)

Run:
cd frontend
npm install
npm run dev

Notes:
- Edit src/firebaseConfig.js and paste your Firebase Web configuration.
- Frontend uses Firebase client SDK to sign in and get ID token.
- After sign-in, calls to protected backend endpoints send Authorization: Bearer <idToken>
- For demo, register uses backend /api/auth/register to create the user and set role claim.
