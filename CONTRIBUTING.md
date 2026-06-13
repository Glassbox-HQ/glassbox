# Contributing to Glassbox

Thank you for your interest in contributing! Here's how to get started.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/glassbox`
3. Create a branch: `git checkout -b feat/your-feature`

## Development Setup

**Go (CLI core):**
```bash
go build ./cmd/glassbox
```

**Rust (Simulator):**
```bash
cd simulator
cargo build
```

**Frontend:**
```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```

## Submitting a PR

1. Reference an open issue in your PR
2. Make sure CI passes (build + type check + lint)
3. Keep PRs focused — one feature or fix per PR
4. Write a clear description of what changed and why

## Good First Issues

Look for issues tagged `good first issue` on GitHub — they are scoped, well-documented, and a great starting point.

## Code of Conduct

Be respectful. We follow the [Contributor Covenant](https://www.contributor-covenant.org/).

## Questions?

Open a GitHub Discussion or comment on the relevant issue.
