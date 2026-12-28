# Audio production pipeline V1

## Verified baseline

The 11 numbered Vexora dialogue tables contain 880 unique rows: 458 marked `Selected` and 422 `Deferred`. Dialogue IDs are unique across these tables. `VEXORA_AUDITION_MANIFEST.json` records 12 approved audition takes, model `eleven_v4`, 43.52 seconds total and 364 historical credits. These are already-spent audition credits; the pipeline never regenerates those entries automatically.

The audit page is [audio-audition.html](../../src/audio-audition.html). The metadata is [vexora.json](../../src/assets/audio/manifests/vexora.json). All 12 original MP3s are archived under their dialogue IDs, and the audition page reads their verified repository paths. Eleven recordings match selected dialogue and are eligible for gameplay integration. The Nox alternate remains audition-only under `auditions/nox/` even though its dialogue row is selected. No selection flags changed.

## Tooling

Run from the repository root with Node.js 18 or newer. No dependency install is needed.

```sh
node tools/audio/audio-pipeline.mjs
node tools/audio/audio-pipeline.mjs --credits-per-character 0.3
```

Both commands are dry runs. The cost rate is intentionally required for a numeric estimate because current account pricing must be checked; do not reuse the historical audition average as a guaranteed rate. The report includes selected/deferred totals, missing files, existing recordings, test-only auditions and unresolved voice mappings.

Paid production is disabled unless all of these are supplied:

```sh
export ELEVENLABS_API_KEY='...'
export ELEVENLABS_CREDIT_LIMIT='250'
node tools/audio/audio-pipeline.mjs --execute --credit-limit 250 --credits-per-character 0.3
```

Check current ElevenLabs pricing and model access first, then set the matching rate and a conservative credit cap. Keep the key in the environment only; never put it in a file, shell history, manifest or commit. The command skips files already on disk, skips known audition IDs, writes new files with exclusive-create semantics, validates an MP3 frame header, and writes SHA-256/byte size and completion/failure state to the manifest. If a run stops, rerun with the same inputs; existing files are not requested again. Review each failure before retrying. In V1, no runtime calls to ElevenLabs occur.

The CLI uses current dialogue Markdown as the source of truth. It resolves characters against provider IDs in `VOICE_REGISTRY.md`; unmatched IDs are reported and skipped. Never edit dialogue wording or selection flags to make a run pass.

## Approved audition recovery

