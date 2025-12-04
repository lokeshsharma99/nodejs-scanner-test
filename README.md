# Node.js Dependency Scanner Test Repository

This repository contains intentionally deprecated and vulnerable dependencies for testing dependency scanners.

## Dependencies

This project includes the following dependencies:

1. **request** (^2.88.0) - ⚠️ DEPRECATED - HTTP client library
2. **node-uuid** (^1.4.8) - ⚠️ DEPRECATED - UUID generator (replaced by 'uuid')
3. **colors** (^1.4.0) - Terminal string styling
4. **lodash** (^4.17.15) - ⚠️ OLD VERSION - Utility library with known vulnerabilities
5. **moment** (^2.24.0) - ⚠️ OLD VERSION - Date/time library (now in maintenance mode)

## Installation

```bash
npm install
```

## Running

```bash
npm start
```

## Scanning for Vulnerabilities

You can scan this repository using various tools:

```bash
# Using npm audit
npm audit

# Using Snyk
snyk test

# Using OWASP Dependency-Check
dependency-check --project nodejs-scanner-test --scan .
```
