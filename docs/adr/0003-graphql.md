# ADR 0003: GraphQL

## Status

Accepted

## Decision

Use GraphQL Yoga for the API and Apollo Client for the web application.

## Rationale

GraphQL supports tailored destination and city payloads and an evolvable contract across rich editorial sections. It gives the frontend cache and loading primitives without REST endpoint proliferation.

## Consequences

GraphQL query depth, complexity and provenance fields require deliberate schema governance and validation.
