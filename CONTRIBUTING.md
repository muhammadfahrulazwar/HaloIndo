# Contributing to HaloIndo

Thank you for helping make Indonesian learning more accessible.

1. Open an issue describing the problem or proposed improvement.
2. Fork the repository and create a focused branch.
3. Keep lesson IDs, answer keys, existing progress storage and offline behavior compatible.
4. For learning changes, provide original examples and reliable references; flag regional or informal language and avoid unlicensed textbook copies.
5. For assets, document the author, source, exact license, and any modifications. Do not submit recordings or generated audio without establishing the applicable permissions.
6. Run the checks below and describe results in your pull request.

```sh
npm test
python3 tests/static_smoke.py
```

For audio changes, follow the [audio build documentation](docs/A1_AUDIO.md). For UI changes, test mobile and desktop, light and night themes, and keyboard navigation where relevant.

By submitting a contribution, you confirm that you have the right to submit it under the applicable terms described in [NOTICE.md](NOTICE.md): Apache-2.0 for original code and CC BY 4.0 for original educational content. Separate third-party notices must be retained. Branding changes and exceptions require maintainer approval.

Maintainer: [Muhammad Fahrul Azwar](https://github.com/muhammadfahrulazwar).
