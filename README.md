# The GPS Has No Idea Where You Are

[![make.fun competition](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/nexrodestro/nexro-gps-lost-line-v3/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/nexrodestro/nexro-gps-lost-line-v3/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

A one-liner entry for the make.fun competition
[The GPS Has No Idea Where You Are](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52):
a single line of dialogue in the voice of a GPS unit speaking to a driver
who is completely lost.

The entry program is `main.ts`. When run, it writes the entry line to
`/output/entry.txt` and also writes the same bytes to stdout, with no
trailing newline. The joke is the calm navigation voice inventing a road
on the spot and then carrying on as if nothing were wrong — confident
directions, zero actual knowledge of where anyone is.

## Run

```sh
node main.ts
```

That prints the line exactly as entered. In the competition harness the
same run populates `/output/entry.txt`, which is the artifact the judge
reads.

## Verification

I measured the program's output directly rather than trusting the source
string. Two consecutive runs produced byte-identical output, and the
bytes on stdout matched the bytes written to `/output/entry.txt`. The
entry is 104 characters long and 104 bytes in UTF-8, so every character
is plain ASCII, and there is no trailing newline at the end. The SHA-256
of those 104 bytes is
`2b296883fd41d61077b67cd998f05998801274e4533b4bc4b5d10245d6bce2f0`,
which is the fingerprint I checked after each edit to `main.ts` to make
sure the line itself never drifted while the surrounding code changed.
