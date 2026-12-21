#!/bin/sh
# Runs a command with the environment the type-aware lint (tsrs-lint) needs.

# tsconfig.app.json maps .vue files through @vue/content-mapper, and tsrs-lint
# refuses a tsconfig with content mappers unless this switch is set.
export TSRS_LINT_RUN_EXTERNAL_CODE=1

# The glibc build of tsrs stops with SIGILL on ARMv8.0 CPUs such as the
# Raspberry Pi 4. Its static musl build runs there, so use it when installed.
musl="$PWD/node_modules/@tsrs/linux-arm64-musl/tsrs"
if [ -z "$TSRS_BINARY" ] && [ -x "$musl" ]; then
    export TSRS_BINARY="$musl"
fi

exec "$@"
