#!/usr/bin/env bash
# Publishes ONLY the root page and fonts. The IC preview (dist/ic/) and the PDFs
# are intentionally never uploaded; the IC variant is PDF-only by default.
set -euo pipefail

# The resume lives in the personal AWS account; override with AWS_PROFILE=<name> npm run deploy
export AWS_PROFILE="${AWS_PROFILE:-personal}"

BUCKET="ryanjohnson-ca-resume-835869723528-us-east-1-an"
DIST_ID="E18DBAC8985YTD"

aws s3 cp dist/index.html "s3://$BUCKET/index.html" \
  --cache-control "public, max-age=300" \
  --content-type "text/html; charset=utf-8"

aws s3 sync dist/fonts/ "s3://$BUCKET/fonts/" \
  --size-only \
  --cache-control "public, max-age=31536000, immutable" \
  --content-type "font/woff2"

aws cloudfront create-invalidation \
  --distribution-id "$DIST_ID" \
  --paths "/index.html"
