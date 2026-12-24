# 🧠 MindMosaic

**MindMosaic** is a modern web application built to provide an intuitive, interactive, and user-friendly digital experience. The project follows a modular architecture, making it easier to maintain, scale, and extend with new features.

## 🚀 Features

- **Modern UI:** Clean and responsive user interface.
- **Reusable Components:** Modular component-based architecture.
- **Structured Codebase:** Organized application, components, hooks, and utility directories.
- **Database Integration:** Prisma ORM for database management.
- **Scalable Architecture:** Designed to support future enhancements.
- **Type Safety:** TypeScript for improved code reliability and maintainability.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend and application framework |
| TypeScript | Programming language |
| Prisma | Database ORM |
| Tailwind CSS / CSS | Styling |
| pnpm | Package management |
| JavaScript | Application functionality |

## 📁 Project Structure

```text
MindMosaic/
│
├── app/                 # Application pages and layouts
├── components/          # Reusable UI components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions and configurations
├── prisma/              # Database schema and configuration
├── public/              # Static assets
├── scripts/             # Project scripts
├── styles/              # Global and custom styles
│
├── .gitignore
├── components.json
├── next.config.mjs
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
└── tsconfig.json
```

## ⚙️ Getting Started

Follow these steps to run MindMosaic locally.

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the Project Directory

```bash
cd MindMosaic
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory. Use `.env.example` as a template
and replace its example values with your database URLs, Gemini API key, and a
long, random `JWT_SECRET`. Do not commit `.env`.

```env
DATABASE_URL="your_pooled_postgresql_connection_string"
DIRECT_URL="your_direct_postgresql_connection_string"
GEMINI_API_KEY="your_gemini_api_key"
JWT_SECRET="your_long_random_secret"
```

`GEMINI_MODEL` is optional and defaults to `gemini-3.8-flash`.

### 5. Set Up Prisma

Install dependencies (which generates the Prisma client) and apply database
migrations:

```bash
pnpm install
pnpm db:migrate:deploy
```

### 6. Start the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to access the application.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds the application |
| `pnpm start` | Runs the production server |
| `pnpm lint` | Runs the configured linting checks |

*Available scripts depend on the configuration in package.json.*

## 🔮 Future Improvements

- Enhance application functionality.
- Improve user experience and accessibility.
- Add new modules and integrations.
- Optimize application performance.
- Expand database capabilities.

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome!

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push the branch to GitHub.
5. Open a Pull Request.

## 📄 License

This project is available for educational and development purposes. Add an appropriate open-source license if you intend to distribute it publicly.

---

**Developed by [Anshuman Chakravorty](https://github.com/Anshuman101010)**

⭐ If you find this project interesting, consider giving the repository a star!

## Deploying to Vercel

The hosted app uses PostgreSQL; a local SQLite file is not suitable for Vercel's
serverless runtime. Create a PostgreSQL database (for example, with Neon), then
import this GitHub repository into Vercel.

Add these environment variables in the Vercel project settings for each
environment you use (Production, Preview, and Development):

| Variable | Value |
|---|---|
| `DATABASE_URL` | The database provider's pooled PostgreSQL connection URL |
| `DIRECT_URL` | The database provider's direct, non-pooled PostgreSQL URL |
| `JWT_SECRET` | A long, random secret; do not reuse the example value |
| `GEMINI_API_KEY` | Your Google AI Studio API key (needed for AI features) |
| `GEMINI_MODEL` | Optional; defaults to `gemini-3.8-flash` |

Vercel runs `prisma migrate deploy` before each production build. The initial
migration creates the app's tables in the configured PostgreSQL database.
For local development, provide `DATABASE_URL` and `DIRECT_URL` in the ignored
`.env` file as well. The existing `prisma/dev.db` file is local-only and
is not automatically copied into PostgreSQL; migrate any data you need
separately before relying on it in production.
