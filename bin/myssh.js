#!/usr/bin/env node

import { createRequire } from "module";
import { Command } from "commander";

const require = createRequire(import.meta.url);
const { version } = require("../package.json");
import { loginCommand } from "../commands/login.js";
import { registerCommand } from "../commands/register.js";
import { logoutCommand } from "../commands/logout.js";
import { whoamiCommand } from "../commands/whoami.js";
import { nodeListCommand } from "../commands/node-ls.js";
import { connectCommand } from "../commands/connect.js";
import { nodeRenameCommand } from "../commands/node-rename.js";
import { nodeTransferCommand } from "../commands/node-transfer.js";
import { tokenGenerateCommand } from "../commands/token-generate.js";
import { proxyCommand } from "../commands/proxy.js";
import { forwardCommand } from "../commands/forward.js";
import { forwardListCommand } from "../commands/forward-ls.js";
import { forwardStopCommand } from "../commands/forward-stop.js";
import { orgCreateCommand } from "../commands/org-create.js";
import { orgListCommand } from "../commands/org-ls.js";
import { orgSwitchCommand } from "../commands/org-switch.js";
import {
  memberListCommand,
  memberAddCommand,
  memberRemoveCommand,
  memberRoleCommand,
} from "../commands/member.js";
import {
  nodeAccessListCommand,
  nodeAccessGrantCommand,
  nodeAccessRevokeCommand,
  nodeBlockCommand,
  nodeUnblockCommand,
  nodeRemoveCommand,
} from "../commands/node-access.js";
import {
  nodeRequireTotpCommand,
  nodeUnrequireTotpCommand,
} from "../commands/node-totp.js";
import { vaultSetupCommand } from "../commands/vault-setup.js";
import { vaultRunCommand } from "../commands/vault-run.js";
import {
  vaultProjectCreateCommand,
  vaultProjectListCommand,
  vaultProjectRemoveCommand,
} from "../commands/vault-project.js";
import {
  vaultEnvCreateCommand,
  vaultEnvListCommand,
  vaultEnvRemoveCommand,
  vaultEnvCloneCommand,
} from "../commands/vault-env.js";
import {
  vaultSetCommand,
  vaultGetCommand,
  vaultListCommand,
  vaultRemoveCommand,
  vaultImportCommand,
  vaultExportCommand,
  vaultHistoryCommand,
  vaultRestoreCommand,
  vaultPurgeCommand,
  vaultRollbackCommand,
} from "../commands/vault-secret.js";
import {
  vaultAccessListCommand,
  vaultAccessGrantCommand,
  vaultAccessRevokeCommand,
  vaultServiceTokenCreateCommand,
  vaultServiceTokenListCommand,
  vaultServiceTokenRevokeCommand,
} from "../commands/vault-access.js";
import {
  vaultSealStatusCommand,
  vaultInitCommand,
  vaultUnsealCommand,
  vaultSealCommand,
  vaultUnwrapCommand,
} from "../commands/vault-seal.js";
import {
  vaultKeyRotateCommand,
  vaultKeyReEncryptCommand,
  vaultKeyInfoCommand,
} from "../commands/vault-key.js";
import {
  personalSetCommand,
  personalGetCommand,
  personalListCommand,
  personalRemoveCommand,
} from "../commands/vault-personal.js";
import { runCommand, copyCommand } from "../commands/run.js";
import {
  sshTokenCreateCommand,
  sshTokenListCommand,
  sshTokenRevokeCommand,
} from "../commands/ssh-token.js";

const program = new Command();

program
  .name("myssh")
  .description("Zero-Trust SSH Access Proxy CLI")
  .version(version);

program
  .command("login")
  .description("Authenticate and generate ephemeral SSH keys")
  .action(loginCommand);

program
  .command("register")
  .description("Create a new account and generate ephemeral SSH keys")
  .action(registerCommand);

program
  .command("logout")
  .description("Clear saved token and ephemeral keys")
  .action(logoutCommand);

program
  .command("whoami")
  .description("Show current authenticated user and active org")
  .action(whoamiCommand);

// ── Organization commands ──────────────────────────────
const org = program.command("org").description("Manage organizations");

org
  .command("create [name] [slug]")
  .description("Create a new organization")
  .action(orgCreateCommand);

org.command("ls").description("List your organizations").action(orgListCommand);

org
  .command("switch <orgIdOrSlug>")
  .description("Switch active organization (by ID or slug)")
  .action(orgSwitchCommand);

