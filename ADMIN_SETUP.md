# VESTORA VIP remaining launch setup

1. Deploy this folder to Netlify.
2. In Netlify, enable Identity and require email confirmation if desired.
3. Create the Netlify Database and copy its connection string into the site environment variable `NETLIFY_DATABASE_URL`.
4. Run `db/schema.sql` against the database.
5. Add the `admin` role to the administrator's Netlify Identity user metadata/role configuration.
6. Redeploy after changing environment variables.
7. Sign in as the admin and use the admin panel to review EcoCash references.
8. Customers remain **pending** until you manually confirm payment to EcoCash 0783626166 and approve the payment.

Never put an EcoCash PIN, Netlify password, or other secret in the website source.
