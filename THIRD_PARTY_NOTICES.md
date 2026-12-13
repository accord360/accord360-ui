# Third-party notices

Canonical registry primitives in `src/components/ui/` were installed using the official shadcn 4.24.1 CLI:

```sh
shadcn add button input label card badge tabs popover radio-group field native-select table separator --yes --overwrite
shadcn add textarea checkbox select dropdown-menu dialog tooltip resizable scroll-area sheet pagination alert-dialog skeleton breadcrumb avatar sonner sidebar --yes
```

Sources: https://github.com/shadcn-ui/ui and https://ui.shadcn.com/docs/cli. Registry utility imports are normalized for this NodeNext library. Public prop/token adapters and custom compositions live separately in `src/components/`. The superseded aggregate and redundant code snapshots were removed. Portable scoped CSS uses Accord360 tokens; no registry coverage is claimed for app-specific compositions.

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

## Self-hosted fonts

Inter (Latin) and Noto Sans Devanagari (Devanagari) are unmodified variable WOFF2 subsets from `@fontsource-variable/inter` and `@fontsource-variable/noto-sans-devanagari` 5.3.2. Both use the SIL Open Font License 1.1. Their copyright and license texts ship in `dist/fonts/*-LICENSE.txt`.
