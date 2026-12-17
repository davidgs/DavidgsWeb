# Contributing to DavidgsWeb

Thank you for your interest in contributing to this project! This document provides guidelines and instructions for contributing.

## Code of Conduct

This project adheres to a Code of Conduct. By participating, you are expected to uphold this code.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- A clear title and description
- Steps to reproduce the bug
- Expected vs actual behavior
- Your environment (OS, browser, etc.)

### Suggesting Enhancements

Enhancement suggestions are welcome! Please create an issue describing:
- The feature or improvement you'd like to see
- Why it would be useful
- Any potential implementation ideas

### Translation Improvements

This website is available in multiple languages:
- English (native)
- French (ML translated)
- German (ML translated)
- Spanish (ML translated)
- Dutch (ML translated)

Native speakers are especially encouraged to improve translations! Please:
1. Fork the repository
2. Make your translation improvements
3. Submit a pull request with a clear description of changes

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Development Setup

1. Install Hugo extended 0.163 or newer:
   ```bash
   brew install hugo
   ```
   Then install Dart Sass 1.109.0, the version the deploy workflow uses. Homebrew installs
   Dart Sass 2.x, which cannot compile Bootstrap 5.3 (`Undefined operation "red(#0d6efd) > 0"`).
   On an Apple silicon Mac:
   ```bash
   mkdir -p ~/.local/share/dart-sass/1.109.0 ~/.local/bin
   curl -fsSL https://github.com/sass/dart-sass/releases/download/1.109.0/dart-sass-1.109.0-macos-arm64.tar.gz | tar -xz --strip-components 1 -C ~/.local/share/dart-sass/1.109.0
   ln -s ~/.local/share/dart-sass/1.109.0/sass ~/.local/bin/sass
   ```
   For other systems, use the matching file from the
   [1.109.0 release](https://github.com/sass/dart-sass/releases/tag/1.109.0). `sass --version` should print `1.109.0`.
2. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
3. Install Go dependencies:
   ```bash
   go mod download
   ```
4. Run Hugo development server:
   ```bash
   hugo server
   ```

## Dependency Updates

When updating dependencies:
- Always run `npm audit` to check for security vulnerabilities
- Update `CHANGELOG.md` with security fixes
- Test thoroughly after dependency updates
- Follow semantic versioning for major updates

## Questions?

Feel free to open an issue for any questions or concerns.

Thank you for contributing!