// ── Member commands ────────────────────────────────────
const member = program
  .command("member")
  .description("Manage organization members");

member
  .command("ls")
  .description("List members of the active organization")
  .action(memberListCommand);

member
  .command("add <email>")
  .description("Add a member to the organization")
  .option(
    "-r, --role <role>",
    "Role to assign (ADMIN, MEMBER, VIEWER)",
    "MEMBER",
  )
  .action(memberAddCommand);

member
  .command("remove <email>")
  .description("Remove a member from the organization")
  .action(memberRemoveCommand);

member
  .command("role <email>")
  .description("Change a member's role")
  .option("-r, --role <role>", "New role (ADMIN, MEMBER, VIEWER)")
  .action(memberRoleCommand);

// ── Node commands ──────────────────────────────────────
const node = program.command("node").description("Manage registered nodes");

node
  .command("ls")
  .description("List all registered nodes")
  .action(nodeListCommand);

node
  .command("rename <nodeId> <name>")
  .description("Set a display name for a node")
  .action(nodeRenameCommand);

node
  .command("block <nodeId>")
  .description("Block a compromised node")
  .action(nodeBlockCommand);

node
  .command("unblock <nodeId>")
  .description("Unblock a node")
  .action(nodeUnblockCommand);

node
  .command("rm <nodeId>")
  .description("Remove a node")
  .action(nodeRemoveCommand);

node
  .command("transfer <nodeId> <targetOrgId>")
  .description("Transfer a node to another organization")
  .action(nodeTransferCommand);

node
  .command("require-totp <nodeId>")
  .description("Require TOTP authentication for connecting to a node")
  .action(nodeRequireTotpCommand);

node
  .command("unrequire-totp <nodeId>")
  .description("Remove TOTP requirement from a node")
  .action(nodeUnrequireTotpCommand);

// ── Node access sub-commands ───────────────────────────
const access = node
  .command("access")
  .description("Manage per-node access control");

access
  .command("ls <nodeId>")
  .description("List who has access to a node")
  .action(nodeAccessListCommand);

access
  .command("grant <nodeId> <email>")
  .description("Grant a user access to a node")
  .option(
    "-p, --permission <permission>",
    "Permission level (CONNECT)",
    "CONNECT",
  )
  .option(
    "-d, --duration <minutes>",
    "Access duration in minutes (e.g. 60, 1440 for 1 day)",
  )
  .action(nodeAccessGrantCommand);

access
  .command("revoke <nodeId> <email>")
  .description("Revoke a user's access to a node")
  .action(nodeAccessRevokeCommand);

// ── Token commands ─────────────────────────────────────
const token = program
  .command("token")
  .description("Manage registration tokens");

token
  .command("generate")
  .description("Generate a one-time node registration token")
  .action(tokenGenerateCommand);

// ── Connect / Proxy ────────────────────────────────────
program
  .command("connect <nodeIdOrHostname>")
  .description(
    "Get a certificate and SSH into a node (accepts node ID or hostname)",
  )
  .option("-d, --direct", "Connect directly to the node (skip proxy)")
  .option(
    "-t, --ttl <minutes>",
    "Session TTL in minutes (1-60, default: 30)",
    "30",
  )
  .action(connectCommand);

program
  .command("proxy <nodeId>")
  .description("TCP tunnel via WebSocket (used as SSH ProxyCommand)")
  .option("-t, --ttl <minutes>", "Session TTL in minutes", "30")
  .action(proxyCommand);

// ── Non-interactive commands (for automation) ──────────
program
  .command("run <nodeIdOrHostname> <command>")
  .description("Run a command on a remote node (non-interactive, for automation)")
  .option("-t, --ttl <minutes>", "Session TTL in minutes (1-60)", "30")
  .option("--totp <code>", "TOTP code if required by node")
  .option("-q, --quiet", "Suppress error messages (only output command result)")
  .action(runCommand);

program
  .command("cp <source> <destination>")
  .description("Copy a file to a remote node (e.g. myssh cp ./file.txt node:/path/to/dest)")
  .option("-t, --ttl <minutes>", "Session TTL in minutes (1-60)", "30")
  .option("--totp <code>", "TOTP code if required by node")
  .option("-q, --quiet", "Suppress error messages")
  .action(copyCommand);

// ── Port forwarding commands ───────────────────────────
const forward = program
  .command("forward")
  .description("Forward remote node ports to localhost");

