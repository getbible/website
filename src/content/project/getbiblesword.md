# getBibleSword — native SWORD extraction

Export installed CrossWire SWORD modules through a deterministic NDJSON stream. The C++ engine provides a command-line tool and a stable C ABI for downstream builders, native applications, and the PHP extension.

[Repository](https://github.com/getbible/getbiblesword) · [Support](https://git.vdm.dev/getBible/support) · [All projects](/project/)

Engineering preview: the repository identifies the `0.4.x` series as pre-stable. It exports native SWORD data; GetBible HTTP API formatting belongs to downstream builders. Its NDJSON contract `getbiblesword.ndjson/v1`, C ABI `1`, and product release are independently versioned.

`getBibleSword` is a GPL-2.0-only C++ extraction engine built directly on the
official CrossWire SWORD engine. It provides both the standalone `getbiblesword`
CLI and the stable `libgetbiblesword.so.1` C ABI.

It exports every SWORD module family through deterministic NDJSON: Biblical
texts, commentaries, dictionaries, lexicons, general books, daily devotionals,
maps, images and other generic resources. SWORD's official interpretation is
kept alongside the exact source bytes; rendered text never replaces source data.

## Status

The current `0.4.x` line is an engineering preview. Its all-driver conformance
suite, independent validator and byte-for-byte artifact round trip are complete.
The final maintainer review of the public contract and classification policy is
still required before the project is declared stable `1.0.0`.

The software release and output contract have separate versions:

| Item | Current value | Meaning |
|---|---|---|
| Product release | `0.4.0` | Version of the executable, shared library and release archive |
| Native ABI | `1` / `libgetbiblesword.so.1` | Stable C calling boundary for native and PHP extensions |
| NDJSON contract | `getbiblesword.ndjson/v1` | Compatibility identifier consumers must check |
| Contract version | `1` | Numeric value in each stream header |
| JSON Schema | `schema/v1/contract.schema.json` | Record-shape schema for contract v1 |

There is no contract or schema v2 yet. A future incompatible format would use a
new identifier and schema directory rather than silently changing v1.

## Download

Each numbered Linux release includes the CLI, the `getbiblesword-v1` validator and the native library. Its `release.json` manifest lists the files and their SHA-256 digests. [Browse all versions on VDM](https://get.vastdevelopmentmethod.com/getBible/-/packages/generic/getbiblesword).

| Linux architecture | Release 0.4.0 | Checksum |
| --- | --- | --- |
| x86-64 (`x86_64`, `amd64`) | [Download archive](https://get.vastdevelopmentmethod.com/api/packages/getBible/generic/getbiblesword/0.4.0/getbiblesword-0.4.0-linux-x86_64.tar.gz) | [SHA-256](https://get.vastdevelopmentmethod.com/api/packages/getBible/generic/getbiblesword/0.4.0/getbiblesword-0.4.0-linux-x86_64.tar.gz.sha256) |
| ARM64 (`aarch64`, `arm64`) | [Download archive](https://get.vastdevelopmentmethod.com/api/packages/getBible/generic/getbiblesword/0.4.0/getbiblesword-0.4.0-linux-arm64.tar.gz) | [SHA-256](https://get.vastdevelopmentmethod.com/api/packages/getBible/generic/getbiblesword/0.4.0/getbiblesword-0.4.0-linux-arm64.tar.gz.sha256) |

### Install the CLI for your user

Run the following on Linux to install both command-line tools under `~/.local/bin`. It downloads into a temporary directory and checks the archive before extracting the executables.

```sh
(
    set -eu
    version=0.4.0
    case "$(uname -s)/$(uname -m)" in
        Linux/x86_64|Linux/amd64) architecture=x86_64 ;;
        Linux/aarch64|Linux/arm64) architecture=arm64 ;;
        *) printf 'Unsupported system: %s %s\n' "$(uname -s)" "$(uname -m)" >&2; exit 1 ;;
    esac

    archive="getbiblesword-${version}-linux-${architecture}.tar.gz"
    base="https://get.vastdevelopmentmethod.com/api/packages/getBible/generic/getbiblesword/${version}"
    download_dir="$(mktemp -d)"
    trap 'rm -rf -- "$download_dir"' EXIT
    cd "$download_dir"
    curl -fsSLO --retry 3 "${base}/${archive}"
    curl -fsSLO --retry 3 "${base}/${archive}.sha256"
    sha256sum --check "${archive}.sha256"
    tar -xzf "$archive" ./usr/bin/getbiblesword ./usr/bin/getbiblesword-v1
    install -d "$HOME/.local/bin"
    install -m 0755 usr/bin/getbiblesword usr/bin/getbiblesword-v1 "$HOME/.local/bin/"
    "$HOME/.local/bin/getbiblesword" version
)
export PATH="$HOME/.local/bin:$PATH"
```

The version command should report `getBibleSword 0.4.0`. For an application that invokes the CLI, configure its executable path to the absolute path printed by `command -v getbiblesword`. The v3 Bible Builder accepts this path in `GETBIBLESWORD_BIN`, and Study Builder accepts it in `STUDY_BUILDER_GETBIBLESWORD`. Run `getbiblesword contract` to inspect the executable's NDJSON contract before using it to extract a module.

## Build

Dependencies are C and C++20 compilers, CMake 3.25+, Ninja and pkg-config.
Official builds use the pinned CrossWire SWORD 1.9.0 PIC static archive.

```sh
git clone https://github.com/getbible/getbiblesword.git
cd getbiblesword
./scripts/build-sword.sh "$PWD/.local/sword"
PKG_CONFIG_PATH="$PWD/.local/sword/lib/pkgconfig" cmake --preset dev
PKG_CONFIG_PATH="$PWD/.local/sword/lib/pkgconfig" \
    cmake --build --preset dev --parallel
ctest --preset dev
```

`GETBIBLESWORD_SWORD_PROVIDER=BUNDLED` is the default and refuses anything except
the pinned static SWORD 1.9.0 engine. Distribution maintainers can explicitly set
`-DGETBIBLESWORD_SWORD_PROVIDER=SYSTEM` to use a system SWORD 1.9.0 or newer.

## Quick start

An explicit SWORD installation root is required. This prevents ambient host
module discovery from changing otherwise identical output.

```sh
getbiblesword list --sword-path /usr/share/sword
getbiblesword extract \
    --sword-path /usr/share/sword \
    --module KJV \
    --output kjv.ndjson
getbiblesword-v1 validate kjv.ndjson
```

Reconstruct the captured configuration and module files only when that is the
intended operation:

```sh
getbiblesword-v1 reassemble kjv.ndjson reconstructed-kjv
```

`extract` refuses to overwrite an existing output file unless `--force` is given.
NDJSON is written to standard output when `--output` is omitted. Operational
errors go to standard error; extraction warnings and failures also remain in the
stream as contract diagnostics.

## Downstream integration

Existing Builder integrations should retain `getbiblesword` as a subprocess
boundary:

1. run `list` or `extract` with an explicit SWORD root;
2. independently validate the completed stream;
3. require the v1 contract, consecutive sequence numbers, a valid footer digest
   and `success: true`;
4. transform validated records in a separate application-specific adapter; and
5. use decoded `base64` bytes as authoritative, not the optional `utf8`, rendered
   or stripped convenience views.

See the [downstream integration guide](https://github.com/getbible/getbiblesword/blob/HEAD/docs/downstream-integration.md) for the
record map and Bash, Python, Node/TypeScript and PHP examples. AI tools and agents
can start with [llms.txt](https://github.com/getbible/getbiblesword/blob/HEAD/llms.txt), [AGENTS.md](https://github.com/getbible/getbiblesword/blob/HEAD/AGENTS.md) and the
[AI integration guide](https://github.com/getbible/getbiblesword/blob/HEAD/docs/ai-integration.md), which includes MCP-style tool
descriptors without introducing an MCP server.

## Native C ABI

`libgetbiblesword.so.1` exposes the same deterministic `list` and `extract`
operations through synchronous byte callbacks. No SWORD or C++ type crosses the
public interface, and no exception can escape an exported function.

```c
#include <getbiblesword/c_api.h>

#include <stdint.h>
#include <stdio.h>

static gbs_write_result write_stdout(
    const uint8_t *data,
    size_t size,
    void *context
) {
    (void)context;
    return fwrite(data, 1U, size, stdout) == size
        ? GBS_WRITE_CONTINUE
        : GBS_WRITE_ERROR;
}

int main(void) {
    gbs_error error = GBS_ERROR_INITIALIZER;
    gbs_extract_options_v1 options = GBS_EXTRACT_OPTIONS_V1_INITIALIZER;
    options.sword_path = "/usr/share/sword";
    options.module_name = "KJV";

    return gbs_extract_module_v1(
        &options,
        write_stdout,
        NULL,
        &error
    ) == GBS_STATUS_OK ? 0 : 1;
}
```

Use `pkg-config --cflags --libs getbiblesword` or CMake target
`getBibleSword::getBibleSword`. The complete callback, ownership, status,
concurrency and ABI-versioning rules are in the [C ABI v1 guide](https://github.com/getbible/getbiblesword/blob/HEAD/docs/c-api-v1.md).
The shared library is the foundation for the planned native Zend extension; this
repository remains PHP-independent.

## Documentation

| Document | Purpose |
|---|---|
| [Documentation index](https://github.com/getbible/getbiblesword/blob/HEAD/docs/README.md) | Reading paths for users, integrators, maintainers and agents |
| [Downstream integration](https://github.com/getbible/getbiblesword/blob/HEAD/docs/downstream-integration.md) | Safe consumption patterns and language examples |
| [C ABI v1](https://github.com/getbible/getbiblesword/blob/HEAD/docs/c-api-v1.md) | Native functions, callbacks, statuses, packaging and ABI governance |
| [PHP extension roadmap](https://github.com/getbible/getbiblesword/blob/HEAD/docs/php-extension-roadmap.md) | Zend/PIE package boundary, phases and acceptance gates |
| [Contract v1](https://github.com/getbible/getbiblesword/blob/HEAD/docs/contract-v1.md) | Normative NDJSON semantics, ordering and hashing |
| [JSON Schema](https://github.com/getbible/getbiblesword/blob/HEAD/schema/v1/contract.schema.json) | Machine-readable record shapes |
| [Independent validator](https://github.com/getbible/getbiblesword/blob/HEAD/docs/validator-v1.md) | Full-stream validation and safe artifact reconstruction |
| [Conformance corpus](https://github.com/getbible/getbiblesword/blob/HEAD/docs/conformance-corpus.md) | Coverage of all concrete SWORD 1.9.0 drivers |
| [Architecture](https://github.com/getbible/getbiblesword/blob/HEAD/docs/architecture.md) | Component and trust boundaries |
| [Threat model](https://github.com/getbible/getbiblesword/blob/HEAD/docs/threat-model.md) | Security controls and residual risks |
| [Milestone 1](https://github.com/getbible/getbiblesword/blob/HEAD/docs/milestone-1.md) | Acceptance criteria and remaining stable-v1 gate |

## Scope

This repository does not generate the GetBible API shape, Builder templates,
Study Builder repositories or an MCP service. Those are downstream consumers that
must work from validated NDJSON rather than private extractor internals.

## License

Copyright (C) 2026 Llewellyn van der Merwe and contributors.

Licensed under the GNU General Public License version 2 only. See [LICENSE](https://github.com/getbible/getbiblesword/blob/HEAD/LICENSE).


## Support and source documentation

For questions about this project, installation, unexpected output, or contributing, use the [single GetBible support desk](https://git.vdm.dev/getBible/support). Include the project, installed release or commit, operating system, relevant API version, and a minimal reproduction. General enquiries can be sent to [getBible@TrueChristian.church](mailto:getBible@TrueChristian.church).

This guide follows the [repository README](https://github.com/getbible/getbiblesword/blob/HEAD/README.md). Scripture and study resources retain their own source licences; a software licence does not relicense the texts.
