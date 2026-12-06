# Modern Web — URL Shortener

Supporting resources and reference UI components for the **Modern Web URL Shortener tutorial**.

This repository contains the UI components, styling, and supplementary resources used throughout the tutorial.

> **Important:** This is not a complete Next.js application and is not intended to be cloned and run directly. You'll create your own project during the tutorial and use the resources here when needed.

## What We're Building

A full-stack URL shortener that allows users to create, manage, and track shortened links through a dashboard.

### Features

The completed application will support:

- Generate short URLs with random codes or custom aliases.
- Create, edit, disable, and delete shortened links.
- Set expiration dates for links.
- Anonymous session-based link ownership.
- Dashboard with link search and pagination.
- Fast redirects using Redis caching.
- Click tracking and analytics.
- Analytics dashboard with activity charts and traffic sources.
- QR code generation and download.
- API validation and rate limiting.
- Request payload size protection.

## Preview

![Modern Web URL Shortener - Dashboard](screenshots/dashboard.png)

*Main dashboard.*

![Modern Web URL Shortener - Links](screenshots/links.png)

*Link management interface.*

![Modern Web URL Shortener - Analytics](screenshots/analytics.png)

*Analytics dashboard.*

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- PostgreSQL
- Prisma ORM
- Upstash Redis
- Zod
- Recharts
- QRCode

## Repository Structure

```text
.
├── LICENSE
├── README.md
├── screenshots
│   ├── analytics.png
│   ├── dashboard.png
│   └── links.png
├── scripts
│   └── seed-analytics.ts
└── ui
    ├── app
    │   └── globals.css
    └── components
        ├── analytics
        ├── dashboard
        ├── layout
        ├── links
        └── ui
```

## Using This Repository

Follow the tutorial to create your own Next.js application.

This repository provides supplementary resources to help you follow along without having to write all the UI markup and styling from scratch.

| Resource | Description |
|---|---|
| `ui/components/` | Reference UI components for the application |
| `ui/app/globals.css` | Global styles, theme variables, and animations |
| `ui/components.json` | shadcn/ui configuration |
| `scripts/seed-analytics.ts` | Script for generating sample analytics data |
| `screenshots/` | Application screenshots for reference |

### UI Components and Styling

The UI components are provided as a starting point for the frontend.

They contain the presentation structure, styling, and visual elements, but do not include the complete application behavior.

Some components may use props and callback functions to receive data or handle interactions. You'll implement the application state, event handlers, API integration, and conditional rendering throughout the tutorial.

You can copy the relevant component files into your own project and use the provided `globals.css` for styling.

Before using the components, make sure you've created a Next.js project, initialized shadcn/ui, and installed the required dependencies.

### Analytics Seed Script

The repository also includes a script for populating the database with sample click activity.

This allows you to explore the analytics dashboard with sample data rather than having to generate all the activity manually.

Refer to the tutorial for instructions on configuring and running it.

<!--
## Tutorial

**Video:** [Watch the Modern Web URL Shortener tutorial](TBA)

Follow along to understand how the frontend and backend work together, including API design, database modelling, session-based ownership, Redis caching, redirects, and analytics.

## Get the Complete Source Code

Want the complete application without building it step by step?

The full source code includes the complete frontend and backend implementation, database schema, API routes, Redis integration, session management, analytics, and project configuration.

**Get access to the complete source code:**

- [Patreon]()

The complete source code is provided separately from this public repository.
-->

## About Modern Web

Modern Web creates practical developer tutorials and projects focused on modern web technologies, software engineering, and real-world application development.

- Website: https://modernweb.in
- YouTube: https://www.youtube.com/@modernweb

## License

The supplementary resources in this repository are provided under the MIT License. See [LICENSE](LICENSE) for details.

>**NOTE**: This document has been written with AI-assistance. 