# RentalCar

**RentalCar** is the frontend of a car rental web application. Users can browse the catalog of
available cars, filter them by brand, price and mileage, open the details of any car and send a
booking request — all data comes from the RentalCar backend API.

- **Live demo:** [rental-car-phi-nine.vercel.app](https://rental-car-phi-nine.vercel.app)
- **Design:** [Figma mockup](https://www.figma.com/design/A25LdVK3gZOPJaedrkTwWQ/Rental-Car?node-id=12791-565)
- **Backend API:** [car-rental-api.goit.study/api-docs](https://car-rental-api.goit.study/api-docs/)

## Features

- **Home page** — hero section with a call to action that leads to the catalog.
- **Car catalog** — list of cars loaded from the backend, 12 cars per page.
- **Filters (server-side)**:
  - brand — one brand from the list;
  - price per hour — choose one value to see cars that cost up to that price (for example,
    "To $40");
  - mileage — "from" and "to" values, separately or together.
- **Load More pagination** built with `useInfiniteQuery` — new cards are loaded with the active
  filters; the button disappears when there are no more cars.
- **Loader** while cars are loading and a **"No cars found"** state with a reset button.
- **Car details page** — opens in a new browser tab from the "Read more" button: photo, price,
  location, description, rental conditions, specifications and features.
- **Booking form** — name, email and comment with validation, sent to the backend; a success
  notification is shown after the request is accepted.
- **404 page** for unknown pages and cars.
- **SEO** — page titles, descriptions, Open Graph previews and favicon.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [TanStack Query](https://tanstack.com/query) — data fetching, caching, infinite pagination
- [Axios](https://axios-http.com/) — HTTP requests
- CSS Modules — styling
- [React Icons](https://react-icons.github.io/react-icons/) — icons
- [React Hot Toast](https://react-hot-toast.com/) — notifications
- ESLint + Prettier — code quality and formatting
- [Vercel](https://vercel.com/) — deployment

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) 20.9 or newer
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/DarkReud/RentalCar.git

# 2. Go to the project folder
cd RentalCar

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

No environment variables are needed — the app uses the public RentalCar API.

### Available scripts

| Command                | Description                                 |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start the development server                |
| `npm run build`        | Create a production build                   |
| `npm start`            | Run the production build                    |
| `npm run lint`         | Check the code with ESLint                  |
| `npm run format`       | Format all files with Prettier              |
| `npm run format:check` | Check formatting without changing the files |

## Usage

1. On the home page click **View Catalog**.
2. In the catalog choose a brand, a price and/or a mileage range and click **Search**.
   **Clear filters** resets them.
3. Click **Load more** to see more cars.
4. Click **Read more** on a card — the car page opens in a new tab.
5. Fill in the **Book your car now** form and click **Send** — you will see a confirmation
   notification.

## Project structure

```
src/
├── app/                     # pages (Next.js App Router)
│   ├── page.tsx             # home page "/"
│   ├── catalog/
│   │   ├── page.tsx         # catalog page "/catalog"
│   │   ├── CatalogClient.tsx
│   │   └── [carId]/         # car details page "/catalog/[carId]"
│   ├── layout.tsx           # root layout, fonts, metadata
│   └── not-found.tsx        # 404 page
├── components/              # UI components (each with its own CSS Module)
├── lib/                     # API requests and helpers
└── types/                   # TypeScript types
```

## Author

**Vladyslav Pavlenko**

- GitHub: [DarkReud](https://github.com/DarkReud)
- LinkedIn: [pavlenko-vladyslav](https://www.linkedin.com/in/pavlenko-vladyslav)
- Email: [vpavlenko205@gmail.com](mailto:vpavlenko205@gmail.com)
