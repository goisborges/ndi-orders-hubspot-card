# NDI Quotes — HubSpot Card

A HubSpot UI extension card that displays sent quotes from the **NDI Order & Quote App** directly inside a contact's sidebar.

![Card preview](https://img.shields.io/badge/HubSpot-FF7A59?logo=hubspot&logoColor=white)
![Platform version](https://img.shields.io/badge/platform-2026.03-blue)

---

## Features

- Shows sent quotes from NDI for the currently viewed contact
- Displays quote title, total, date, and sales rep
- Uses HubSpot's native UI components for a seamless look and feel
- Loading, empty, and error states built in

## Project structure

```
ndi-quotes-card/
├── hsproject.json                     # HubSpot project config
├── .gitignore
├── README.md
└── src/
    └── app/
        ├── app-hsmeta.json            # App component config
        └── cards/
            ├── package.json           # Dependencies
            ├── ndi-quotes-card-hsmeta.json  # Card component config
            └── NDIQuotesCard.jsx      # Card UI implementation
```

## Prerequisites

- [HubSpot CLI](https://developers.hubspot.com/docs/apps/developer-platform/cli/install)
- Node.js 18+
- A HubSpot account with developer projects enabled

## Setup

```bash
# Install dependencies
cd src/app/cards
npm install

# Start local development server
hs project dev
```

## Deploy

```bash
hs project upload
hs project deploy
```

## How it works

1. The card reads the current contact's HubSpot object ID via `context.crm.objectId`
2. It calls the NDI API at `https://orders.nationaldental.com/api/hubspot/card-data?associatedObjectId={id}`
3. The API returns an array of sent quotes with title, total, date, and rep
4. Results are rendered in the contact's sidebar using HubSpot's `Card`, `Flex`, `Icon`, and `Text` components

## API response format

```json
{
  "results": [
    {
      "objectId": 1,
      "title": "#cmrdmjqi",
      "properties": [
        { "label": "Total", "value": "368.48", "dataType": "CURRENCY" },
        { "label": "Date", "value": "Jul 9, 2026", "dataType": "STRING" },
        { "label": "Rep", "value": "Marcos Borges", "dataType": "STRING" }
      ]
    }
  ]
}
```

## Tech stack

- [@hubspot/ui-extensions](https://www.npmjs.com/package/@hubspot/ui-extensions) — UI component library
- React 18
- HubSpot Projects (platform version 2026.03)

---

Built with [HubSpot Developer Projects](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/overview).