forward
  .command("start <nodeIdOrHostname> <remotePort> [localPort]")
  .description(
    "Forward a remote port to localhost (e.g. forward start myserver 5432 3000)",
  )
  .option(
    "-H, --remote-host <host>",
    "Remote bind address on the node",
    "127.0.0.1",
  )
  .option("-b, --background", "Run in background")
  .option(
    "-t, --ttl <minutes>",
    "Session TTL in minutes (1-60, default: 30)",
    "30",
  )
  .option("--daemon", "Internal: marks process as the background daemon")
  .action(forwardCommand);

forward
  .command("ls")
  .description("List active port forwards")
  .action(forwardListCommand);

forward
  .command("stop <localPort>")
  .description("Stop a port forward by local port")
  .action(forwardStopCommand);

// ── SSH Service Tokens (for CI/CD) ─────────────────────
const sshToken = program
  .command("ssh-token")
  .description("Manage SSH service tokens for CI/CD automation");

sshToken
  .command("create")
  .description("Create a new SSH service token")
  .option("-n, --name <name>", "Token name (e.g. github-actions-prod)")
  .option("--nodes <nodeIds>", "Comma-separated list of allowed node IDs (required)")
  .option("--expires <duration>", "Expiration duration (e.g. 30d, 24h, 60m)")
  .action(sshTokenCreateCommand);

sshToken
  .command("ls")
  .description("List SSH service tokens")
  .action(sshTokenListCommand);

sshToken
  .command("revoke [tokenId]")
  .description("Revoke an SSH service token")
  .action(sshTokenRevokeCommand);

// ── Vault commands ─────────────────────────────────────
const vault = program
  .command("vault")
  .description("Manage encrypted environment secrets")
  .enablePositionalOptions();

vault
  .command("setup")
  .description("Initialize vault config in current project directory")
  .action(vaultSetupCommand);

vault
  .command("run")
  .description(
    "Inject secrets and run a command (e.g. myssh vault run -- npm start)",
  )
  .option("-e, --env <envSlug>", "Override environment from .myssh-vault.yaml")
  .allowUnknownOption(true)
  .allowExcessArguments(true)
  .enablePositionalOptions()
  .passThroughOptions()
  .action(function () {
    const cmd = this;
    vaultRunCommand(cmd.args, cmd.opts());
  });

// ── Vault project sub-commands ─────────────────────────
const vaultProject = vault
  .command("project")
  .description("Manage vault projects");

vaultProject
  .command("create [name] [slug]")
  .description("Create a new vault project")
  .action(vaultProjectCreateCommand);

vaultProject
  .command("ls")
  .description("List vault projects")
  .action(vaultProjectListCommand);

vaultProject
  .command("rm [slug]")
  .description("Delete a vault project")
  .action(vaultProjectRemoveCommand);

// ── Vault environment sub-commands ─────────────────────
const vaultEnv = vault.command("env").description("Manage vault environments");

vaultEnv
  .command("create [slug]")
  .description("Create an environment")
  .option("-p, --project <slug>", "Project slug")
  .action(vaultEnvCreateCommand);

vaultEnv
  .command("ls")
  .description("List environments")
  .option("-p, --project <slug>", "Project slug")
  .action(vaultEnvListCommand);

vaultEnv
  .command("rm [envSlug]")
  .description("Delete an environment")
  .option("-p, --project <slug>", "Project slug")
  .action(vaultEnvRemoveCommand);

vaultEnv
  .command("clone [sourceEnv] [targetEnv]")
  .description("Clone an environment")
  .option("-p, --project <slug>", "Project slug")
  .action(vaultEnvCloneCommand);

// ── Vault secret commands (context from .myssh-vault.yaml) ──
vault
  .command("set <key> [value]")
  .description("Set a secret (prompts for value if omitted)")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .option("--ttl <seconds>", "Secret TTL in seconds (min 60)")
  .option("--expires-at <datetime>", "Absolute expiration (ISO 8601)")
  .action(vaultSetCommand);

vault
  .command("get <key>")
  .description("Get a secret value")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(vaultGetCommand);

vault
  .command("ls")
  .description("List secret keys in active environment")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .option("--include-deleted", "Include soft-deleted secrets")
  .action(vaultListCommand);

vault
  .command("rm <key>")
  .description("Delete a secret")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(vaultRemoveCommand);

vault
  .command("import <file>")
  .description("Bulk import secrets from .env file")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(vaultImportCommand);

