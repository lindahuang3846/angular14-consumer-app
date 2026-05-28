# Angular 14 Consumer App

An Angular 14 application that demonstrates consuming the [`my-ui-components`](https://github.com/lindahuang3846/angular14-component-library) library as a downstream dependency.

## Dependency

This app depends on the **angular14-component-library** repo:

```json
"my-ui-components": "github:lindahuang3846/angular14-component-library#dist"
```

It imports `MyUiComponentsModule` and uses the `<ui-card>` component provided by the library.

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

1. The `my-ui-components` library is installed from GitHub (the `dist` branch contains the pre-built Angular library output).
2. `AppModule` imports `MyUiComponentsModule` from the library.
3. The app template uses `<ui-card>` components with various inputs (`title`, `subtitle`, `imageUrl`, `elevated`).
