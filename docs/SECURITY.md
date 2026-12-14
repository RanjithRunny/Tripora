# Security

## Secrets

Never commit environment files, API keys, database credentials or local databases. `.env.example` contains names only.

## API

- validate GraphQL variables and payloads;
- enforce limits and query depth or complexity controls;
- use parameterized ORM operations;
- sanitize logs and error responses;
- configure CORS and security headers explicitly;
- authenticate only capabilities required by future public/private features.

## Supply chain

Pin the lockfile, run dependency review and keep GitHub Actions versions reviewed. Deploy secrets only through the deployment platform.

## Content and media

Store licence and attribution metadata. Reject media assets without approved usage rights.
