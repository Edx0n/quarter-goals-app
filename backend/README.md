# Quarter Goals API

![badge0](https://img.shields.io/badge/Java-21-007396?logo=openjdk&logoColor=white)
![badge1](https://img.shields.io/badge/Spring_Boot-3-6db33f?logo=springboot&logoColor=white)
![badge2](https://img.shields.io/badge/Maven-3.9-c71a36?logo=apachemaven&logoColor=white)

## Overview
Backend service for managing OKR-style quarterly goals.

## Tech Stack
- Java 21
- Spring Boot 3.4
- Maven

## Getting Started
1. Ensure JDK 21 is installed.
2. Run `./mvnw spring-boot:run`.

## API Reference
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/goals | List all goals |
| POST | /api/goals | Create a new goal |
| PATCH | /api/goals/{id}/progress | Update progress percentage |
| DELETE| /api/goals/{id} | Remove a goal |

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)