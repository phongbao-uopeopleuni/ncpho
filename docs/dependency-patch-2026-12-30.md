# Dependency security patch — 2026-12-30

## Evidence and scope

Base: e74888dfc024938d64040724634d70b4193d7b04.
Official npm registry audit of the base lock reproduced 9 vulnerable packages:
4 moderate, 4 high, 1 critical. The critical finding concerns Vite's
network-exposed development server (GHSA-p4f5-76q4-ffq7); the static production
build and the development server have distinct exposure. No exploit was run.

Applied npm audit fix --package-lock-only --ignore-scripts (no --force).
All changed versions are patch releases within the existing parent ranges;
package.json is unchanged. The lock pins exact versions/integrities from the
official npm registry. The resolved set was verified by npm ls after npm ci.
No application source, tests, security policy, server, or deployment setting
has changed. Existing repository workflows have no dependency cooldown rule.

| Package | Previous → resolved | Parent | Advisory ID(s) |
| --- | --- | --- | --- |
| body-parser | 1.20.8 → 1.20.9 | express | GHSA-27r3-jxmh-p828 |
| ip-address | 10.7.3 → 10.7.8 | express-rate-limit | GHSA-rxp7-6hxx-x8q5 |
| protobufjs | 7.6.5 → 7.6.6 | @google/genai | GHSA-vr58-973w-rrxh, GHSA-85hq-9rm8-3w8q |
| qs | 6.16.0 → 6.16.3 | express, body-parser | GHSA-6pq8-jhm2-2vcw |
| react-router | 7.18.4 → 7.18.8 | react-router-dom | GHSA-2rq8-3rm6-2w8f, GHSA-qhgm-jj2j-75wj |
| react-router-dom | 7.18.4 → 7.18.8 | direct | affected react-router dependency |
| semver | 6.3.1 → 6.3.2 | @babel/core, @babel/helper-compilation-targets | GHSA-rfgr-cjwv-66j6 |
| vite | 6.4.3 → 6.4.6 | direct, Vite plugins | GHSA-698v-4r3x-3vcv, GHSA-r825-w8mm-5pxw, GHSA-587h-7wmj-h5pm, GHSA-9jrq-w75r-8gcw, GHSA-rq7h-c2jc-7f22, GHSA-p4f5-76q4-ffq7 |
| ws | 8.21.1 → 8.23.4 | @google/genai | GHSA-37g9-w4hg-h9qr |
| set-cookie-parser | 2.7.2 → 2.7.3 | react-router | compatible transitive patch, not a separate audit finding |

Advisories referenced by the official npm audit report can be opened at
https://github.com/advisories/{GHSA-ID}. Evidence is date-specific, not a
guarantee that future dependency advisories will be absent.

## Clean local verification

Windows, Node v26.14.0 / npm 11.21.3, independent worktree with its own
node_modules (not a junction). The GitHub workflows specify Node 24;
that platform/version gate remains for CI.

- npm ci: 225 packages installed, 226 audited, zero vulnerabilities.
- npm audit --package-lock-only: zero vulnerabilities at all severities.
- npm ls --all: exit 0; no missing or invalid dependencies.
- npm run lint: PASS.
- npm run test:app: 35/35.
- npm run test:security: 28/28.
- npm run build: PASS (Vite 6.4.6).
- Unmodified browser security gate, protected root build: 54/54, including
  legacy carousel, menu/gallery, XSS, Trusted Types and no legitimate-use
  CSP violations or uncaught page errors.

Existing meta-refresh navigation residual is still documented by the browser
suite; this dependency change does not claim to fix it. Warnings: deprecated
node-domexception, npm install-script coverage warnings, bundle >500 kB.
No install script approvals, npm policy changes, or unrelated upgrades.

Audit report SHA256 before:
A2B4F62089E4EF5554770A52805EBE7C7170E6FA9D085C14F3CEC8EFBCFB1ED6
After:
DFF961BC9F10D3C282DFFD9DA79ADA3515C3C73CCE30125514E3B34B11A83BD6
Local lockfile SHA256:
78AD7D96D861B653D5D3170E45C649F548356B96749024D69BB05B3E713C2118

## Rollback

Revert the lockfile commit and run npm ci to restore the prior resolved tree.
That rollback reintroduces the known audit findings, including the critical
Vite finding; use only if absolutely required and keep the development server
unexposed until a corrected patch is in place. No data migration is involved.
