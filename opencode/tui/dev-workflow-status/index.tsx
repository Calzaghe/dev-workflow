/** @jsxImportSource @opentui/solid */
import { createEffect, createSignal, onCleanup } from 'solid-js'
import { controlForText, stateFromHistory } from './state.js'

const allowAllBySession = new Map()

function Indicator(props) {
  const api = props.api
  const [state, setState] = createSignal({ workflow: false, allowAll: false, changesTable: false })
  let disposed = false
  let revision = 0
  let timer

  async function refresh() {
    const request = ++revision
    const sessionID = props.sessionID()
    try {
      const response = await api.client.session.messages({ sessionID }, { throwOnError: true })
      if (disposed || request !== revision || sessionID !== props.sessionID()) return
      if (!Array.isArray(response.data)) throw new Error('Missing session history')
      const revertID = api.state.session.get(sessionID)?.revert?.messageID
      const derived = stateFromHistory(response.data, revertID)
      derived.allowAll = allowAllBySession.get(sessionID) ?? false
      setState(derived)
    } catch {
      if (!disposed && request === revision && sessionID === props.sessionID()) {
        setState({ workflow: false, allowAll: false, changesTable: false })
      }
    }
  }

  function schedule(sessionID) {
    if (sessionID !== props.sessionID()) return
    revision++
    clearTimeout(timer)
    timer = setTimeout(refresh, 150)
  }

  function applyCommand(name) {
    const sessionID = props.sessionID()
    setState((current) => {
      const next = { ...current }
      if (name === 'dev-workflow') next.workflow = true
      if (name === 'dev-workflow-stop') {
        next.workflow = false
        next.allowAll = false
      }
      if (name === 'allow-all' && next.workflow) next.allowAll = true
      if (name === 'allow-all-off') next.allowAll = false
      if (name === 'changes-table-on') next.changesTable = true
      if (name === 'changes-table-off') next.changesTable = false
      allowAllBySession.set(sessionID, next.allowAll)
      return next
    })
  }

  const unsubscribe = [
    api.event.on('message.part.updated', (event) => {
      const part = event.properties.part
      if (part.type !== 'text') return
      const message = api.state.session.messages(part.sessionID).find((item) => item.id === part.messageID)
      if (!message || message.role === 'user') {
        if (message?.role === 'user') {
          const control = controlForText(part.text)
          if (control === 'all-on') {
            allowAllBySession.set(part.sessionID, true)
            setState((current) => ({ ...current, allowAll: current.workflow }))
          }
          if (control === 'all-off' || control === 'workflow-off') {
            allowAllBySession.set(part.sessionID, false)
            setState((current) => ({ ...current, allowAll: false }))
          }
        }
        schedule(part.sessionID)
      }
    }),
    api.event.on('message.part.removed', (event) => schedule(event.properties.sessionID)),
    api.event.on('message.removed', (event) => schedule(event.properties.sessionID)),
    api.event.on('session.deleted', (event) => allowAllBySession.delete(event.properties.info.id)),
    api.event.on('command.executed', (event) => {
      if (event.properties.sessionID === props.sessionID()) applyCommand(event.properties.name)
      schedule(event.properties.sessionID)
    }),
  ]

  createEffect(() => {
    const sessionID = props.sessionID()
    api.state.session.get(sessionID)?.revert?.messageID
    clearTimeout(timer)
    setState({ workflow: false, allowAll: false, changesTable: false })
    void refresh()
  })

  onCleanup(() => {
    disposed = true
    revision++
    clearTimeout(timer)
    unsubscribe.forEach((stop) => stop())
  })

  const color = (enabled) => enabled ? api.theme.current.success : api.theme.current.textMuted
  return (
    <box>
      <text fg={api.theme.current.text}>
        <b>DEV: </b><span style={{ fg: color(state().workflow) }}>{state().workflow ? 'ON' : 'OFF'}</span>
        <span> | ALL: </span><span style={{ fg: color(state().allowAll) }}>{state().allowAll ? 'ON' : 'OFF'}</span>
        <span> | TABLE: </span><span style={{ fg: color(state().changesTable) }}>{state().changesTable ? 'ON' : 'OFF'}</span>
      </text>
    </box>
  )
}

export default {
  id: 'dev-workflow-session-status',
  async tui(api) {
    api.slots.register({
      order: 151,
      slots: {
        sidebar_content(_context, props) {
          return <Indicator api={api} sessionID={() => props.session_id} />
        },
      },
    })
  },
}
