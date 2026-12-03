#!/bin/bash
set -euo pipefail

# Default values
BASEURL=""

# Parse arguments
while [[ "$#" -gt 0 ]]; do
    case "$1" in
        --baseurl)
            if [[ "$#" -lt 2 ]]; then
                echo "Error: --baseurl requires a value" >&2
                exit 1
            fi
            BASEURL="$2"
            shift
            ;;
        *)
            echo "Unknown parameter passed: $1" >&2
            exit 1
            ;;
    esac
    shift
done

# Navigate to the docs directory where the site source is
cd "$(dirname "$0")/../docs"

# Install dependencies (enforce frozen lockfile in CI without mutating local .bundle/config)
echo "Checking dependencies..."
if [[ "${CI:-}" == "true" ]]; then
    export BUNDLE_FROZEN=true
fi
bundle check || bundle install

echo "Building the site..."
if [[ -n "$BASEURL" ]]; then
    echo "Using baseurl: $BASEURL"
    bundle exec jekyll build --baseurl "$BASEURL"
else
    bundle exec jekyll build
fi

echo "Checking links with html-proofer..."
bundle exec htmlproofer ./_site --disable-external --enforce-https

echo "Verification complete!"
