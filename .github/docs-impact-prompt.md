You update the documentation for a product change.

The product change is {{PRODUCT_REF}} in {{PRODUCT_REPO}}.

Read these files first.
- .docs-impact/pages.json lists the affected pages and the product files that caused each match.
- .docs-impact/changed-files.txt lists the changed product files.
- .docs-impact/product.diff contains the product diff.

Edit only the pages listed in pages.json. For each page, change only what the product diff makes stale. Keep the existing structure and front matter. Follow the rules in AGENTS.md.

Check every page you change against AGENTS.md. If a page breaks a rule, edit it until it passes. Report any rule you could not satisfy.

Do not edit any other file. When you finish, stop. Do not run git commands. Do not commit. Do not push. Do not open a pull request. The workflow does that.
