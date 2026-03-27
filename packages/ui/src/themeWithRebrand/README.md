# Theme

This directory contains Gamma's Chakra UI theme configuration.

## Rebrand (April 2025)

As of April 2025, this theme was updated to reflect Gamma's rebrand. Key updates include:

- **Typography**: Updated to use PPMori for body text and ESBuild for headings
- **Colors**: New color palette with the `deepocean` color scheme as the default
- **Components**: Refreshed component styles across buttons, inputs, modals, etc

Our previous theme can be referenced here: https://github.com/gamma-app/gamma/tree/56d4d83bf8bff3ff3dfdb1d1c57b688f8946b3b5/packages/ui/src/theme

## Structure

- `themeWithRebrand.ts` - Main theme export that extends Chakra UI's base theme
- `colors.ts` - Color palette and semantic color definitions
- `components/` - Component-specific style overrides

## Key Configuration

- **Fonts**: PPMori (body), ESBuild (heading)
- **Default color scheme**: `deepocean`
- **Default button variant**: `plain`
- **Z-indices**: tooltip (5600), modal (1800), dropdown (1600), modalPopover (1900)

## Usage

Import the theme in your application:

```typescript
import { themeWithRebrand } from '@gamma/ui/themeWithRebrand'
```
