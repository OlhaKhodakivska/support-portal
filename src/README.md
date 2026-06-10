# Routing Notes

## Current Code-Based Routes

/
/about
/contact
/help
/help/faq
/help/contact

## Possible File-Based Structure

```text
routes/
├── __root.tsx
├── index.tsx
├── about.tsx
├── contact.tsx
├── help.tsx
├── help.faq.tsx
└── help.contact.tsx
```

## Root Route

Contains:

- App title
- Navigation
- Outlet

## Route Tree

```text
root
├── /
├── /about
├── /contact
└── /help
    ├── /help/faq
    └── /help/contact
```
