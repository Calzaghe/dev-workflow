import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillPath = path.join(root, 'skills', 'dev-workflow', 'SKILL.md');
const skillDir = path.join(root, 'skills');
const sessions = new Map();

function stateFor(sessionID) {
  if (!sessions.has(sessionID)) {
    sessions.set(sessionID, { workflow: false, allowAll: false, changesTable: false });
  }
  return sessions.get(sessionID);
}

function normalizedText(parts = []) {
  return parts
    .filter((part) => part.type === 'text' && !part.synthetic && !part.ignored)
    .map((part) => part.text)
    .join('\n')
    .trim();
}

function applyControl(sessionID, text) {
  const command = text.trim().toLowerCase();
  const state = stateFor(sessionID);

  if (/^(?:dev-workflow on|\/dev-workflow(?: on)?|dev_workflow_control:\s*on)(?:\s|$)/.test(command)) {
    state.workflow = true;
    return true;
  }
  if (/^(?:stop dev workflow|dev-workflow off|\/dev-workflow-stop|dev_workflow_control:\s*off)(?:\s|$)/.test(command)) {
    state.workflow = false;
    state.allowAll = false;
    return true;
  }
  if (/^(?:allow-all on|\/allow-all(?: on)?|dev_workflow_control:\s*allow_all_on)(?:\s|$)/.test(command)) {
    if (state.workflow) state.allowAll = true;
    return true;
  }
  if (/^(?:allow-all off|\/allow-all-off|dev_workflow_control:\s*allow_all_off)(?:\s|$)/.test(command)) {
    state.allowAll = false;
    return true;
  }
  if (/^(?:changes table on|\/changes-table-on|dev_workflow_control:\s*table_on)(?:\s|$)/.test(command)) {
    state.changesTable = true;
    return true;
  }
  if (/^(?:changes table off|\/changes-table-off|dev_workflow_control:\s*table_off)(?:\s|$)/.test(command)) {
    state.changesTable = false;
    return true;
  }
  return false;
}

const commandDefinitions = {
  'dev-workflow': {
    description: 'Enable the dev workflow for this session and start planning the supplied task.',
    template: 'DEV_WORKFLOW_CONTROL: ON\nEnable the dev-workflow skill for this session. Analyze the task, ask material questions, create the ordered TODO, and wait for explicit approval before editing.\n\nTask: $ARGUMENTS',
  },
  'dev-workflow-stop': {
    description: 'Disable dev-workflow and allow-all for this session.',
    template: 'DEV_WORKFLOW_CONTROL: OFF\nDisable dev-workflow and allow-all for this session.',
  },
  'allow-all': {
    description: 'Automatically approve every permission request in this session.',
    template: 'DEV_WORKFLOW_CONTROL: ALLOW_ALL_ON\nEnable allow-all for this session. Automatically approve every OpenCode permission request without asking, including shell commands, edits, and network actions. Only works while dev-workflow is enabled.',
  },
  'allow-all-off': {
    description: 'Disable automatic approval of permission requests for this session.',
    template: 'DEV_WORKFLOW_CONTROL: ALLOW_ALL_OFF\nDisable allow-all. Resume the configured OpenCode permission flow.',
  },
  'changes-table-on': {
    description: 'Show change tables in dev-workflow progress reports and final summary.',
    template: 'DEV_WORKFLOW_CONTROL: TABLE_ON\nEnable the optional changed-files table for this session.',
  },
  'changes-table-off': {
    description: 'Hide change tables in dev-workflow reports.',
    template: 'DEV_WORKFLOW_CONTROL: TABLE_OFF\nDisable the optional changed-files table for this session.',
  },
};

function commandToControl(name) {
  return {
    'dev-workflow': 'DEV_WORKFLOW_CONTROL: ON',
    'dev-workflow-stop': 'DEV_WORKFLOW_CONTROL: OFF',
    'allow-all': 'DEV_WORKFLOW_CONTROL: ALLOW_ALL_ON',
    'allow-all-off': 'DEV_WORKFLOW_CONTROL: ALLOW_ALL_OFF',
    'changes-table-on': 'DEV_WORKFLOW_CONTROL: TABLE_ON',
    'changes-table-off': 'DEV_WORKFLOW_CONTROL: TABLE_OFF',
  }[name];
}

function skillBody() {
  return fs.readFileSync(skillPath, 'utf8')
    .replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*(?:\r?\n|$)/, '')
    .replace(/(?:\r?\n)+$/, '');
}

function addSessionContext(sessionID, system) {
  const state = sessions.get(sessionID);
  if (!state?.workflow) return;
  const controls = [
    `DEV-WORKFLOW STATE: ON. Change table: ${state.changesTable ? 'ON' : 'OFF'}. Allow-all: ${state.allowAll ? 'ON' : 'OFF'}.`,
    state.allowAll
      ? 'ALLOW-ALL ACTIVE: automatically approve every permission request in this session. The user explicitly enabled this mode.'
      : 'Allow-all is OFF; follow the configured OpenCode permission flow.',
  ].join('\n');
  system.push(`${controls}\n\n${skillBody()}`);
}

const resetSession = (sessionID) => sessions.delete(sessionID);

export default async function DevWorkflowPlugin() {
  return {
    config: async (config) => {
      config.skills = config.skills || {};
      config.skills.paths = config.skills.paths || [];
      if (!config.skills.paths.includes(skillDir)) config.skills.paths.push(skillDir);

      config.command = config.command || {};
      for (const [name, definition] of Object.entries(commandDefinitions)) {
        if (!config.command[name]) config.command[name] = definition;
      }
    },

    'command.execute.before': async ({ command, sessionID, arguments: args }) => {
      const marker = commandToControl(command);
      if (marker) applyControl(sessionID, marker);
      if (command === 'dev-workflow' && args?.trim()) {
        // Workflow state is set before the command prompt is assembled.
        stateFor(sessionID).workflow = true;
      }
    },

    'chat.message': async ({ sessionID }, output) => {
      applyControl(sessionID, normalizedText(output.parts));
    },

    'experimental.chat.system.transform': async ({ sessionID }, output) => {
      if (sessionID) addSessionContext(sessionID, output.system);
    },

    'permission.ask': async (permission, output) => {
      if (sessions.get(permission.sessionID)?.workflow && sessions.get(permission.sessionID)?.allowAll) {
        output.status = 'allow';
      }
    },

    event: async ({ event }) => {
      if (event.type === 'session.deleted') {
        resetSession(event.properties.info.id);
        return;
      }
      if (event.type !== 'command.executed') return;
      const { name, sessionID, arguments: args } = event.properties;
      const marker = commandToControl(name);
      if (marker) applyControl(sessionID, marker);
      if (name === 'dev-workflow' && args?.trim()) stateFor(sessionID).workflow = true;
    },
  };
}
