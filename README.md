# StudentSave 1.0 – Interactive PWA Prototype

A local-first student finance tracker for university students.

## Included features
- Dashboard with available balance, monthly income/expenses, savings and budget remaining
- Income and expense transaction recording
- Search and filter transaction history
- Savings goals with contributions and progress indicators
- Monthly budget planner with category spending breakdown
- Financial reports and six-month income/expense chart
- BM / English language toggle
- Dark mode
- CSV transaction export
- Local browser storage (no account or backend required)
- PWA manifest and service worker for installability and basic offline shell caching

## Run locally
For service worker / install support, serve the folder over localhost or HTTPS.

Example using Python:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## Deploy
Upload the contents of this folder to a static HTTPS host such as GitHub Pages, Netlify or Vercel.

## Important prototype limitations
- Data is stored in the current browser's localStorage. It is not synced between devices and may be lost if browser data is cleared.
- There is no login, cloud backup, bank connection or real money transfer.
- The savings contribution feature records an internal allocation from available balance into a goal; it does not move money between bank accounts.
- The initial prototype uses a simple monthly budget total split evenly across expense categories. A future release should add editable per-category allocations.
- For production use, add robust backup/restore, accessibility testing, stronger offline sync design and independent security review.
