# Real estate CRM demo

A front-end demo of a CRM for a fictional real estate company, in React. It has no backend: all people,
companies and numbers are sample data, and changes are gone after a reload.

## What it does

- Three roles, manager, team leader and sales staff; each role sees its own pages and records
- Pages for leads, customers, properties, deals, activities, team, reports, notifications and approvals
- Forms to add a lead, add a customer and plan a visit
- English and Arabic interface, with right-to-left layout for Arabic

It is a demo: you choose a sample user instead of logging in, some texts exist only in English, and some
buttons, such as Approve and Reject, do nothing yet.

## Run it

You need Node.js 20.19 or newer, or 22.12 or newer.

```bash
git clone https://github.com/yousefmfawzy/crm-frontend.git
cd crm-frontend
npm install
npm run dev
```

Open the address that the command prints.

## Where to look

- [src/App.jsx](src/App.jsx): the pages, the forms and the rules for what each role sees
- [src/mockData.js](src/mockData.js): the sample data

There are no automated tests. `npm run build` checks that the project builds.