GitHub Actions [connection validation](https://github.com/SithumDFernando/pocket-planets/actions/runs/52287153118) authenticated and verified access to all 12 voices. The [recovery run](https://github.com/SithumDFernando/pocket-planets/actions/runs/52311245611) examined 115 standard speech history items and found zero matches by approved voice ID. The originals were available through ElevenCreative by the exact flow, session and generation IDs in the audition manifest. The recovery downloaded those source MP3s directly, matched provider prompt, voice and model against the approval records, and checked speaker, subtitle and selection against the current registry.

All 12 files decoded with FFmpeg. Both manifests record provenance, measured duration, file size, SHA-256 and the actual path. The standard history item ID is unknown. The original bytes are archived in Git. A separate Drive copy has not been verified. Recovery used zero generation credits.

For another ElevenCreative take, obtain a fresh provider download from its recorded flow, session and generation ID. Keep signed URLs out of Git and logs. Use the approved dialogue ID for the canonical MP3 and retain distinct take IDs in the archive.

## Audition page checks

Serve `src/` over HTTP and open `/audio-audition.html`. The page uses a relative manifest URL, native `<audio>`, no dependencies, and user-triggered playback for mobile autoplay restrictions. It lists all 12 characters, subtitles and stable IDs, volume, replay, pause/resume, sequential playback and missing-file status. A missing MP3 is reported rather than treated as a successful audition. GitHub Pages serves the page at the repository subpath.

## Next agent: full V1 production

1. Confirm all 12 approved MP3s have been transferred and verified. Keep approved source recordings; do not regenerate them. Selected and matching audition lines are already satisfied by those recordings; deferred or mismatched takes stay test-only.
2. Run the dry-run and confirm 880 total / 458 selected / 422 deferred, zero duplicate IDs, 458 complete selected lines and an empty production queue. Recheck the current rate before any additional paid work.
3. Confirm current account model availability, pricing, credits and licensed voice permissions. Derive the per-character estimate from current pricing.
4. Review the generated queue and honor every row marked `Selected`, including selected alternate IDs. Exclude only lines marked `Deferred`, and keep deferred or mismatched audition takes test-only. Ensure current selected dialogue text and subtitles match each intended recording.
5. Set an explicit credit limit and API key in the execution environment, then run the CLI with `--execute`. Start with a small batch and inspect audio/manifest before continuing. Do not exceed the approved cap.
6. After each batch, verify MP3 decoding, duration, file size, checksums, dialogue-to-speaker association, and resumability. Play recordings on the mobile audition page. Archive original masters and final approved assets to Drive when the authenticated upload path is available.
7. Update the manifest with generation IDs, model, duration, cost, checksum and approval state based on provider receipts and actual files. Report missing, failed, deferred and completed totals. Never infer completion from a successful API request alone.

## GitHub Actions recovery workflow V1.1

After this change is merged to `main`, open **Actions → Vexora audio production → Run workflow**, keep branch `main`, and choose one operation:

- `validate_connection`: read-only authentication, subscription usage, access to all twelve approved voice IDs, and history endpoint check.
- `recover_auditions`: paginate standard ElevenLabs speech history and match exact tagged text, approved voice ID and `eleven_v4`. The provider history timestamp is recorded as provenance, but `approved_date` is not assumed to be generation time. It downloads only a unique exact match and validates MP3 plus `ffprobe` decode. Ambiguous, missing or undecodable matches are reported; no replacement is generated.
- `validate_assets`: checks the repository manifest paths and reports missing, invalid or decodable files.
- `dry_run`: reports current selected, deferred, missing and duplicate counts using the existing CLI.

The workflow runs only when dispatched against `main`, checks out `main`, has no pull-request trigger, uses serialized concurrency and 30-minute/10-minute job timeouts. The API key is supplied to only `validate_connection` and `recover_auditions` as `ELEVENLABS_API_KEY`; scripts do not print the key or API response bodies. The recovery job stores a 30-day Actions artifact. If it recovers any verified audio, a separate job opens an asset PR; it never commits to `main`. Review that PR, report and updated manifest before merging.

Connection validation identifies the account through successful authentication, approved voice ID access and history access. The repository does not currently hold an independently verified expected ElevenLabs user/account ID, so the workflow will not claim an external account-owner comparison. An exact recovery match across all provider fields gives project-specific history evidence. The only known historical total is 364 audition credits from ElevenCreative; this does not establish API pricing or usage.

Use `validate_assets` on `main` to check the archived files. `recover_auditions` only searches standard speech history. It cannot recover a recording whose generation exists only in ElevenCreative.

Official API references: [Authentication](https://elevenlabs.io/docs/api-reference/authentication), [Get user](https://elevenlabs.io/docs/api-reference/user/get), [Get subscription](https://elevenlabs.io/docs/api-reference/user/subscription), [Get voice](https://elevenlabs.io/docs/api-reference/voices/get), [List history](https://elevenlabs.io/docs/api-reference/history/get), and [Get history audio](https://elevenlabs.io/docs/api-reference/history/get-audio).

## Authorized V1 speech batch

The separately dispatched **Vexora V1 speech batch** workflow runs on `main` and uses the approved `eleven_v4` voice for each selected dialogue row. It checks the account's model rate and remaining allowance, reserves the estimated charge before each request, and enforces a cumulative credit cap. Start with the `pilot` mode, review and merge its verified files and manifest, then run `full`. Use the same cap for both runs. For this production the authorized ceiling is 30,000 credits. The account reported a rate of 1 credit per character at preflight. Confirm pricing afresh before using the workflow for a later batch.

Each run uploads a GitHub Actions artifact containing its receipts, newly decoded MP3s, and the cumulative production manifest. Copy verified new files and the manifest into an asset PR. The workflow refuses to overwrite a canonical file and checks prior assets against the registry and their hashes. If a run stops, inspect the artifact and reconcile any submitted request without a verified audio file using its provider receipt before resuming. Merge verified partial assets before retrying to avoid rebilling.

The browser page offers **Approved auditions** and **V1 dialogue** libraries with a character filter. The V1 list combines eligible original auditions with new canonical takes from the production manifest. New performances are marked pending review. The selected Nox row receives a separate canonical take while its original audition stays in the audition library.

## V1 production result

The V1 playback library contains all 458 selected lines. It uses 447 new Eleven v4 recordings and 11 eligible originals. All 12 original auditions remain available in their own library. The selected Nox line has its own canonical gameplay file and retains its approved audition separately.

The [full batch](https://github.com/SithumDFernando/pocket-planets/actions/runs/52337165253) used a cumulative reservation of 21,531 credits including the pilot. Provider receipts report 8,607 credits across 447 of 447 new files.

All 459 repository MP3s decoded with FFmpeg and matched their recorded checksums. Mobile Chromium playback was verified for generated dialogue, including filter, pause, replay and sequential playback. New performance approvals and gameplay wiring are separate from this audio delivery.
