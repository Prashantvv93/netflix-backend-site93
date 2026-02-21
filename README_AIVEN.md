# How to View Data in Aiven

To see your data directly in the Aiven cloud database (not using my script), follow these steps:

1.  **Log In**: Go to [https://console.aiven.io/](https://console.aiven.io/) and log in.
2.  **Select Service**: Click on your PostgreSQL service (e.g., `pg-44b607...`).
3.  **Go to Databases**: Click on the **Databases** tab in the sidebar or main view.
4.  **Open SQL Console**:
    *   Look for a button that says **"SQL"**, **"Query Editor"**, or **"Connect"**.
    *   Aiven often has a built-in web-based SQL client.
5.  **Run Query**:
    *   In the query window, type this:
        ```sql
        SELECT * FROM users;
        ```
    *   Click **Run** or **Execute**.

## Alternative: Using a PC Tool (pgAdmin / DBeaver)
If Aiven doesn't have a web query tool you like, download **pgAdmin** or **DBeaver** on your computer.

1.  Create a **New Connection**.
2.  Enter the details from your `.env` file:
    *   **Host**: `pg-44b607-pvv10099-d42a.i.aivencloud.com`
    *   **Port**: `17302`
    *   **Database**: `defaultdb`
    *   **Username**: `avnadmin`
    *   **Password**: (Check your `.env` file)
    *   **SSL**: Set to `Required` or `Allow`.
3.  Connect and go to **Schemas > Tables > users**.
4.  Right-click `users` -> **View/Edit Data** -> **All Rows**.
