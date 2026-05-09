# Quarter Goals

![badge0](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white) ![badge1](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white) ![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white) ![badge3](https://img.shields.io/badge/Java-21-007396?logo=openjdk&logoColor=white) ![badge4](https://img.shields.io/badge/Spring_Boot-3-6db33f?logo=springboot&logoColor=white)

OKR-style quarterly goal tracker — objectives with measurable key results, weekly check-ins, automatic progress percentage, end-of-quarter scorecard.

## Architecture

This is a fullstack monorepo:

- **`frontend/`** — React + Vite + Zustand (TypeScript)
- **`backend/`** — Java + Spring Boot

Each side has its own README inside its folder with stack-specific instructions.

## Quick start

```bash
# 1. Start the API
cd backend
./mvnw spring-boot:run    # or: mvn spring-boot:run

# 2. In a second terminal, start the web app
cd frontend
npm install && npm run dev
```

The frontend expects the backend to be running on its default port. Adjust `VITE_API_URL` (or the equivalent env variable in `frontend/`) if you change it.

## Project structure

```
quarter-goals-app/
├── backend/         # Java + Spring Boot
├── frontend/        # React + Vite + Zustand (TypeScript)
└── README.md        # this file
```

## License

MIT

## Author

Built by [@Edx0n](https://github.com/Edx0n)
