# BofA Digital Banking Consumer App

An Angular 14 application that consumes the [`bofa-ui-components`](https://github.com/lindahuang3846/angular14-component-library) library as a downstream dependency, demonstrating a BofA-branded online banking login portal.

## Dependency

This app depends on the **bofa-digital-banking-ui** component library:

```json
"bofa-ui-components": "github:lindahuang3846/angular14-component-library#dist"
```

It imports `BofaUiComponentsModule` and uses `<bofa-button>` and `<bofa-form-field>` components.

## Getting Started

### Prerequisites

- Node.js 16.x
- Angular CLI 14

### Install & Run

```bash
npm install
ng serve
```

Navigate to `http://localhost:4200/`.

## How It Works

1. The `bofa-ui-components` library is installed from GitHub (the `dist` branch).
2. `AppModule` imports `BofaUiComponentsModule`.
3. The app uses `BofaButtonComponent` and `BofaFormFieldComponent` to render a login form and quick action buttons styled with BofA brand colors.
