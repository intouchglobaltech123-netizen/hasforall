# HASforall website

Next.js and Tailwind CSS site for Happiness and Success Academy.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production, use `npm run build` and then `npm start`.

## Settings

Copy `.env.example` to `.env.local`. Both values are optional while developing.

## Where things are

- `src/models`: data and rules. Edit courses in `src/models/data/courses.json`.
- `src/controllers`: prepare data for each page and API route.
- `src/views`: pages, components and 3D scenes.
- `src/app`: routes only.
- `CLAUDE.md`: project memory for Claude Code.

## API

- `GET /api/courses` accepts `q`, `topic`, `level`, `price`, `language`, `instructor` and `sort`.
- `POST /api/enquiries` accepts `name`, `email`, `phone` and `message`.