vault
  .command("export")
  .description("Export secrets as .env format to stdout")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(vaultExportCommand);

vault
  .command("history <key>")
  .description("Show version history of a secret")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(vaultHistoryCommand);

// ── Vault access sub-commands ──────────────────────────
const vAccess = vault
  .command("access")
  .description("Manage vault project access");

vAccess
  .command("ls")
  .description("List who has access to a vault project")
  .option("-p, --project <slug>", "Project slug")
  .action(vaultAccessListCommand);

vAccess
  .command("grant <email>")
  .description("Grant a user access to a vault project")
  .option("-p, --project <slug>", "Project slug")
  .option("--permission <perm>", "Permission level (VIEW, READ, WRITE, ADMIN)")
  .action(vaultAccessGrantCommand);

vAccess
  .command("revoke <email>")
  .description("Revoke a user's vault project access")
  .option("-p, --project <slug>", "Project slug")
  .action(vaultAccessRevokeCommand);

// ── Vault service token sub-commands ───────────────────
const svcToken = vault
  .command("service-token")
  .description("Manage long-lived service tokens for CI/CD");

svcToken
  .command("create")
  .description("Create a service token scoped to project + environment")
  .option("-p, --project <slug>", "Project slug")
  .option("--permission <perm>", "Token permission (VIEW, READ, WRITE)")
  .option("--expires <minutes>", "Expiration in minutes")
  .action(vaultServiceTokenCreateCommand);

svcToken
  .command("ls")
  .description("List service tokens")
  .option("-p, --project <slug>", "Project slug")
  .action(vaultServiceTokenListCommand);

svcToken
  .command("revoke [tokenId]")
  .description("Revoke a service token")
  .option("-p, --project <slug>", "Project slug")
  .action(vaultServiceTokenRevokeCommand);

// ── Vault restore / purge / rollback ───────────────────
vault
  .command("restore <key>")
  .description("Restore a soft-deleted secret")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(vaultRestoreCommand);

vault
  .command("purge <key>")
  .description("Permanently delete a secret (admin only)")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(vaultPurgeCommand);

vault
  .command("rollback <key> <version>")
  .description("Rollback a secret to a previous version")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(vaultRollbackCommand);

// ── Vault seal / unseal sub-commands ───────────────────
const seal = vault.command("seal").description("Manage vault seal state");

seal
  .command("status")
  .description("Show vault seal status")
  .action(vaultSealStatusCommand);

seal
  .command("init")
  .description("Initialize vault with Shamir key shares")
  .option("-t, --threshold <n>", "Minimum shares to unseal", "3")
  .option("-s, --shares <n>", "Total number of shares", "5")
  .action(vaultInitCommand);

seal
  .command("unseal <share>")
  .description("Submit an unseal share")
  .action(vaultUnsealCommand);

seal
  .command("lock")
  .description("Seal the vault (clears master key from memory)")
  .action(vaultSealCommand);

vault
  .command("unwrap <token>")
  .description("Unwrap a single-use wrapped response token")
  .action(vaultUnwrapCommand);

// ── Vault key sub-commands ─────────────────────────────
const key = vault.command("key").description("Manage encryption keys");

key
  .command("rotate")
  .description("Rotate the organization encryption key (owner only)")
  .action(vaultKeyRotateCommand);

key
  .command("re-encrypt")
  .description("Re-encrypt all secrets with the latest key")
  .option("--batch-size <n>", "Number of secrets per batch")
  .action(vaultKeyReEncryptCommand);

key
  .command("info")
  .description("Show encryption key versions and usage")
  .action(vaultKeyInfoCommand);

// ── Vault personal override sub-commands ───────────────
const personal = vault
  .command("personal")
  .description("Manage personal secret overrides (per-user)");

personal
  .command("set <key> [value]")
  .description("Set a personal override for a shared secret (prompts for value if omitted)")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(personalSetCommand);

personal
  .command("get <key>")
  .description("Get your personal override value for a secret")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(personalGetCommand);

personal
  .command("ls")
  .description("List your personal overrides in active environment")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(personalListCommand);

personal
  .command("rm <key>")
  .description("Remove a personal override (falls back to shared value)")
  .option("--org <orgId>", "Organization ID")
  .option("-p, --project <slug>", "Project slug")
  .option("-e, --env <slug>", "Environment slug")
  .action(personalRemoveCommand);

program.parse();

function collect(val, acc) {
  acc.push(val);
  return acc;
}