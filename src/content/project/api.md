# Get Bible API server manager

Host the Scripture and study files, run Query and Search, or operate an MCP endpoint on your own infrastructure. The manager handles deployment, updates and monitoring.

[Repository](https://github.com/getbible/api) · [Server setup](https://github.com/getbible/api/blob/main/docs/NEW_SERVER.md) · [Support](https://git.vdm.dev/getBible/support) · [All projects](/project/)

If you want to look up a verse in an application, you can start directly with the [public APIs](/api/). The server manager is for teams maintaining their own services.

## Choose what to host

| Service | What the manager runs |
| --- | --- |
| [Static endpoints](https://github.com/getbible/api/blob/main/docs/STATIC_ENDPOINTS.md) | Synchronise versioned JSON and checksum files from an authorised source. Publish a complete tree at once so readers see a consistent release. |
| [Query and Search](https://github.com/getbible/api/blob/main/docs/RUNTIME_ENDPOINTS.md) | Run [Librarian](/project/librarian/) against local Bible data. Serve v2 and v3 side by side in separate processes, each with its own socket. |
| [MCP](https://github.com/getbible/api/blob/main/docs/MCP.md) | Provide one Streamable HTTP endpoint at the domain root. Clients select the upstream API version in their [tool calls](/mcp/). |

The [builders](/project/builders/) prepare the data. The manager publishes the files you supply. Arrange access to your data source, check each work’s terms and [keep your editions aligned with CrossWire](/crosswire/).

## Install and inspect

For a native installation on Ubuntu 24.04 or 26.04, [register the signed VDM APT repository](https://github.com/getbible/api/blob/main/docs/INSTALL.md#install-with-apt) for your release. Then install the package and open the menu.

```bash
sudo apt update
sudo apt install getbible-api
sudo getbible-api doctor
sudo getbible-api
```

The [Docker guide](https://github.com/getbible/api/blob/main/docs/DOCKER.md) provides a Compose deployment for a Linux host with rootful Docker and cgroup v2. It includes the manager, nginx and the runtime services. Persistent volumes retain configuration and data across image upgrades. The supplied setup uses an external HTTPS proxy.

## Stage a domain before launch

1. Create a staged domain and choose the service and versions to serve. For a private static source, register the endpoint’s own read-only deploy key and test access.
2. Synchronise the static data first. Point each Query or Search version at the matching data tree. Test a known chapter, reference and search before publishing DNS.
3. Choose the [access mode](https://github.com/getbible/api/blob/main/docs/ACCESS_MODES.md) for each domain. Confirm HTTPS and routing with the [launch checklist](https://github.com/getbible/api/blob/main/docs/NEW_SERVER.md), then bring the domain live.

## Monitor and update

The [private dashboard](https://github.com/getbible/api/blob/main/docs/DASHBOARD.md) shows traffic, errors and service health. Review MCP activity separately to see which tools clients call. For a native installation, these commands list domains, review the available hardware and preview pending changes.

```bash
sudo getbible-api list
sudo getbible-api resources realign
sudo getbible-api update --plan
```

[Resource planning](https://github.com/getbible/api/blob/main/docs/RUNTIME_RESOURCES.md) accounts for CPU, memory and available disk space. During a runtime update, the manager checks the new service before routing traffic to it and lets existing requests finish. See [updates and rollback](https://github.com/getbible/api/blob/main/docs/UPDATING.md) for the steps specific to your installation.
