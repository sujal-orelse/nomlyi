# Nomlyi Backend Scaffold (Prepared for Phase 2)

This directory holds the Node.js + Express backend modules to be implemented in **Phase 2**:

```
server/
└── src/
    ├── config/      (db.ts, env.ts)
    ├── models/      (Space, Enquiry, Event, Subscriber, Profile, NomiSession)
    ├── controllers/
    ├── routes/      (spaces, enquiries, events, subscribers, nomi, one, auth)
    ├── middleware/  (errorHandler, validate, rateLimit, auth)
    ├── services/    (mailer.ts, nomiPlanner.ts)
    └── seed/        (seed.ts)
```

In this environment, the Express API mounts alongside Vite on port 3000 via root `server.ts` so client and API share one origin cleanly without CORS friction.
