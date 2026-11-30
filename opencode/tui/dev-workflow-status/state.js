export function controlForText(text) {
  const command = text.trim().toLowerCase();
  if (/^(?:dev-workflow on|\/dev-workflow(?: on)?|dev_workflow_control:\s*on)(?:\s|$)/.test(command)) return 'workflow-on';
  if (/^(?:stop dev workflow|dev-workflow off|\/dev-workflow-stop|dev_workflow_control:\s*off)(?:\s|$)/.test(command)) return 'workflow-off';
  if (/^(?:allow-all on|\/allow-all|dev_workflow_control:\s*allow_all_on)(?:\s|$)/.test(command)) return 'all-on';
  if (/^(?:allow-all off|\/allow-all-off|dev_workflow_control:\s*allow_all_off)(?:\s|$)/.test(command)) return 'all-off';
  if (/^(?:changes table on|\/changes-table-on|dev_workflow_control:\s*table_on)(?:\s|$)/.test(command)) return 'table-on';
  if (/^(?:changes table off|\/changes-table-off|dev_workflow_control:\s*table_off)(?:\s|$)/.test(command)) return 'table-off';
}

export function stateFromHistory(history, revertID) {
  const state = { workflow: false, allowAll: false, changesTable: false };
  for (const { info, parts } of history) {
    if (revertID && info.id >= revertID) continue;
    if (info.role !== 'user') continue;
    const text = parts
      .filter((part) => part.type === 'text' && !part.synthetic && !part.ignored)
      .map((part) => part.text);
    for (const partText of text) {
      const control = controlForText(partText);
      if (control === 'workflow-on') state.workflow = true;
      if (control === 'workflow-off') {
        state.workflow = false;
        state.allowAll = false;
      }
      // Allow-all is intentionally ephemeral; it is tracked from live controls only.
      if (control === 'table-on') state.changesTable = true;
      if (control === 'table-off') state.changesTable = false;
    }
  }
  return state;
}
