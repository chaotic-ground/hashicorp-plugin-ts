#!/bin/sh
# Applies patches/*.patch to the upstream sources before a build.
set -eu
for patch in patches/*.patch; do
  [ -e "$patch" ] || continue
  git apply --verbose "$patch"
done
