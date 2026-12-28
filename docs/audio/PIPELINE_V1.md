# Audio production pipeline V1

## Verified baseline

The 11 numbered Vexora dialogue tables contain 880 unique rows: 458 marked `Selected` and 422 `Deferred`. Dialogue IDs are unique across these tables. `VEXORA_AUDITION_MANIFEST.json` records 12 approved audition takes, model `eleven_v4`, 43.52 seconds total and 364 historical credits. These are already-spent audition credits; the pipeline never regenerates those entries automatically.

The audit page is [audio-audition.html](../../src/audio-audition.html). The metadata is [vexora.json](../../src/assets/audio/manifests/vexora.json). Audio bytes remain absent until transferred and verified. All auditions remain test-only until transfer and identity checks pass. A matching audition can serve gameplay only when its current dialogue row is explicitly selected; deferred or mismatched auditions stay test assets.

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

## Approved audition transfer blocker

The provider manifest supplies conversation IDs, not downloadable bytes. The ElevenCreative connector can return a 15-minute recording download URL for a conversation that has audio, and its tool instructions say to give that link to the user instead of fetching it. The selected Cloud executor could not reach GitHub over its configured proxy during this task, so direct URL transfer could not be validated from that machine either. Do not store signed URLs in Git.

To archive approved originals, use a connected environment that can reach ElevenLabs and receive the temporary URLs, or download each MP3 in the authenticated ElevenLabs workspace. Keep the exact twelve `generation_id` and `session_id` values from `VEXORA_AUDITION_MANIFEST.json` as the lookup source. For each original, confirm speaker, dialogue ID, subtitle and tagged text against the current tables. Place bytes at each `planned_path`, retain the source MP3 unchanged, then record actual size, duration, SHA-256 and transfer date. Validate decoding with `ffprobe` or an audio decoder before changing `archive_status` or runtime status. The `VEX-ALT-045` Nox audition is test-only; it must never become an active selected line by filename coincidence. Archive masters to Google Drive only after access and upload are actually available.

## Audition page checks

Serve `src/` over HTTP and open `/audio-audition.html`. The page uses a relative manifest URL, native `<audio>`, no dependencies, and user-triggered playback for mobile autoplay restrictions. It lists all 12 characters, subtitles and stable IDs, volume, replay, pause/resume, sequential playback and missing-file status. A missing MP3 is reported rather than treated as a successful audition. The current checkout has no MP3 bytes, so real decoding and playback are blocked until the transfer above succeeds.

## Next agent: full V1 production

1. Confirm all 12 approved MP3s have been transferred and verified. Keep approved source recordings; do not regenerate them. Selected and matching audition lines are already satisfied by those recordings; deferred or mismatched takes stay test-only.
2. Run the dry-run and confirm 880 total / 458 selected / 422 deferred, zero duplicate IDs, voice mappings, 12 audition matches and a reviewed cost estimate.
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

Current live validation: Actions run `52287153118` authenticated successfully, read Starter subscription usage, verified access to all 12 approved voice IDs and read history without generating speech. Recovery run `52287415657` completed but recovered 0 of 12: no entries matched exact prompt, voice and model checks. No recordings were regenerated and no audio files were committed. Its report artifact is retained for 30 days. The first recovery implementation incorrectly constrained matches by approval date; the updated matcher removes that filter and reports safe match counts to distinguish missing history from model, voice or tagged-text differences. Rerun `recover_auditions` after this fix, then review the report and any asset PR.

Official API references: [Authentication](https://elevenlabs.io/docs/api-reference/authentication), [Get user](https://elevenlabs.io/docs/api-reference/user/get), [Get subscription](https://elevenlabs.io/docs/api-reference/user/subscription), [Get voice](https://elevenlabs.io/docs/api-reference/voices/get), [List history](https://elevenlabs.io/docs/api-reference/history/get), and [Get history audio](https://elevenlabs.io/docs/api-reference/history/get-audio).

## Future paid batches

The Actions workflow deliberately has no generation operation. Check current ElevenLabs API pricing and the project account's limits before future production; the old 0.3-credit/character example is unverified, and the roughly 0.5-credit/character audition estimate is from a different ElevenCreative path. For any future paid workflow, require a separately approved operation, explicit numeric credit cap, queue estimate from the verified API rate, skip checks against existing canonical filenames, and first-batch review. The current CLI's local `--execute` mode is not exposed through Actions.
