# Task 059C Report

Date: 2026-07-15
Branch: `codex/task-059c-pin-image-model`
Baseline: `f998a6d` (`origin/main`)

## Verdict

**PASS.** OpenAI-compatible image aliases now use the browser route that was
verified through the `main-free` Plus account: GPT-5.5 High
(`gpt-5-5-thinking`, `thinking_effort=extended`).

A novel `/v1/images/edits` probe completed in 53.37 seconds, returned fresh
image bytes, and created a completed Bridge operation with a conversation id.

## Root Cause

The image alias resolver mapped `gpt-image-1`, `chatgpt-image`, `dall-e-3`, and
`dall-e-2` to `auto`. After the account default moved to GPT-5.6, the automatic
route stalled after provider selection and before conversation creation.

The ChatGPT Web UI successfully generated an image when explicitly set to GPT-5.5
High. A refreshed local capture confirmed the request metadata:

```text
model: gpt-5-5-thinking
thinking_effort: extended
```

No capture contents, headers, cookies, or tokens are included in this report.

## Changes

- `chatgpt_api/api/openai_compat.py`
  - Maps only the OpenAI-compatible image aliases to `gpt-5-5-thinking`.
  - Explicit non-image model names retain their existing behavior.
- `chatgpt_api/providers/chatgpt/transport.py`
  - Adds `thinking_effort=extended` to image payloads using
    `gpt-5-5-thinking`.
- `tests/test_openai_compat.py`
  - Locks all four image aliases to the verified model slug.
- `tests/test_chatgpt_transport.py`
  - Locks the image payload to GPT-5.5 High even when a stale capture template
    names GPT-5.6.

Text, research, account routing, capture files, environment configuration, and
AI Prompt Studio were not changed.

## TDD Evidence

Focused tests first failed with:

```text
expected gpt-5-5-thinking, received auto
expected thinking_effort=extended, key was absent
```

After the minimal implementation:

```text
2 focused tests passed
120 API compatibility and transport tests passed
```

## Baseline Deviation

The clean Windows baseline had one unrelated existing failure:

```text
tests/test_crypto.py::test_load_secrets_key_creates_owner_only_key_file
expected Unix mode 0600, Windows reported 0666
```

Human approval was received to continue while recording this platform-specific
baseline deviation.

Final full-suite result:

```text
190 passed, 1 failed
only failure: the same Windows permission-mode baseline deviation
```

## Runtime Evidence

Bridge source was loaded from the Task 059C worktree and pinned to `main-free`.
Health returned `ok=true`, account `main-free`, strategy `sticky`.

Probe:

```text
endpoint: POST http://127.0.0.1:8000/v1/images/edits
operation id: task059c-1784081855242
requested model: gpt-image-1
resolved route: gpt-5-5-thinking / extended
elapsed: 53370 ms
input SHA-256: ee74be7e3b5e185d753eaf2bcb259af8e73e57659d38d6738975e01275578c5f
output size: 2164058 bytes
output SHA-256: c2c59e09c578b50de183c1a57da8bef22b97d3712198ace346ae4ce6ea29d289
identical to input: false
```

The output visibly contained the requested green circuit-board badge, gold
frame, and `BRIDGE 059C PASS` text.

Operation status after completion:

```text
provider_selected: true
conversation_id: present
completed: true
cancel_requested: false
```

The output SHA differs from the Task 059C input and all previously known stale
SHA prefixes (`112b0c2e`, `9b4dc522`, `0447a9f1`, `f9d000b0`).

## Recommendation

Accept Task 059C after review. The AI Prompt Studio Task 059 rerun against this
branch passed the explicitly approved 120-second gate on 2026-07-15:

```text
direct Bridge /v1/images/edits: HTTP 200 in 60809 ms
Studio /api/generate-image: HTTP 200 in 51277 ms
both outputs: fresh SHA-256 values, different from their inputs
```

Task 060 can proceed after this branch is committed and accepted as the Bridge
runtime baseline.
