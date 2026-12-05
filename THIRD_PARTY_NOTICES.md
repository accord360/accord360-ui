# Third-party notices

The button, input, label, and card primitives in `src/primitives/shadcn.tsx`
are adapted from shadcn/ui's official new-york-v4 registry, retrieved 2026-12-05:

- https://ui.shadcn.com/r/styles/new-york-v4/button.json
- https://ui.shadcn.com/r/styles/new-york-v4/input.json
- https://ui.shadcn.com/r/styles/new-york-v4/label.json
- https://ui.shadcn.com/r/styles/new-york-v4/card.json

The original registry JSON is retained in `reference/shadcn/`. Changes map utility
classes to scoped Accord360 CSS, retain native and Radix primitives and data-slot
composition, retain the CVA variant pattern, and add forwarded refs. The public
wrappers add field relationships, loading behavior, and application-neutral APIs.
The CSS uses Accord360 tokens and requires no Tailwind build in consumers.

Upstream license follows:

MIT License

Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
